/**
 * Aryan Mathavan — Engineering Portfolio
 * Interaction, Navigation, and Print Handlers
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuBtn = document.querySelector('.menu');
  const linksNav = document.getElementById('navlinks');

  if (menuBtn && linksNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = linksNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuBtn.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close menu when a navigation link is clicked
    linksNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        linksNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation');
        menuBtn.innerHTML = '☰';
      });
    });
  }

  // Navbar elevation on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Scrollspy: Highlight active navigation item
  const sections = document.querySelectorAll('section[id], main[id]');
  const navLinks = document.querySelectorAll('.links a[href^="#"]');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});
