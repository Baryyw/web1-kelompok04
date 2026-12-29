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

// Ringkasan (anggota A)
if ($('#jadwal')) {
  $('#s-total').textContent = data.length;
  $('#s-eksemplar').textContent = data.reduce((n, d) => n + d.eksemplar, 0);
  $('#s-tunggu').textContent = data.filter((d) => d.status === 'Terlambat').length;
  data.filter((d) => d.status === 'Dipinjam')
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .forEach((d) => $('#jadwal').append(buat('li', `${d.tanggal}: ${d.buku}, ${d.nama}`, 'list-group-item')));
}

// Laporan (anggota B)
if ($('#rekap')) {
  const rekap = () => {
    const hasil = [...new Set(data.map((d) => d.buku))].map((buku) => {
      const milik = data.filter((d) => d.buku === buku);
      const keluar = milik.filter((d) => d.status === 'Dipinjam' || d.status === 'Terlambat').reduce((n, d) => n + d.eksemplar, 0);
      return { buku, keluar, pesan: milik.length, eksemplar: milik.reduce((n, d) => n + d.eksemplar, 0) };
    });
    hasil.sort((a, b) => $('#urut').value === 'eksemplar' ? b.eksemplar - a.eksemplar : a.buku.localeCompare(b.buku));
    $('#rekap').replaceChildren(...hasil.map((h) => {
      const tr = document.createElement('tr');
      tr.append(buat('td', h.buku), buat('td', h.pesan), buat('td', h.eksemplar), buat('td', stok[h.buku] - h.keluar));
      return tr;
    }));
  };
  $('#urut').addEventListener('change', rekap);
  rekap();
}

// Halaman data (anggota C)
if ($('#baris')) {
  const warna = { Dipesan: 'warning', Dipinjam: 'primary', Dikembalikan: 'success', Terlambat: 'danger' };
  let idHapus = null;
  const toast = (pesan) => {
    $('#pesan').textContent = pesan;
    bootstrap.Toast.getOrCreateInstance($('#toast')).show();
  };
  const tampilkan = () => {
    const kata = $('#cari').value.trim().toLowerCase();
    const status = $('#filter').value;
    const hasil = data.filter((d) => `${d.nama} ${d.buku}`.toLowerCase().includes(kata) && (!status || d.status === status));
    $('#baris').replaceChildren(...hasil.map((d) => {
      const tr = document.createElement('tr');
      [d.nama, d.buku, d.tanggal, d.eksemplar].forEach((v) => tr.append(buat('td', v)));
      const sel = document.createElement('td');
      sel.append(buat('span', d.status, 'badge text-bg-' + warna[d.status]));
      const aksi = document.createElement('td');
      const tombol = buat('button', 'Hapus', 'btn btn-sm btn-outline-danger');
      tombol.type = 'button';
      Object.assign(tombol.dataset, { bsToggle: 'modal', bsTarget: '#hapus', id: d.id });
      aksi.append(tombol);
      tr.append(sel, aksi);
      return tr;
    }));
    $('#jumlah').textContent = `${hasil.length} hasil`;
  };
  $('#cari').addEventListener('input', tampilkan);
  $('#filter').addEventListener('change', tampilkan);

  $('#form-tambah').addEventListener('submit', (event) => {
    event.preventDefault();
    const baru = { id: Date.now(), nama: $('#nama').value.trim(), buku: $('#buku').value, tanggal: $('#tanggal').value, eksemplar: Number($('#eksemplar').value), status: 'Dipinjam' };
    let galat = '';
    if (!baru.nama || !event.target.checkValidity()) galat = 'Lengkapi semua isian. Jumlah 1 sampai 20.';
    else if (data.some((d) => d.nama.toLowerCase() === baru.nama.toLowerCase() && d.buku === baru.buku && d.tanggal === baru.tanggal)) galat = 'Data ganda: peminjaman ini sudah ada.';
    $('#galat').textContent = galat;
    $('#galat').classList.toggle('d-none', !galat);
    if (galat) return;
    data.push(baru);
    event.target.reset();
    tampilkan();
    bootstrap.Modal.getInstance($('#tambah')).hide();
    toast('Peminjaman ditambahkan.');
  });

  $('#hapus').addEventListener('show.bs.modal', (event) => {
    idHapus = Number(event.relatedTarget.dataset.id);
    const d = data.find((x) => x.id === idHapus);
    $('#teks-hapus').textContent = `Hapus peminjaman ${d.nama} (${d.buku})?`;
  });
  $('#ya-hapus').addEventListener('click', () => {
    data = data.filter((d) => d.id !== idHapus);
    tampilkan();
    bootstrap.Modal.getInstance($('#hapus')).hide();
    toast('Peminjaman dihapus.');
  });
  $('#hapus').addEventListener('hidden.bs.modal', () => $('#buka-tambah').focus());
  tampilkan();
}
