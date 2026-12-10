# System & Frontend Architecture

Dokumen ini menjelaskan keputusan teknis, struktur arsitektur, alur data, dan pola pengembangan untuk **React JS Admin Dashboard**.

---

## 1. Tech Stack

| Kategori | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Full-stack React: mendukung UI, API Route Handlers (`/api/*`), & Middleware |
| **UI Library** | React JS (v18/v19) | Ekosistem luas, mendukung Server & Client Components |
| **Database & ORM** | PostgreSQL / SQLite + Prisma ORM | Schema type-safe, migrasi otomatis, mudah di-query dari Next.js API |
| **Server State** | TanStack Query (React Query) | Caching otomatis, background refetch, loading/error state untuk Client Components |
| **Client State** | Zustand | Ringan, boilerplate minimal (untuk sidebar toggle, theme, auth user) |
| **Auth & Security** | `jose` (JWT) + `bcryptjs` + HTTP-only Cookie | Aman dari XSS, kompatibel dengan Next.js Edge Middleware |
| **Styling** | Tailwind CSS | Utility-first, konsisten, mudah kustomisasi dark mode |
| **Icons** | Lucide React | Ikon modern, ringan, dan tree-shakeable |
| **Charts** | Recharts | Deklaratif, berbasis komponen React, responsif |
| **Form & Validasi** | React Hook Form + Zod | Validasi konsisten di Client Form maupun Next.js API Route |
| **Testing** | Vitest + React Testing Library | Cepat dan mudah untuk unit & component testing |

---

## 2. Alur Autentikasi & Token

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant N as Next.js Middleware / App
    participant API as Next.js Route Handler (/api/*)
    participant DB as Prisma + PostgreSQL/SQLite

    U->>N: Submit Login (Email & Password)
    N->>API: POST /api/auth/login
    API->>DB: prisma.user.findUnique({ email })
    DB-->>API: User record (hashed password)
    API->>API: Verifikasi bcrypt & buat JWT
    API-->>U: 200 OK + Set HTTP-Only Cookie (token)
    U->>N: Akses halaman /users
    N->>N: Middleware cek validitas JWT Cookie
    N->>API: GET /api/users
    API->>DB: prisma.user.findMany(...)
    DB-->>API: Data Users
    API-->>U: 200 OK (JSON Data)
```

### Aturan Keamanan Next.js + Database
- Simpan JWT di **HTTP-Only Cookie** (bukan `localStorage`) agar terlindungi dari serangan XSS.
- Gunakan `src/middleware.js` untuk memblokir akses ke `/dashboard/*`, `/users/*`, `/api/users/*` sebelum request masuk ke halaman/handler.
- Selalu validasi `role` user di dalam Next.js API Route Handler sebelum melakukan query mutasi (`POST`, `PATCH`, `DELETE`).

---

## 3. Pemisahan State (State Management)

1. **Server State (`TanStack Query`)**
   - Semua data yang berasal dari API: daftar user, detail produk, statistik dashboard, daftar order.
   - Jangan menyalin data API ke Zustand kecuali benar-benar diperlukan.
2. **Client / UI State (`Zustand`)**
   - Status sidebar (terbuka/tertutup).
   - Tema aplikasi (`light` / `dark`).
   - Informasi user yang sedang login & status autentikasi.
3. **Local Component State (`useState` / `React Hook Form`)**
   - State modal buka/tutup lokal, input form, tab aktif.

---

## 4. Arsitektur Layering

```text
React Client Components (src/app/(dashboard)/*)
  └── Memanggil TanStack Query / Server Actions
        └── Memanggil Next.js Route Handlers (src/app/api/*/route.js)
              └── Menggunakan Prisma Client Singleton (src/lib/prisma.js)
                    └── Berkomunikasi dengan Database (PostgreSQL / SQLite)
```

### Contoh Pola Prisma Singleton (`src/lib/prisma.js`)
- Gunakan `globalForPrisma` di mode development agar Next.js Hot Module Replacement (HMR) tidak membuka koneksi database berulang kali.
- Pisahkan fungsi query atau validasi Zod di `src/lib/validators/` agar Route Handler tetap ringkas.

---

## 5. Optimasi Performa

- **Route-based Code Splitting**: Gunakan `React.lazy(() => import(...))` pada halaman berat (seperti halaman analitik atau editor) agar *initial bundle* tetap kecil.
- **Debounced Search**: Gunakan hook `useDebounce` (delay 300–500ms) pada kolom pencarian tabel agar tidak memicu request API di setiap ketikan.
- **Memoization**: Gunakan `useMemo` / `useCallback` hanya pada kalkulasi berat atau props yang dikirim ke komponen chart/tabel besar.
