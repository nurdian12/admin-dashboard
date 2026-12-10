# Project Plan: React JS Admin Dashboard

Dokumen ini menjabarkan rencana pengembangan aplikasi **Admin Dashboard** menggunakan **React JS**, mulai dari ruang lingkup, pembagian fase, jadwal sprint, hingga mitigasi risiko.

---

## 1. Tujuan Proyek

1. Menyediakan antarmuka administrasi terpusat untuk mengelola pengguna, produk/konten, transaksi, dan analitik bisnis.
2. Membangun arsitektur frontend yang **modular**, mudah dirawat (*maintainable*), dan siap dikembangkan oleh tim.
3. Memberikan pengalaman pengguna yang cepat dengan *optimistic UI*, *caching* data yang efisien, serta dukungan responsif untuk desktop maupun tablet/mobile.

---

## 2. Target Pengguna & Role

| Role | Hak Akses Utama |
| :--- | :--- |
| **Super Admin** | Akses penuh ke seluruh modul, manajemen admin & role, serta pengaturan sistem. |
| **Admin** | Manajemen user, produk, transaksi, dan melihat laporan analitik. |
| **Editor** | Mengelola konten/produk tanpa akses ke pengaturan sistem atau manajemen user. |
| **Viewer** | Hanya dapat melihat (*read-only*) dashboard dan laporan. |

---

## 3. Ruang Lingkup & Pembagian Fase

### Fase 1 — MVP (Minimum Viable Product)
Fokus pada fondasi proyek, database Next.js + Prisma, autentikasi, layout utama, dan modul CRUD inti.
- Setup Next.js (App Router) + Tailwind CSS + ESLint/Prettier.
- Setup **Prisma ORM** dengan **PostgreSQL** (atau **SQLite** untuk local development) & jalankan migrasi awal (`User`, `Product`, `Order`).
- Sistem Login, Logout, dan proteksi route menggunakan Next.js Middleware (`src/middleware.js`).
- Layout utama: Sidebar (collapsible), Topbar, Breadcrumb, dan halaman 404/403.
- Dashboard Overview dengan KPI cards dan 1–2 grafik utama.
- Modul **User Management** (Read, Create, Update, Delete, Search, Pagination) terhubung langsung ke Next.js Route Handlers (`/api/users`).

### Fase 2 — Core Business Modules & UX Polish
Fokus pada fitur bisnis tambahan dan peningkatan produktivitas admin.
- Modul **Product / Content Management** & **Order Management**.
- Filter lanjutan (multi-filter, date range picker, sorting).
- Export data tabel ke format **CSV / Excel**.
- Dark Mode / Light Mode dengan persistensi ke `localStorage`.
- Notifikasi toast & konfirmasi modal yang konsisten.

### Fase 3 — Optimization, Testing & Deployment
Fokus pada kualitas kode, performa, keamanan, dan kesiapan produksi.
- Code splitting & lazy loading per halaman (`React.lazy` & `Suspense`).
- Unit & integration testing (Vitest + React Testing Library).
- Audit performa (Lighthouse) & aksesibilitas (a11y).
- Setup CI/CD (GitHub Actions) untuk lint, test, dan build otomatis.
- Deployment ke Vercel / Netlify / Docker + Nginx.

---

## 4. Estimasi Timeline (6 Minggu / 3 Sprint)

```mermaid
flowchart LR
    S1["Sprint 1 (Minggu 1-2)\nSetup, Auth, Layout, Dashboard"] --> S2["Sprint 2 (Minggu 3-4)\nCRUD Modules, Filter, Export"]
    S2 --> S3["Sprint 3 (Minggu 5-6)\nDark Mode, Testing, CI/CD, Deploy"]
```

| Sprint | Durasi | Target Deliverables |
| :--- | :--- | :--- |
| **Sprint 1** | Minggu 1 – 2 | Repo setup, Design System dasar, Auth flow, Sidebar/Topbar, Dashboard Overview |
| **Sprint 2** | Minggu 3 – 4 | User CRUD, Product CRUD, Order list, Table pagination/filter, Toast & Modal |
| **Sprint 3** | Minggu 5 – 6 | Dark mode, RBAC guard, Unit/Component tests, GitHub Actions CI, Production deploy |

---

## 5. Kriteria Selesai (Definition of Done)

Sebuah fitu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        r dianggap selesai apabila:
1. Komponen berjalan sesuai spesifikasi tanpa error di console browser.
2. Responsif pada ukuran layar Desktop (`>= 1280px`), Tablet (`768px`), dan Mobile (`375px`).
3. Menangani state **Loading**, **Empty**, dan **Error** dengan baik.
4. Lolos pemeriksaan `eslint` tanpa warning kritis.
5. Sudah direview melalui Pull Request di GitHub.

---

## 6. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Koneksi database lambat / connection limit di Next.js** | Error saat hot-reload dev | Gunakan pola **Prisma Client Singleton** di `src/lib/prisma.js` agar tidak membuat koneksi baru di setiap HMR. |
| **State global menjadi berantakan** | Sulit debug & banyak re-render | Pisahkan *Server State* (TanStack Query) dan *Client UI State* (Zustand). |
| **Performa tabel lambat saat data besar** | UI terasa lag | Wajib gunakan *server-side pagination*, *debounced search*, dan hindari render seluruh row sekaligus. |
| **Akses tidak sah ke halaman admin** | Celah keamanan | Terapkan validasi role di frontend (`RoleGuard`) **dan** pastikan backend memvalidasi JWT & role di setiap endpoint. |