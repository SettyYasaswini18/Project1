// Smooth scrolling for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Highlight active section
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 12px rgba(255,182,193,0.4)' : 'none';
});

// Floating Glow movement
const glow = document.querySelector('.floating-glow');
setInterval(() => {
  let x = Math.random() * 80;
  let y = Math.random() * 80;
  glow.style.transform = `translate(${x}px, ${y}px)`;
}, 5000);

// Form submission alert
const form = document.querySelector('.apply-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('💖 Thank you for applying! We will contact you soon.');
  form.reset();
});

// Hero Apply Message
const heroApplyMsg = document.getElementById('hero-apply-msg');

window.addEventListener('load', () => {
  // Show message after 1 second
  setTimeout(() => {
    heroApplyMsg.classList.add('show');

    // Hide after 3.5 seconds
    setTimeout(() => {
      heroApplyMsg.classList.remove('show');
    }, 3500);
  }, 1000);
});
