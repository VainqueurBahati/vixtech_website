
// ===== Utils & UI =====
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

function toast(msg, timeout=1800){
  let t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=> t.classList.add('show'), 30);
  setTimeout(()=> { t.classList.remove('show'); setTimeout(()=>t.remove(), 250) }, timeout);
}

// Parallax orbs
document.addEventListener('mousemove', (e)=>{
  $$('.parallax-orb').forEach((orb,i)=>{
    const speed = (i+1) * 0.02;
    const x = (window.innerWidth/2 - e.clientX) * speed;
    const y = (window.innerHeight/2 - e.clientY) * speed;
    orb.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Mobile nav (basic)
const navToggle = $('#navToggle');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('open-nav');
  });
}

// Persist preferred theme (dark only for now, placeholder)
localStorage.setItem('theme', 'dark');

// Footer year
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', ()=> document.body.classList.remove('open-nav'));
});

// Register Service Worker for PWA (optional offline shell)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', ()=> navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}
