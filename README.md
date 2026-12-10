# React JS Admin Dashboard

Repository ini berisi **perencanaan proyek (project planning)** dan **dokumentasi teknis** untuk pengembangan **Admin Dashboard** berbasis **React JS**.

---

## Ringkasan Proyek

| Aspek | Detail |
| :--- | :--- |
| **Nama Proyek** | React Admin Dashboard |
| **Tujuan** | Membangun panel admin modern yang cepat, modular, responsif, dan mendukung Role-Based Access Control (RBAC) |
| **Tech Stack Utama** | React JS, Vite, Tailwind CSS, React Router, TanStack Query, Zustand |
| **Bahasa** | JavaScript / TypeScript (disarankan TypeScript untuk skalabilitas) |
| **Status** | Planning & Documentation |

---

## Fitur Utama (Scope)

### 1. Autentikasi & Otorisasi
- Login, Logout, Lupa Password, dan Refresh Token
- Proteksi route (`ProtectedRoute`) berdasarkan status login
- Role-Based Access Control (RBAC): `Super Admin`, `Admin`, `Editor`, `Viewer`

### 2. Dashboard Analytics
- KPI Summary Cards (Total User, Revenue, Orders, Active Sessions)
- Grafik tren penjualan & traffic (Area/Bar/Line Chart)
- Aktivitas terbaru (Recent Activity Log)

### 3. Manajemen Data (CRUD)
- **User Management**: daftar user, filter, pencarian, pagination, tambah/edit/nonaktifkan user
- **Product / Content Management**: manajemen katalog/konten dengan upload gambar
- **Order / Transaction Management**: pelacakan status transaksi & export CSV/PDF

### 4. Pengaturan & Preferensi
- Dark Mode / Light Mode toggle
- Profil pengguna & ubah password
- Pengaturan aplikasi & notifikasi

---

## Struktur Folder yang Direncanakan

```text
admin-dashboard/
├── docs/                       # Dokumentasi proyek & arsitektur
│   ├── PROJECT_PLAN.md         # Rencana proyek, timeline, sprint, dan risiko
│   ├── ARCHITECTURE.md         # Arsitektur React, state management, & folder
│   ├── DATABASE_AND_API.md     # Kontrak API & skema data
│   └── UI_UX_GUIDELINES.md     # Panduan desain, layout, & komponen UI
├── public/                     # Static assets (favicon, logo)
├── src/
│   ├── api/                    # Axios/Fetch instance & service endpoints
│   ├── assets/                 # Gambar, ikon, dan font lokal
│   ├── components/             # Komponen reusable
│   │   ├── ui/                 # Button, Input, Modal, Table, Badge
│   │   ├── charts/             # Wrapper komponen chart
│   │   └── layout/             # Sidebar, Topbar, Breadcrumb, Footer
│   ├── constants/              # Menu config, roles, status enums
│   ├── hooks/                  # Custom hooks (useAuth, useDebounce, dll.)
│   ├── pages/                  # Halaman berbasis route
│   │   ├── auth/               # Login, ForgotPassword
│   │   ├── dashboard/          # Overview analytics
│   │   ├── users/              # User list & detail
│   │   ├── products/           # Product CRUD
│   │   ├── orders/             # Order list & invoice
│   │   └── settings/           # App & profile settings
│   ├── routes/                 # Konfigurasi React Router & ProtectedRoute
│   ├── store/                  # Global client state (Zustand)
│   ├── utils/                  # Formatter (tanggal, mata uang), validator
│   ├── App.jsx
│   └── main.jsx
├── .env.example                # Contoh environment variables
├── .gitignore
├── CONTRIBUTING.md             # Panduan kontribusi & Git workflow
├── package.json
└── README.md
```

---

## Daftar Dokumentasi

1. [Project Plan & Timeline](docs/PROJECT_PLAN.md) — Tujuan, pembagian fase (MVP hingga Phase 3), estimasi sprint, dan manajemen risiko.
2. [System & Frontend Architecture](docs/ARCHITECTURE.md) — Tech stack, alur autentikasi, manajemen state, dan pola coding.
3. [API & Data Specification](docs/DATABASE_AND_API.md) — Daftar endpoint REST API, payload, dan struktur model data.
4. [UI/UX Guidelines](docs/UI_UX_GUIDELINES.md) — Struktur layout, palet warna, tipografi, dan standar aksesibilitas.
5. [Contributing Guide](CONTRIBUTING.md) — Aturan branching, format commit, dan checklist Pull Request.

---

## Rencana Setup Pengembangan (Saat Implementasi Dimulai)

```bash
# 1. Inisialisasi proyek dengan Vite (React)
npm create vite@latest . -- --template react

# 2. Install dependensi utama
npm install react-router-dom @tanstack/react-query zustand axios lucide-react recharts

# 3. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 4. Jalankan development server
npm run dev
```

---

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE) (atau sesuaikan dengan kebutuhan tim).
