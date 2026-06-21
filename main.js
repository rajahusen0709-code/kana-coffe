/* =========================================
   KANA COFFEE ROASTERS — main.js
   Dipakai bersama di semua halaman
   ========================================= */

// Roast progress bar
const roastFill = document.getElementById('roastFill');
function updateRoast() {
  const h = document.documentElement;
  const pct = h.scrollHeight - h.clientHeight > 0
    ? (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 : 0;
  if (roastFill) roastFill.style.width = pct + '%';
}
window.addEventListener('scroll', updateRoast);
updateRoast();

// Header scroll effect
const header = document.getElementById('siteHeader');
function updateHeader() {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
}
window.addEventListener('scroll', updateHeader);
updateHeader();

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const menuClose  = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');
if (menuToggle) menuToggle.addEventListener('click', () => mobileMenu.classList.add('open'));
if (menuClose)  menuClose.addEventListener('click',  () => mobileMenu.classList.remove('open'));
if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
  );
}

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active nav link berdasarkan halaman saat ini
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a, .mobile-menu a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});
