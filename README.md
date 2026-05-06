# Rekap Absensi BPS Kabupaten Bangka

Aplikasi web untuk merekap dan menampilkan data presensi pegawai BPS Kabupaten Bangka.

## Fitur

- **Dashboard** – ringkasan statistik, grafik donut distribusi kehadiran, bar chart keterlambatan per pegawai, dan kartu peringatan pegawai bermasalah
- **Rekap Absen** – tabel lengkap per hari dengan warna per kategori, pencarian nama/NIP, filter (TK/CT/PD/TL/PSW/Penuh)
- **Panduan SOP** – keterangan lengkap kode presensi sesuai regulasi
- **Export Excel** – unduh rekap dalam 3 sheet (Detail, Rekapitulasi, Legenda)
- Mendukung multi-bulan: April 2026 dan Februari 2026

## Kode Presensi

| Kode | Keterangan |
|------|-----------|
| v / H | Hadir |
| TK | Tanpa Keterangan (Alfa) |
| CT | Cuti Tahunan |
| CTSW | Cuti Setengah Hari |
| PD | Perjalanan Dinas |
| S | Sakit |
| TD | Tugas Dinas Luar |
| TL1 | Terlambat < 30 menit |
| TL2 | Terlambat > 30–60 menit |
| TL3 | Terlambat > 60–90 menit |
| TL4 | Terlambat > 90 menit |
| PSW1 | Pulang ≤ 30 mnt lebih awal |
| PSW2 | Pulang > 30–60 mnt lebih awal |
| PSW3 | Pulang > 60–90 mnt lebih awal |
| PSW4 | Tidak absen pulang |

## Cara Deploy ke GitHub Pages

1. **Fork / push** repository ini ke GitHub
2. Buka **Settings → Pages**
3. Pilih source: **Branch `main`** / `root`
4. Klik **Save** – site akan aktif di `https://username.github.io/nama-repo`

## Cara Menambah Data Bulan Baru

1. Duplikat file `js/data-april2026.js`
2. Ganti nama, isi `label`, `bulan`, `tahun`, `workDays`, `offDays`
3. Isi data `pegawai` menggunakan helper `resolveStatus('07:xx','16:xx','',false)`
4. Daftarkan di `index.html` dengan tag `<script>` baru
5. Tambahkan `<option>` di `<select id="bulan-select">`
6. Tambahkan kondisi di `changeBulan()` pada `app.js`

## Catatan Pembacaan PDF

- Angka pangkat (¹²³) di PDF hanya penanda keberadaan TL, **bukan** tingkat TL-nya
- Tingkat TL ditentukan dari **selisih jam masuk vs 07:30**
- Kehadiran di hari libur / Sabtu-Minggu **tidak dicatat** (dihitung lembur)

## Struktur File

```
rekap-absen-bps/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── app.js
    ├── data-april2026.js
    └── data-februari2026.js
```
