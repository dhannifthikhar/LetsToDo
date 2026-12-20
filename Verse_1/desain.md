# Panduan Desain Visual — Verse_1 (LetsToDo!)

## 1. Palet Warna
- **Background (`--bg`)**: `#f6f8fc` (latar belakang halaman utama yang lembut agar kartu `#ffffff` menonjol).
- **Surface (`--surface`)**: `#ffffff` (latar kartu `.stat`, `.panel`, dan kontainer utama).
- **Primary Text / Navy (`--navy`)**: `#0b1a3a` (teks utama dan judul).
- **Primary Accent / Blue (`--blue`)**: `#1668ff` (tombol utama, aksen garis kiri kartu motivasi, tautan).
- **Primary Accent Hover (`--blue-dark`)**: `#0f52cc` (status *hover* tombol utama dan teks badge).
- **Border / Line (`--line`)**: `#e3e8f2` (garis tepi kartu dan pemisah halus).
- **Muted Text (`--muted`)**: `#5a6782` (teks sekunder, subjudul, dan konteks motivasi).

## 2. Tipografi
- **Font Family**: `"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif`.
- **Hierarki**:
  - Greeting (`h1.greeting`): `26px`, `letter-spacing: -0.02em`.
  - Panel Title (`.panel h3`): `16px`.
  - Body / Quote (`.motivation-quote`): `16px`, `font-weight: 600`, `line-height: 1.45`.
  - Context / Meta (`.motivation-context`, `.muted`): `13px`–`14px`.
  - Badge (`.motivation-badge`): `12px`, `font-weight: 700`.

## 3. Spacing & Elevasi
- **Radius Kartu**: `14px` untuk `.stat`, `.panel`, dan `.motivation-card`.
- **Radius Tombol**: `10px` (`.btn`) dengan tinggi minimum `44px` (`36px` untuk `.btn.sm`).
- **Shadow**:
  - `--shadow-sm`: `0 2px 8px rgba(11, 26, 58, 0.04)` (keadaan normal).
  - `--shadow-md`: `0 6px 18px rgba(11, 26, 58, 0.07)` (keadaan *hover*).
- **Transisi**: `0.15s`–`0.2s ease` pada *border-color*, *box-shadow*, *background-color*, dan *transform*.

## 4. Gaya & Penempatan Fitur Motivasi (`.motivation-card`)
- **Penempatan**: Tepat di bawah `.greeting-sub` dan di atas grid `.stats` pada `dashboard.html`.
- **Visual**:
  - Latar gradasi halus `linear-gradient(135deg, #ffffff 0%, #f1f6ff 100%)`.
  - Border `1px solid #d5e3ff` dengan aksen kiri `4px solid var(--blue)`.
  - Tata letak *flex* horizontal: `.motivation-body` (badge, kutipan, konteks progres) di kiri dan `.motivation-action` (tombol `New quote`) di kanan.

## 5. Perilaku Responsif
- Pada layar `<= 640px`, `.motivation-card` berubah menjadi tata letak vertikal (`flex-direction: column`, `align-items: flex-start`), dengan tombol `.motivation-action .btn` melebar penuh (`width: 100%`) agar mudah disentuh di perangkat mobile.
