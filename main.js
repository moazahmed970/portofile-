const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') root.setAttribute('data-theme', 'dark');
} catch (e) { /* storage unavailable, default to light */ }
themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  if (isDark) {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', 'dark');
  }
  try { localStorage.setItem('portfolio-theme', isDark ? 'light' : 'dark'); } catch (e) {}
});

const railToggle = document.getElementById('railToggle');
const rail = document.getElementById('rail');
railToggle.addEventListener('click', () => {
  const isOpen = rail.classList.toggle('open');
  railToggle.setAttribute('aria-expanded', isOpen);
});
rail.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  rail.classList.remove('open');
  railToggle.setAttribute('aria-expanded', 'false');
}));

const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = "Message received — I'll reply within a day.";
  form.reset();
});
