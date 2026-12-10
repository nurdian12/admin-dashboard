# UI/UX Guidelines

Dokumen ini menjadi acuan standar desain antarmuka agar seluruh halaman **Admin Dashboard** terasa konsisten, bersih, dan nyaman digunakan.

---

## 1. Struktur Layout Utama

```text
+-------------------------------------------------------------------+
|  Sidebar (240px / 72px)   |  Topbar (Height: 64px)                |
|                           |  [Search]      [Theme] [Notif] [User] |
|  - Logo                   |---------------------------------------|
|  - Dashboard              |  Breadcrumb: Home / Users             |
|  - Users                  |                                       |
|  - Products               |  Main Content Area                    |
|  - Orders                 |  (Padding: 24px, Max-width: 1440px)   |
|  - Settings               |                                       |
+-------------------------------------------------------------------+
```

### Perilaku Responsif
- **Desktop (`>= 1024px`)**: Sidebar tampil permanen dan bisa di-*collapse* menjadi mode ikon (`72px`).
- **Tablet & Mobile (`< 1024px`)**: Sidebar berubah menjadi *slide-over drawer* yang dibuka lewat tombol hamburger di Topbar.

---

## 2. Sistem Warna & Tema

### Light Mode (Default)
- **Background Utama**: `#F8FAFC` (Slate 50)
- **Surface / Card**: `#FFFFFF`
- **Border**: `#E2E8F0` (Slate 200)
- **Text Primary**: `#0F172A` (Slate 900)
- **Text Secondary**: `#64748B` (Slate 500)

### Dark Mode
- **Background Utama**: `#0F172A` (Slate 900)
- **Surface / Card**: `#1E293B` (Slate 800)
- **Border**: `#334155` (Slate 700)
- **Text Primary**: `#F8FAFC` (Slate 50)
- **Text Secondary**: `#94A3B8` (Slate 400)

### Semantic Colors
- **Primary Action**: `#2563EB` (Blue 600)
- **Success**: `#16A34A` (Green 600)
- **Warning**: `#D97706` (Amber 600)
- **Danger / Delete**: `#DC2626` (Red 600)

---

## 3. Standar Komponen UI

1. **Data Table**
   - Wajib memiliki *loading skeleton* saat fetching data.
   - Wajib memiliki *empty state* yang informatif ketika hasil filter kosong.
   - Kolom aksi (Edit, Delete) diletakkan di kolom paling kanan.
2. **Feedback & Konfirmasi**
   - Aksi destruktif (seperti hapus user/produk) **wajib** memunculkan Modal Konfirmasi terlebih dahulu.
   - Hasil mutasi (Create/Update/Delete) ditampilkan melalui Toast Notification di pojok kanan atas/bawah.
3. **Form**
   - Tampilkan pesan error validasi tepat di bawah field input terkait.
   - Nonaktifkan tombol Submit (*disabled + spinner*) selama proses request berlangsung untuk mencegah *double submit*.
