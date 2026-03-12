// Nav scroll border
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// Active nav link on scroll (index page only)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

if (sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle(
              'active',
              href === `#${entry.target.id}` || href === `index.html#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: '-35% 0px -60% 0px' }
  );
  sections.forEach((s) => sectionObserver.observe(s));
}

// Fade-in on scroll for cards and key elements
const fadeTargets = document.querySelectorAll(
  '.work-item, .skill-tag, .digsy-pillar, .digsy-tech-card, .cs-app-grid, .contact-block'
);

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

fadeTargets.forEach((el) => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});
