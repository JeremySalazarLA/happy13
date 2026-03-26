const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav');
const scrollTop = document.getElementById('scrollTop');
const pageLoader = document.querySelector('.page-loader');

const closeNav = () => {
  if (nav) nav.classList.remove('open');
};

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

if (nav) {
  window.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && event.target !== navToggle) {
      nav.classList.remove('open');
    }
  });
}

const smoothLinks = document.querySelectorAll('a[href^="#"]');

smoothLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeNav();
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.25 }
);

document.querySelectorAll('.animate-on-scroll').forEach((section) => {
  observer.observe(section);
});

if (scrollTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTop.classList.add('visible');
    } else {
      scrollTop.classList.remove('visible');
    }
  });

  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('load', () => {
  if (pageLoader) {
    pageLoader.style.opacity = '0';
    setTimeout(() => pageLoader.remove(), 500);
  }
});
