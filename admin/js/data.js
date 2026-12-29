// Data awal (fiktif)
let data = [
  { id: 1, nama: 'Alya Contoh', buku: 'Pemrograman Web', tanggal: '2027-01-05', eksemplar: 1, status: 'Dipinjam' },
  { id: 2, nama: 'Bima Contoh', buku: 'Jaringan Komputer', tanggal: '2027-01-06', eksemplar: 2, status: 'Dipinjam' },
  { id: 3, nama: 'Citra Contoh', buku: 'Basis Data', tanggal: '2026-12-18', eksemplar: 1, status: 'Terlambat' },
  { id: 4, nama: 'Dion Contoh', buku: 'Pemrograman Web', tanggal: '2026-12-20', eksemplar: 1, status: 'Dikembalikan' },
  { id: 5, nama: 'Eka Contoh', buku: 'Jaringan Komputer', tanggal: '2027-01-10', eksemplar: 1, status: 'Dipesan' },
  { id: 6, nama: 'Fajar Contoh', buku: 'Basis Data', tanggal: '2026-12-22', eksemplar: 2, status: 'Terlambat' },
  { id: 7, nama: 'Gita Contoh', buku: 'Pemrograman Web', tanggal: '2027-01-12', eksemplar: 1, status: 'Dipinjam' },
  { id: 8, nama: 'Hadi Contoh', buku: 'Jaringan Komputer', tanggal: '2026-12-18', eksemplar: 1, status: 'Dikembalikan' },
  { id: 9, nama: 'Intan Contoh', buku: 'Basis Data', tanggal: '2027-01-15', eksemplar: 1, status: 'Dipesan' },
];
const stok = { 'Pemrograman Web': 40, 'Jaringan Komputer': 35, 'Basis Data': 25 };
const $ = (s) => document.querySelector(s);
// Membuat elemen dengan textContent agar masukan tidak dibaca sebagai HTML
function buat(tag, teks, kelas = '') {
  const el = document.createElement(tag);
  el.textContent = teks;
  el.className = kelas;
  return el;
}

