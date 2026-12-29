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

