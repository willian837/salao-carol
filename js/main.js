const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Cabeçalho muda ao rolar
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
const setMenu = open => {
  links.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  document.body.style.overflow = open ? 'hidden' : '';
};
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); toggle.focus(); } });
window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// Animação de entrada (elementos irmãos entram em sequência)
document.querySelectorAll('.gallery, .pillars').forEach(group => {
  group.querySelectorAll(':scope > .reveal').forEach((el, i) => el.style.setProperty('--d', (i % 3) * 0.12 + 's'));
});
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

// Parallax sutil na foto do topo (só em tela larga, só enquanto o topo está visível)
const heroImg = document.getElementById('heroImg');
const hero = document.getElementById('inicio');
if (heroImg && !reduceMotion && window.matchMedia('(min-width: 961px)').matches) {
  let ticking = false;
  const move = () => {
    ticking = false;
    const y = window.scrollY;
    if (y > hero.offsetHeight) return;
    heroImg.style.transform = 'translate3d(0,' + (y * 0.08).toFixed(1) + 'px,0)';
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(move); }
  }, { passive: true });
}

// Galeria com lightbox
const shots = [...document.querySelectorAll('#gallery .shot')];
const box = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbCount = document.getElementById('lbCount');
let current = 0;
let opener = null;

const show = i => {
  current = (i + shots.length) % shots.length;
  const img = shots[current].querySelector('img');
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = shots[current].dataset.caption || '';
  lbCount.textContent = (current + 1) + ' / ' + shots.length;
};
const openBox = i => {
  opener = shots[i];
  show(i);
  if (typeof box.showModal === 'function') box.showModal(); else box.setAttribute('open', '');
  document.body.style.overflow = 'hidden';
};
const closeBox = () => {
  if (typeof box.close === 'function') box.close(); else box.removeAttribute('open');
};
box.addEventListener('close', () => {
  document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  if (opener) opener.focus({ preventScroll: true });
});
shots.forEach((s, i) => s.addEventListener('click', () => openBox(i)));
box.querySelector('.lb-close').addEventListener('click', closeBox);
box.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
box.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
// Clique fora da foto fecha
box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('lb-fig')) closeBox(); });
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
// Deslizar no celular
let touchX = null;
box.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
box.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
}, { passive: true });

// Dúvidas abrindo e fechando com transição
document.querySelectorAll('.faq-list details').forEach(details => {
  const summary = details.querySelector('summary');
  const answer = details.querySelector('.faq-answer');
  if (reduceMotion || !answer.animate) return;
  const timing = { duration: 380, easing: 'cubic-bezier(.2, .7, .2, 1)' };
  let running = false;
  summary.addEventListener('click', e => {
    e.preventDefault();
    if (running) return;
    running = true;
    if (!details.open) {
      details.open = true;
      const h = answer.scrollHeight;
      answer.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], timing)
        .onfinish = () => { running = false; };
    } else {
      details.classList.add('closing');
      const h = answer.scrollHeight;
      const anim = answer.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { ...timing, duration: 300, fill: 'forwards' });
      anim.onfinish = () => { details.open = false; anim.cancel(); details.classList.remove('closing'); running = false; };
    }
  });
});
