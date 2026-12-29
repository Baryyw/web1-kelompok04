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
