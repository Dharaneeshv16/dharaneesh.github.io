// script.js
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Smooth scroll
document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('href');
    gsap.to(window, { duration: 1.3, scrollTo: target, ease: "power4.out" });
  });
});

// Entrance animations
gsap.from(".left-panel", { duration: 1.6, x: -120, opacity: 0, ease: "power4.out" });
gsap.from(".right-panel", { duration: 1.6, x: 120, opacity: 0, ease: "power4.out", delay: 0.3 });

document.querySelectorAll(".section").forEach(sec => {
  gsap.from(sec.querySelectorAll(".badge, h1, h2, p, .project-card, .contact-container"), {
    scrollTrigger: { trigger: sec, start: "top 80%", toggleActions: "play none none reverse" },
    y: 60,
    opacity: 0,
    duration: 0.9,
    // stagger: 0.14,
    ease: "power3.out"
  });
});

// Active nav
const sections = document.querySelectorAll(".section");
sections.forEach(section => {
  ScrollTrigger.create({
    trigger: section,
    start: "top center",
    end: "bottom center",
    onEnter: () => setActive(section.id),
    onEnterBack: () => setActive(section.id)
  });
});

function setActive(id) {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
  });
}

// ── Advanced Background Animation (gradient + subtle particles) ──
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let width, height, particles = [];

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.life = Math.random() * 0.7 + 0.3;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= 0.002;
    if (this.life <= 0 || this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
  }
  draw() {
    ctx.globalAlpha = this.life * 0.25;
    ctx.fillStyle = "rgba(0, 255, 157, 0.02)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < 60; i++) particles.push(new Particle());

function animateBG() {
  ctx.fillStyle = "rgba(10, 10, 10, 0.05)";
  ctx.fillRect(0, 0, width, height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animateBG);
}

animateBG();

// Optional: subtle mouse interaction
window.addEventListener("mousemove", e => {
  gsap.to(".bg-overlay", {
    background: `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(0, 255, 157, 0.06) 0%, transparent 40%)`,
    duration: 1.1,
    ease: "power2.out"
  });
});

// Copy email with fallback
const copyEmailBtn = document.querySelector('.hire-me');
const emailDisplay = document.querySelector('.email-display');

if (copyEmailBtn && emailDisplay) {
  copyEmailBtn.addEventListener('click', () => {
    const email = emailDisplay.textContent.trim();

    // Try modern Clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => showCopiedFeedback(copyEmailBtn))
        .catch(() => fallbackCopy(email, copyEmailBtn));
    } else {
      // Fallback for older browsers
      fallbackCopy(email, copyEmailBtn);
    }
  });
}

function showCopiedFeedback(btn) {
  const original = btn.textContent;
  btn.textContent = 'COPIED!';
  btn.style.background = '#00cc7a';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = 'var(--primary)';
  }, 2000);
}

function fallbackCopy(text, btn) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand('copy');
    showCopiedFeedback(btn);
  } catch (err) {
    console.error('Fallback copy failed: ', err);
    btn.textContent = 'Copy failed';
    setTimeout(() => {
      btn.textContent = 'COPY EMAIL';
    }, 2000);
  }

  document.body.removeChild(textArea);
}