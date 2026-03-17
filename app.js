// Set deploy time
const deployTime = document.getElementById('deploy-time');
if (deployTime) {
  deployTime.textContent = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

// Animate pipeline steps in sequence
const steps = document.querySelectorAll('.pipe-step');
let current = 0;
setInterval(() => {
  steps.forEach(s => s.classList.remove('active'));
  steps[current].classList.add('active');
  current = (current + 1) % steps.length;
}, 1500);

// Scroll-based nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
      if (active) active.style.color = 'var(--accent)';
    }
  });
});
