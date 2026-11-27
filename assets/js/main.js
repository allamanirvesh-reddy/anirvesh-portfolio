const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.getElementById('header');
const scrollUp = document.getElementById('scroll-up');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
    navToggle.setAttribute('aria-expanded', 'true');
  });
}
function closeMenu() {
  navMenu?.classList.remove('show-menu');
  navToggle?.setAttribute('aria-expanded', 'false');
}
navClose?.addEventListener('click', closeMenu);
navLinks.forEach(link => link.addEventListener('click', closeMenu));

function handleScroll() {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y >= 40);
  scrollUp?.classList.toggle('show-scroll', y >= 450);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

const sections = document.querySelectorAll('main section[id]');
function updateActiveLink() {
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active-link', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

document.querySelectorAll('.faq__question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq__item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq__item').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq__answer').style.maxHeight = null;
    });
    if (!wasOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      const answer = item.querySelector('.faq__answer');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

document.getElementById('footer-year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.section__intro,.section__heading,.about__content,.project-card,.process__item,.skill,.timeline-item,.faq__item,.contact__data,.contact__details');
revealTargets.forEach(element => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('visible'));
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
