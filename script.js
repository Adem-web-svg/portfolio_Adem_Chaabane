// ================= NAV : menu mobile =================
const navBurger = document.getElementById('navBurger');
const navLinksList = document.querySelector('.nav-links');

if (navBurger) {
  navBurger.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });
}

// Ferme le menu mobile au clic sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
  });
});

// ================= STATUS PANEL : relance l'animation au scroll =================
// (les points du panneau s'allument déjà via CSS au chargement de la page)

// ================= REVEAL AU SCROLL =================
const revealTargets = document.querySelectorAll(
  '.skill-card, .project-card, .timeline-item, .about-card, .contact-list, .veille-block, .veille-table-wrap'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  // petite garde pour le cas où prefers-reduced-motion est actif
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealTargets.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
});

// Ajoute la classe is-visible -> opacité/translation finale
const style = document.createElement('style');
style.textContent = `.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ================= NAV ACTIVE LINK AU SCROLL =================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--ink)' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => navObserver.observe(sec));