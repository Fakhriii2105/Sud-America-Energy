const navbar = document.querySelector('.navbar');
const megaMenu = document.querySelector('.mega-menu');
const panels = document.querySelectorAll('.mega-panel');
const triggers = document.querySelectorAll('.nav-menu li[data-target]');

triggers.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const target = item.dataset.target;

    navbar.classList.add('solid');
    megaMenu.classList.add('show');

    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === target);
    });
  });
});

megaMenu.addEventListener('mouseleave', () => {
  megaMenu.classList.remove('show');
  navbar.classList.remove('solid');
});

let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  // 1. Kalau mega menu aktif → navbar wajib tampil & solid
  if (megaMenu.classList.contains('show')) {
    navbar.classList.remove('hide');
    navbar.classList.add('solid');
    lastScrollY = currentScroll;
    return;
  }

  // 2. Scroll ke bawah → HIDE navbar
  if (currentScroll > lastScrollY && currentScroll > 80) {
    navbar.classList.add('hide');
    navbar.classList.remove('solid'); // ⬅️ penting: jangan solid saat hide
  }

  // 3. Scroll ke atas → SHOW + solid
  else if (currentScroll < lastScrollY) {
    navbar.classList.remove('hide');
    navbar.classList.add('solid');
  }

  // 4. Balik ke paling atas → transparan lagi
  if (currentScroll <= 20) {
    navbar.classList.remove('solid');
  }

  lastScrollY = currentScroll;
});


const slides = document.querySelectorAll('.slide');
const progressItems = document.querySelectorAll('.progress-item');
const fills = document.querySelectorAll('.fill');

let current = 0;
const duration = 5000; // 5 detik
let interval;

function resetProgress() {
  fills.forEach(fill => {
    fill.style.transition = 'none';
    fill.style.width = '0';
  });
  progressItems.forEach(item => item.classList.remove('active'));
}

function showSlide(index) {
  // hero
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');

  // progress
  resetProgress();
  progressItems[index].classList.add('active');

  // force reflow (kunci animasi fill)
  fills[index].offsetWidth;

  // animate fill
  fills[index].style.transition = `width ${duration}ms linear`;
  fills[index].style.width = '100%';

  current = index;
}

function nextSlide() {
  const next = (current + 1) % slides.length;
  showSlide(next);
}

function startAuto() {
  clearInterval(interval);
  interval = setInterval(nextSlide, duration);
}

/* CLICKABLE PROGRESS */
progressItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    if (index === current) return;
    showSlide(index);
    startAuto(); // reset timer setelah klik
  });
});

/* INIT */
showSlide(current);
startAuto();

const items = document.querySelectorAll('.geo-item');
const maps  = document.querySelectorAll('.geo-map');

items.forEach(item => {
  item.addEventListener('click', () => {

    // reset
    items.forEach(i => i.classList.remove('active'));
    maps.forEach(m => m.classList.remove('active'));

    // activate clicked
    item.classList.add('active');
    const target = item.dataset.map;
    document.getElementById(target).classList.add('active');
  });
});