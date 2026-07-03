/* Pniël Museum — Main JS */

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Mobile toggle
navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Mobile dropdown toggles
document.querySelectorAll('.has-dropdown > a').forEach(link => {
  link.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const parent = link.parentElement;
      parent.classList.toggle('mob-open');
    }
  });
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a:not(.has-dropdown > a)').forEach(a => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Close nav when clicking outside
document.addEventListener('click', e => {
  if (navLinks?.classList.contains('open') && !navbar.contains(e.target)) {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Mark active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href') || '';
  if (href && currentPage && href.endsWith(currentPage)) {
    a.classList.add('active');
  }
});

// Resize: reset mobile nav state
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navToggle?.classList.remove('open');
    navLinks?.classList.remove('open');
    document.body.style.overflow = '';
  }
});
