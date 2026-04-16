// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
document.querySelectorAll('.float-vert').forEach(el => observer.observe(el));
document.querySelectorAll('.brush-reveal').forEach(el => observer.observe(el));

// ===== HERO ANIMATION ON LOAD =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('heroName').classList.add('visible');
    document.querySelector('.hero-jp-inner').classList.add('visible');
    document.querySelector('.hero-it-inner').classList.add('visible');
  }, 300);
});

// ===== STAGGER ANIMATION FOR PHILOSOPHY LINES =====
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const lines = entry.target.querySelectorAll('.line');
      lines.forEach((line, i) => {
        setTimeout(() => line.classList.add('visible'), i * 200);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const philStatement = document.querySelector('.philosophy-statement');
if (philStatement) staggerObserver.observe(philStatement);

// ===== PARALLAX EFFECT =====
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.pageYOffset;
      const nav = document.querySelector('.nav');
      if (nav) { nav.classList.toggle('scrolled', scrollY > 50); }
      document.querySelectorAll('.parallax-el').forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.1;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (center - window.innerHeight / 2) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== COLOR TEMPERATURE SHIFT ON SCROLL =====
const sections = document.querySelectorAll('section');
const body = document.body;

const colorObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
      const section = entry.target;
      // Subtle body background transition for sections on dark bg
      if (section.classList.contains('philosophy')) {
        body.style.transition = 'background-color 0.8s ease';
        body.style.backgroundColor = 'var(--wine-red)';
      } else {
        body.style.transition = 'background-color 0.8s ease';
        body.style.backgroundColor = 'var(--black)';
      }
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => colorObserver.observe(s));

