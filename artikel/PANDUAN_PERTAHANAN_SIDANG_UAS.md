 # Panduan Pertahanan Sidang UAS & Checklist Upload InfinityFree

Dokumen ini merangkum jawaban berbasis data resmi 2024 terhadap pertanyaan kritis dosen penguji beserta langkah unggah statis ke hosting gratis InfinityFree.

---

## A. Antisipasi 7 Pertanyaan Kritis Dosen Penguji

### 1. "Mengapa korelasi kepadatan penduduk terhadap CNR TBC hasilnya lemah dan tidak signifikan (r = +0,1828; p = 0,4981)? Apakah penelitian Anda gagal?"
- **Jawaban Lugas:** Penelitian tidak gagal. Dalam statistik ilmiah, temuan korelasi lemah yang terverifikasi data resmi justru membuktikan bahwa asumsi umum "semakin padat kecamatan secara administratif maka otomatis CNR TBC Puskesmas semakin tinggi" tidak berlaku linier di Kota Semarang tahun 2024.
- **Bukti Data:** Kecamatan **Tugu** (kepadatan terendah di Semarang: `1.212,15 jiwa/km²`) justru menempati peringkat ke-2 CNR tertinggi (`152,53 /100.000`), dan **Mijen** (`1.646,90 jiwa/km²`) menempati peringkat ke-4 (`117,09 /100.000`). Penyebabnya adalah *ecological dilution* (MAUP): luas wilayah Tugu (`28,13 km²`) dan Mijen (`56,52 km²`) didominasi tambak, kebun, dan lahan terbuka sehingga kepadatan kotornya rendah, padahal penduduk dan pekerja pabrik memadat di kantong permukiman koridor industri Mangkang dan BSB.

### 2. "Di buku Profil Kesehatan Dinkes 2024 total kasus Kota Semarang ada 6.805 kasus, mengapa yang dipetakan di 16 kecamatan berjumlah 1.491 kasus?"
- **Jawaban Lugas:** Pada **Tabel 56** (*Profil Kesehatan Kota Semarang Tahun 2024*, hlm. 201), pencatatan dibagi menurut fasilitas kesehatan pelapor: **39 Puskesmas** mencatat `1.491` kasus (`21,9%`) dari `34.013` terduga (`72,1%` aktivitas skrining kota), sedangkan **Rumah Sakit Pemerintah (`2.509`), RS Swasta (`2.125`), BBKPM (`546`), Klinik (`116`), DPM (`15`), dan Lapas (`3`)** mencatat `5.314` kasus (`78,1%`) sebagai agregat tingkat kota tanpa rincian kecamatan domisili pasien.
- **Mitigasi Risiko:** Fakta ini sudah ditampilkan secara eksplisit pada diagram batang proporsi di **Seksi 02 (Latar Belakang)**, kotak **Batasan Ilmiah** di **Seksi 04 (Analisis)**, serta pada **Bab III Hasil dan Pembahasan** artikel SENS 11.

### 3. "Mengapa sebelumnya disebut Tabel 74, tetapi di naskah dan web tertulis Tabel 56?"
- **Jawaban Lugas:** Setelah diverifikasi langsung pada dokumen resmi *Profil Kesehatan Kota Semarang Tahun 2024* (Rekomendasi BPS `K-24.3374.001`), tabel kasus TBC menurut kecamatan dan Puskesmas berada pada **Tabel 56 (hlm. 201)**, dilengkapi angka keberhasilan pengobatan (`81,5%`) pada **Tabel 57 (hlm. 202)**. Nomor Tabel 74 pada edisi tahun 2024 adalah tabel Filariasis. Seluruh angka di dalam 39 Puskesmas tersebut identik 100%.

### 4. "Apakah seluruh data sudah seragam tahun 2024?"
- **Jawaban Lugas:** Sudah 100% seragam tahun 2024. Luas wilayah (`373,78 km²`) diambil dari **Tabel 1.1.1** dan jumlah penduduk pertengahan tahun 2024 (`1.708.833 jiwa`, kepadatan `4.571,76 jiwa/km²`) diambil dari **Tabel 3.1.1** publikasi resmi BPS *Kota Semarang Dalam Angka 2025* (yang memuat realisasi penuh data tahun 2024).

### 5. "Mengapa memilih klasifikasi Natural Breaks (Jenks) di peta dan K-Means (k = 3) di analisis?"
- **Jawaban Lugas:**
  1. *Natural Breaks (Jenks)* 5 kelas dipilih pada simbolisasi koroplet QGIS karena distribusi kepadatan (`1.212` s.d. `12.260 jiwa/km²`) dan CNR (`60,02` s.d. `210,61 /100k`) miring/memiliki nilai ekstrem; Jenks meminimalkan varians di dalam kelas secara objektif.
  2. *K-Means* (`k = 3`) menggabungkan tiga dimensi sekaligus (`Kepadatan`, `CNR`, dan `Positivity Rate` yang sudah di-*Z-score*) untuk menghasilkan 3 prioritas kebijakan (`Rendah`, `Sedang`, `Tinggi`) dengan evaluasi *Silhouette Score* positif (`0,3416`).

### 6. "Apakah Kecamatan Semarang Timur, Tugu, dan Mijen bisa disebut Hotspot Autokorelasi Spasial?"
- **Jawaban Lugas:** Tidak kita sebut *spatial autocorrelation hotspot* karena kita tidak menggunakan uji ketetanggaan *Moran's I* atau *Getis-Ord Gi\**. Istilah yang akurat dan aman secara metodologis adalah **Klaster Atribut Kerawanan Tinggi** berdasarkan pengelompokan K-Means dan kelas tertinggi *Natural Breaks*.

### 7. "Bagaimana cara mengimpor referensi ke Mendeley?"
- **Langkah Cepat:** Buka aplikasi **Mendeley Reference Manager** -> klik tombol **`+ Add new`** di pojok kiri atas -> pilih **`Import library`** -> **`RIS (*.ris)`** -> pilih berkas `artikel/referensi_sens11.ris`. Ke-12 pustaka resmi akan langsung masuk lengkap beserta metadata penulis, tahun, dan halaman.

---

## B. Langkah Upload WebGIS ke Hosting Gratis InfinityFree

Karena seluruh aplikasi dibangun murni statis (HTML, CSS, JS, GeoJSON JS, serta berkas unduhan `.xlsx`, `.csv`, `.ris`, `.docx`) tanpa PHP atau database MySQL, proses hosting sangat ringan:

1. Masuk ke panel akun **InfinityFree** Anda, buka **Control Panel / Online File Manager**, lalu masuk ke folder **`htdocs/`**.
2. Hapus berkas bawaan `index2.html` di dalam `htdocs/`.
3. Unggah berkas dan folder berikut dari workspace proyek Anda ke dalam `htdocs/`:
   - `index.html`
   - `style.css`
   - `app.js`
   - folder `maps/` (beserta `semarang_2024_data.js`, `semarang_tbc_2024.geojson`, `prevalensi/index.html`, `kepadatan/index.html`, `positivity/index.html`)
   - folder `data/` (agar tombol unduh Excel berumus aktif dan CSV berfungsi)
   - folder `artikel/` (agar tombol unduh `.ris` Mendeley dan `.docx` SENS 11 berfungsi)
4. Buka alamat domain InfinityFree Anda di peramban untuk memastikan ke-9 seksi, ke-3 layer peta, dan tombol unduhan berjalan normal.
