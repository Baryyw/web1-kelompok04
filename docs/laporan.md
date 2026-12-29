# Laporan Pustaka Meratus
## 1. Pendahuluan
Situs perpustakaan prodi fiktif untuk mahasiswa dan pengelola.
## 2. Perancangan
Website: index, tentang, layanan, kontak (saling tertaut). Footer menuju admin/index. Admin: index, data, laporan; semuanya bertaut kembali ke website.

Warna: #0e2233, #b5452f, #f2b134, #0f8b7d, #f5f2fb. Font: Bricolage Grotesque dan system-ui.

Kolom: nama, buku, tanggal, eksemplar, status (Dipesan, Dipinjam, Dikembalikan, Terlambat).
## 3. Website statis
S1-S2 elemen semantik dan aria-current. S3-S5 gambar beralt, figure, video bertakarir, tabel jam buka. S6 formulir berlabel. S7-S9 variabel CSS, header sticky, Grid/Flexbox, breakpoint 900 dan 600 px. S10-S11 menu, filter, validasi di main.js.
## 4. Dashboard
Pencarian dan filter digabung di fungsi tampilkan(). Modal hapus membaca id dari event.relatedTarget. Modal tambah menolak data ganda dengan alert, lalu menampilkan toast bila berhasil. Identitas warna di admin.css.
## 5. Pengujian
(Isi hasil W3C, Lighthouse, Console, keyboard, 375/768/1280.)
## 6. Pembagian kerja
| Peran | Nama | NPM | Bagian |
|---|---|---|---|
| A | Muhammad Akbar | 2510010069 | Beranda, Ringkasan, menu ponsel |
| B | Nayla Riskahana | 2510010179 | Tentang, Layanan, Laporan, filter galeri |
| C | Daffa Aufa Faa'iz | 2510010141 | Kontak, Data, validasi |

## 7. Refleksi individu
(Ditulis masing-masing.)
## 8. Penggunaan AI
Claude dipakai untuk menyusun kode, aset, dan draf dokumen. (Tulis perubahan yang kelompok lakukan.)
## 9. Sumber
Dokumentasi Bootstrap 5.3 dan MDN.
