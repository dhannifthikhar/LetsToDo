# Rancangan Perubahan — Verse_1 (LetsToDo!)

## 1. Ringkasan Scope Perubahan
Perubahan pada proyek **Verse_1** difokuskan pada dua hal utama:
1. **Perbaikan Desain Visual & Konsistensi Tata Letak**:
   - Mendefinisikan token CSS yang sebelumnya belum terpasang (`--bg`, `--surface`, `--shadow-sm`, `--shadow-md`) di `:root` pada `CSS/style.css`.
   - Menambahkan transisi ringan dan efek *hover/active* yang halus pada tombol (`.btn`), kartu statistik (`.stat`), dan panel (`.panel`).
2. **Penambahan Fitur Motivasi pada Dashboard**:
   - Menampilkan kartu **Daily Motivation** di `dashboard.html` (dirender melalui `pageDashboard()` di `JS/app.js`).
   - Menyediakan kutipan motivasi harian, pesan penyemangat kontekstual berdasarkan progres tugas (`activeCount`, `completedCount`, `overdueCount`), serta tombol **New quote** untuk mengacak kutipan secara langsung.

## 2. Arsitektur & Alur Fitur Motivasi
1. **Data Kutipan**: Disimpan pada array `MOTIVATION_QUOTES` di `JS/app.js`. Kutipan awal dipilih secara deterministik berdasarkan tanggal (`new Date().getDate() % MOTIVATION_QUOTES.length`).
2. **Konteks Progres**: Fungsi `getMotivationContext(activeCount, completedCount, overdueCount)` menghasilkan pesan penyemangat dinamis sesuai kondisi tugas pengguna (semua selesai, ada tugas *overdue*, sudah menyelesaikan >= 3 tugas, atau kondisi default).
3. **Interaksi Pengguna**: Klik pada tombol `#btn-motivation-refresh` memicu *event delegation* pada `document` yang memilih indeks kutipan baru yang berbeda dari indeks aktif, lalu memperbarui teks `#motivation-quote` dengan efek transisi *fade* (`is-fading`).

## 3. File yang Disentuh
- `CSS/style.css`: Penambahan variabel `:root`, penyempurnaan `.btn`, `.stat`, `.panel`, serta penambahan gaya `.motivation-card` dan aturan responsifnya.
- `JS/app.js`: Penambahan `MOTIVATION_QUOTES`, `getMotivationContext()`, integrasi `.motivation-card` di `pageDashboard()`, serta *event listener* untuk tombol `#btn-motivation-refresh`.
- `rancangan.md` & `desain.md`: Dokumentasi rancangan dan panduan desain.

## 4. Batasan (Apa yang Tidak Diubah)
- **Tidak mengubah** logika bisnis utama pengelolaan tugas, struktur data `localStorage`, maupun alur autentikasi/form pada `login.html` dan `register.html`.
- **Tidak mengubah** struktur folder, penamaan file, maupun halaman lain di luar kebutuhan fitur motivasi di `dashboard.html`.
- **Tidak menambah** dependensi eksternal, framework baru, atau endpoint API/database.
