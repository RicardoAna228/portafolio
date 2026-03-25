// Toggle mobile menu
function toggleMenu() {
  const nav = document.querySelector('.nav');
  nav.classList.toggle('open');
}

// Animate skill bars on scroll
function animateSkills() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(fill => {
    const width = fill.style.width;
    fill.style.width = '0%';
    setTimeout(() => { fill.style.width = width; }, 200);
  });
}

// Intersection Observer for skill bars
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateSkills();
      skillObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const skillsSection = document.querySelector('.skills-grid');
if (skillsSection) skillObserver.observe(skillsSection);

// Animate cards on scroll
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeUp 0.6s ${i * 0.1}s ease both`;
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .course-card, .preview-card').forEach(card => {
  cardObserver.observe(card);
});

// Handle contact form submit
function handleSubmit(btn) {
  const nombre = document.getElementById('nombre')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const mensaje = document.getElementById('mensaje')?.value.trim();

  if (!nombre || !email || !mensaje) {
    btn.textContent = '⚠ Completa los campos requeridos';
    btn.style.background = 'rgba(255,100,100,0.3)';
    setTimeout(() => {
      btn.textContent = 'Enviar mensaje';
      btn.style.background = '';
    }, 2500);
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Enviando...';
  setTimeout(() => {
    btn.textContent = '✓ Mensaje enviado';
    btn.style.background = 'linear-gradient(135deg, #00a86b, #00cc88)';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Enviar mensaje';
      btn.style.background = '';
    }, 3000);
  }, 1200);
}

// Close menu on outside click
document.addEventListener('click', (e) => {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.hamburger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== hamburger) {
    nav.classList.remove('open');
  }
});
