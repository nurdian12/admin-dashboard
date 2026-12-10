# System & Frontend Architecture

Dokumen ini menjelaskan keputusan teknis, struktur arsitektur, alur data, dan pola pengembangan untuk **React JS Admin Dashboard**.

---

## 1. Tech Stack

| Kategori | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Build Tool** | Vite | Build dan HMR (Hot Module Replacement) sangat cepat |
| **UI Library** | React JS (v18/v19) | Ekosistem luas, komponen modular |
| **Routing** | React Router DOM (v6/v7) | Mendukung nested routes, layout wrapper, dan route guard |
| **Server State** | TanStack Query (React Query) | Caching otomatis, background refetch, loading/error state |
| **Client State** | Zustand | Ringan, boilerplate minimal (untuk sidebar toggle, theme, auth user) |
| **HTTP Client** | Axios | Mendukung interceptor untuk token & refresh token otomatis |
| **Styling** | Tailwind CSS | Utility-first, konsisten, mudah kustomisasi dark mode |
| **Icons** | Lucide React | Ikon modern, ringan, dan tree-shakeable |
| **Charts** | Recharts | Deklaratif, berbasis komponen React, responsif |
| **Form & Validasi** | React Hook Form + Zod | Performa tinggi (uncontrolled) dengan validasi skema yang rapi |
| **Testing** | Vitest + React Testing Library | Terintegrasi native dengan Vite |

---

## 2. Alur Autentikasi & Token

```mermaid
sequenceDiagram
    participant U as User
    participant R as React App
    participant A as Axios Interceptor
    participant B as Backend API

    U->>R: Submit Login (Email & Password)
    R->>B: POST /api/auth/login
    B-->>R: 200 OK (accessToken, refreshToken, user)
    R->>R: Simpan user & token ke Auth Store
    U->>R: Buka halaman /users
    R->>A: GET /api/users (Header: Bearer accessToken)
    A->>B: Forward Request
    alt accessToken Expired (401)
        B-->>A: 401 Unauthorized
        A->>B: POST /api/auth/refresh
        B-->>A: New accessToken
        A->>B: Retry GET /api/users
    end
    B-->>R: 200 OK (Data Users)
```

### Aturan Keamanan Frontend
- Jangan menyimpan data sensitif (seperti password) di `localStorage`.
- Gunakan `ProtectedRoute` untuk memblokir user yang belum login, dan `RoleGuard` untuk membatasi akses halaman berdasarkan role.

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
Pages (src/pages)
  └── Memanggil Custom Hooks / TanStack Query
        └── Memanggil API Service (src/api/*.service.js)
              └── Menggunakan Axios Instance (src/api/axios.js)
                    └── Berkomunikasi dengan Backend REST API
```

### Contoh Pola API Service
- `src/api/axios.js`: Konfigurasi `baseURL`, timeout, request interceptor (inject token), dan response interceptor (handle 401/error global).
- `src/api/user.service.js`: Fungsi murni seperti `getUsers(params)`, `createUser(payload)`, `updateUser(id, payload)`, `deleteUser(id)`.

---

## 5. Optimasi Performa

- **Route-based Code Splitting**: Gunakan `React.lazy(() => import(...))` pada halaman berat (seperti halaman analitik atau editor) agar *initial bundle* tetap kecil.
- **Debounced Search**: Gunakan hook `useDebounce` (delay 300–500ms) pada kolom pencarian tabel agar tidak memicu request API di setiap ketikan.
- **Memoization**: Gunakan `useMemo` / `useCallback` hanya pada kalkulasi berat atau props yang dikirim ke komponen chart/tabel besar.
