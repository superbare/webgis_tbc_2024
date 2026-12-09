# Panduan Manual Klik-demi-Klik di QGIS 3.44.14-Solothurn

Folder `qgis_manual/` ini disiapkan agar proses Join, pewarnaan 3 layer, pengaktifan tooltip kursor (`Map Tips`), dan ekspor `qgis2web` tetap dapat Anda lakukan secara manual di QGIS dengan bersih tanpa bentrok kolom lama.

## Isi Folder Ini

1. `Batas_Kecamatan_Semarang_Polos.shp` (beserta `.shx`, `.dbf`, `.prj`, `.cpg`): poligon 16 kecamatan berkoordinat `EPSG:4326` yang hanya berisi atribut dasar (`OBJECTID`, `KODE_BPS`, `NAMOBJ`, `WADMKK`) sehingga bersih saat di-join manual.
2. `data_tbc_semarang_2024_clean.csv`: tabel atribut resmi tahun 2024 (pemisah koma, desimal titik, tanpa rumus Excel, tanpa pemisah ribuan) siap di-join ke kolom `NAMOBJ`.
3. `Batas_Kecamatan_Semarang_2024_Joined.shp` (beserta file pendamping): cadangan shapefile yang sudah ter-join data 2024 apabila Anda ingin langsung membandingkan hasil join.

---

## Langkah Manual di QGIS

### Langkah 1: Buka Shapefile Polos
1. Buka QGIS `3.44.14-Solothurn`, lalu klik menu `Project` -> `New`.
2. Klik menu `Layer` -> `Add Layer` -> `Add Vector Layer...`.
3. Pada `Vector Dataset(s)`, pilih `qgis_manual/Batas_Kecamatan_Semarang_Polos.shp`, lalu klik `Add` dan `Close`.

### Langkah 2: Impor CSV Bersih 2024
1. Klik menu `Layer` -> `Add Layer` -> `Add Delimited Text Layer...`.
2. Pada `File name`, pilih `qgis_manual/data_tbc_semarang_2024_clean.csv`.
3. Pada `File Format`, pilih `CSV (comma separated values)`.
4. Pada `Record and Fields Options`, pastikan `First record has field names` dan `Detect field types` tercentang.
5. Pada `Geometry Definition`, pilih `No geometry (attribute only table)`.
6. Periksa pratinjau tabel di bawah: pastikan `LUAS_KM2`, `POP_2024`, `KEPADATAN`, `KASUS_TBC`, `CNR_100K`, dan `POS_RATE` terbaca sebagai angka (`Integer` atau `Decimal`), kemudian klik `Add` dan `Close`.

### Langkah 3: Lakukan Attribute Join pada Kolom NAMOBJ
1. Klik kanan layer `Batas_Kecamatan_Semarang_Polos` di panel `Layers` -> pilih `Properties...`.
2. Pilih tab `Joins` di sisi kiri, lalu klik tombol `+` hijau di bagian bawah.
3. Atur parameter berikut:
   - `Join layer`: `data_tbc_semarang_2024_clean`
   - `Join field`: `NAMOBJ`
   - `Target field`: `NAMOBJ`
   - Centang `Custom field name prefix`, lalu kosongkan kotak teks di sebelahnya agar nama kolom tetap pendek dan bersih.
4. Klik `OK` -> `Apply` -> `OK`.
5. Klik kanan layer `Batas_Kecamatan_Semarang_Polos` -> `Open Attribute Table` untuk memastikan ke-16 kecamatan (termasuk `Gajahmungkur`) tidak memiliki nilai `NULL`.

### Langkah 4: Simpan Permanen Hasil Join
1. Klik kanan layer `Batas_Kecamatan_Semarang_Polos` -> `Export` -> `Save Features As...`.
2. Pilih `Format`: `GeoPackage` (atau `ESRI Shapefile`).
3. Simpan dengan nama `semarang_tbc_2024_final.gpkg`, pastikan `CRS` adalah `EPSG:4326 - WGS 84`, lalu klik `OK`.
4. Hapus layer `Batas_Kecamatan_Semarang_Polos` dan tabel CSV dari panel `Layers` agar hanya menyisakan layer permanen.

### Langkah 5: Gandakan Menjadi 3 Layer Peta Tematik
1. Klik kanan layer hasil simpan -> `Rename Layer` menjadi `Peta Prevalensi TBC`.
2. Klik kanan `Peta Prevalensi TBC` -> `Duplicate Layer` -> ubah namanya menjadi `Peta Kepadatan Penduduk`.
3. Klik kanan lagi -> `Duplicate Layer` -> ubah namanya menjadi `Peta Positivity Rate TBC`.

### Langkah 6: Atur Pewarnaan Graduated (5 Kelas Natural Breaks)
Buka `Properties` -> `Symbology` -> ubah `Single Symbol` menjadi `Graduated` pada masing-masing layer:

1. Layer `Peta Prevalensi TBC`:
   - `Value`: `CNR_100K`
   - `Color ramp`: `YlOrRd` atau `Reds`
   - `Mode`: `Natural Breaks (Jenks)`, `Classes`: `5` -> klik `Classify` -> `OK`.
2. Layer `Peta Kepadatan Penduduk`:
   - `Value`: `KEPADATAN`
   - `Color ramp`: `GnBu` atau `Greens`
   - `Mode`: `Natural Breaks (Jenks)`, `Classes`: `5` -> klik `Classify` -> `OK`.
3. Layer `Peta Positivity Rate TBC`:
   - `Value`: `POS_RATE`
   - `Color ramp`: `Oranges` atau `YlOrBr`
   - `Mode`: `Natural Breaks (Jenks)`, `Classes`: `5` -> klik `Classify` -> `OK`.

### Langkah 7: Aktifkan Data Muncul Saat Kursor Menyentuh Poligon (HTML Map Tip)
Buka `Properties` -> tab `Display` pada tiap layer, lalu tempel kode berikut ke kotak `HTML Map Tip`:

Untuk `Peta Prevalensi TBC`:
```html
<div style="font-family:sans-serif;padding:6px;">
  <b>Kec. [% "NAMOBJ" %]</b><br>
  CNR TBC: <b>[% "CNR_100K" %] per 100.000 jiwa</b><br>
  Kasus Puskesmas: [% "KASUS_TBC" %] kasus<br>
  Penduduk 2024: [% "POP_2024" %] jiwa
</div>
```

Untuk `Peta Kepadatan Penduduk`:
```html
<div style="font-family:sans-serif;padding:6px;">
  <b>Kec. [% "NAMOBJ" %]</b><br>
  Kepadatan: <b>[% "KEPADATAN" %] jiwa/km2</b><br>
  Luas Wilayah: [% "LUAS_KM2" %] km2<br>
  Penduduk 2024: [% "POP_2024" %] jiwa
</div>
```

Untuk `Peta Positivity Rate TBC`:
```html
<div style="font-family:sans-serif;padding:6px;">
  <b>Kec. [% "NAMOBJ" %]</b><br>
  Positivity Rate: <b>[% "POS_RATE" %]%</b><br>
  Kasus / Terduga: [% "KASUS_TBC" %] dari [% "TERDUGA_TB" %] orang<br>
  Klaster: [% "KLASTER_LABEL" %]
</div>
```

Setelah disimpan, klik menu atas `View` -> centang `Show Map Tips`. Saat kursor diarahkan ke poligon kecamatan, kotak data akan langsung muncul.

### Langkah 8: Ekspor 3 Peta ke VSCode via qgis2web
1. Centang hanya 1 layer aktif di panel `Layers` (misalnya `Peta Prevalensi TBC`, matikan 2 layer lain).
2. Klik menu `Web` -> `qgis2web` -> `Create web map`.
3. Pilih format `Leaflet` di bagian bawah jendela.
4. Pada tab `Layers and Groups`, centang `Popups` dan atur label atribut utama ke `inline label - visible with data`.
5. Pada tab `Appearance`:
   - `Template`: `full-screen`
   - Centang `Highlight on hover`
   - Centang `Popup on hover`
6. Pada tab `Export`, pilih `Export to folder` dan klik `Export`.
7. Ulangi untuk 2 layer lainnya bila Anda ingin menimpa folder `maps/prevalensi/`, `maps/kepadatan/`, dan `maps/positivity/` di proyek WebGIS. (Catatan: ketiga folder tersebut saat ini sudah terisi peta Leaflet interaktif dengan geometri asli `Lampiran.shp` dan data resmi 2024 sehingga WebGIS sudah langsung berjalan penuh).
