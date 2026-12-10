# React JS Admin Dashboard

Repository ini berisi **perencanaan proyek (project planning)** dan **dokumentasi teknis** untuk pengembangan **Admin Dashboard** berbasis **React JS / Next.js** dengan **Prisma ORM + PostgreSQL (atau SQLite untuk dev)** sebagai layer database.

---

## Ringkasan Proyek

| Aspek | Detail |
| :--- | :--- |
| **Nama Proyek** | React Admin Dashboard |
| **Tujuan** | Membangun panel admin modern yang cepat, modular, responsif, dan mendukung Role-Based Access Control (RBAC) |
| **Tech Stack Utama** | React JS (Next.js App Router), Tailwind CSS, TanStack Query, Zustand, Prisma ORM, PostgreSQL |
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
│   ├── ARCHITECTURE.md         # Arsitektur Next.js + React, Prisma, & folder
│   ├── DATABASE_AND_API.md     # Skema database Prisma & Next.js API Route Handlers
│   └── UI_UX_GUIDELINES.md     # Panduan desain, layout, & komponen UI
├── prisma/
│   ├── schema.prisma           # Definisi model database (User, Product, Order)
│   └── seed.js                 # Data awal (admin default & dummy data)
├── public/                     # Static assets (favicon, logo)
├── src/
│   ├── app/                    # Next.js App Router (pages & API routes)
│   │   ├── api/                # Route Handlers (auth, users, products, orders)
│   │   ├── (auth)/login/       # Halaman login
│   │   └── (dashboard)/        # Halaman dashboard (users, products, orders, settings)
│   ├── components/             # Komponen React reusable
│   │   ├── ui/                 # Button, Input, Modal, Table, Badge
│   │   ├── charts/             # Wrapper komponen chart
│   │   └── layout/             # Sidebar, Topbar, Breadcrumb, Footer
│   ├── constants/              # Menu config, roles, status enums
│   ├── hooks/                  # Custom hooks (useAuth, useDebounce, dll.)
│   ├── lib/                    # Prisma client singleton, auth helper, utils
│   └── store/                  # Global client state (Zustand)
├── .env.example                # Contoh environment variables (DATABASE_URL, dll.)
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
# 1. Inisialisasi proyek Next.js (React JS full-stack)
npx create-next-app@latest . --js --tailwind --eslint --app --src-dir

# 2. Install dependensi utama (UI, State, Database ORM)
npm install @tanstack/react-query zustand lucide-react recharts prisma @prisma/client bcryptjs jose

# 3. Inisialisasi Prisma & migrasi database
npx prisma init
npx prisma migrate dev --name init

# 4. Jalankan development server
npm run dev
```

---

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE) (atau sesuaikan dengan kebutuhan tim).
