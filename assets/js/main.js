// Menu ponsel (anggota A)
const tombolMenu = document.querySelector('#tombol-menu');
tombolMenu.addEventListener('click', () => {
  const buka = document.querySelector('#menu').classList.toggle('buka');
  tombolMenu.setAttribute('aria-expanded', buka);
});

const gerak = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = window.matchMedia('(pointer: fine)').matches;

// Text reveal (anggota A)
if (gerak) {
  const pengamat = new IntersectionObserver((daftar) => daftar.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('tampak');
  }));
  document.querySelectorAll('h1, h2').forEach((judul) => {
    const kata = judul.textContent.split(' ').map((teks, i) => {
      const span = document.createElement('span');
      span.className = 'kata';
      span.textContent = teks;
      span.style.transitionDelay = i * 70 + 'ms';
      return span;
    });
    judul.replaceChildren(...kata.flatMap((s) => [s, ' ']));
    judul.classList.add('reveal');
    pengamat.observe(judul);
  });
}

// Parallax gambar hero (anggota A)
const bingkai = document.querySelector('.bingkai img');
if (bingkai && gerak) {
  window.addEventListener('scroll', () => {
    bingkai.style.setProperty('--geser', Math.min(window.scrollY * 0.08, 40) + 'px');
  }, { passive: true });
}

// Filter galeri (anggota B)
const tombolFilter = document.querySelectorAll('[data-filter]');
tombolFilter.forEach((tombol) => tombol.addEventListener('click', () => {
  tombolFilter.forEach((t) => t.setAttribute('aria-pressed', t === tombol));
  document.querySelectorAll('[data-jenis]').forEach((kartu) => {
    kartu.hidden = tombol.dataset.filter !== 'semua' && kartu.dataset.jenis !== tombol.dataset.filter;
  });
}));

// Tilt dan spotlight kartu (anggota B)
document.querySelectorAll('.kisi article').forEach((kartu) => {
  kartu.addEventListener('pointermove', (e) => {
    if (!mouse) return;
    const r = kartu.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    kartu.style.setProperty('--x', x * 100 + '%');
    kartu.style.setProperty('--y', y * 100 + '%');
    if (gerak) kartu.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg)`;
  });
  kartu.addEventListener('pointerleave', () => { kartu.style.transform = ''; });
});

// Validasi formulir (anggota C)
const formulir = document.querySelector('#formulir');
if (formulir) {
  formulir.addEventListener('submit', (event) => {
    event.preventDefault();
    let salahPertama = null;
    formulir.querySelectorAll('input, select').forEach((isian) => {
      const sah = isian.checkValidity() && isian.value.trim() !== '';
      document.querySelector('#e-' + isian.id).textContent = sah ? '' : 'Isi ' + isian.labels[0].textContent.toLowerCase() + ' dengan benar.';
      isian.setAttribute('aria-invalid', !sah);
      if (!sah && !salahPertama) salahPertama = isian;
    });
    document.querySelector('#hasil').textContent = salahPertama ? '' : 'Pengajuan tercatat (demo).';
    if (salahPertama) salahPertama.focus();
    else formulir.reset();
  });
}

// Tombol magnetik (anggota C)
if (gerak && mouse) {
  document.querySelectorAll('.tombol').forEach((tombol) => {
    tombol.addEventListener('pointermove', (e) => {
      const r = tombol.getBoundingClientRect();
      tombol.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
    });
    tombol.addEventListener('pointerleave', () => { tombol.style.transform = ''; });
  });
}
