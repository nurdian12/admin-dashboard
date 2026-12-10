# API & Data Specification

Dokumen ini mendefinisikan kontrak REST API dan skema data yang menjadi acuan antara tim Frontend (React JS) dan Backend (atau Mock API).

---

## 1. Standar Format Response

### Sukses (Single / List)
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 125,
    "totalPages": 13
  }
}
```
> Field `meta` hanya disertakan pada endpoint yang menggunakan pagination.

### Error
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Email format is invalid"
    }
  ]
}
```

---

## 2. Daftar Endpoint Utama

### A. Authentication (`/api/auth`)
| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Login dengan email & password, mengembalikan token & profil |
| `POST` | `/api/auth/refresh` | Memperbarui `accessToken` menggunakan `refreshToken` |
| `POST` | `/api/auth/logout` | Menghapus sesi / invalidate refresh token |
| `GET` | `/api/auth/me` | Mengambil profil user yang sedang login |

### B. Dashboard Analytics (`/api/analytics`)
| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/analytics/summary` | KPI cards (total user, revenue, total order, growth %) |
| `GET` | `/api/analytics/revenue-chart?range=30d` | Data time-series untuk grafik pendapatan |
| `GET` | `/api/analytics/recent-activities` | Log aktivitas terbaru sistem/admin |

### C. User Management (`/api/users`)
| Method | Endpoint | Query / Body | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users` | `?page=1&limit=10&search=&role=&status=` | Daftar user dengan pagination & filter |
| `GET` | `/api/users/:id` | - | Detail user berdasarkan ID |
| `POST` | `/api/users` | `{ name, email, password, role }` | Tambah user baru |
| `PATCH` | `/api/users/:id` | `{ name, role, status }` | Update data/role/status user |
| `DELETE` | `/api/users/:id` | - | Hapus atau soft-delete user |

### D. Product Management (`/api/products`)
| Method | Endpoint | Query / Body | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | `?page=1&limit=10&search=&category=` | Daftar produk |
| `POST` | `/api/products` | `multipart/form-data` atau JSON | Tambah produk baru |
| `PATCH` | `/api/products/:id` | `{ name, price, stock, status }` | Update produk |
| `DELETE` | `/api/products/:id` | - | Hapus produk |

### E. Order Management (`/api/orders`)
| Method | Endpoint | Query / Body | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/orders` | `?page=1&limit=10&status=&startDate=&endDate=` | Daftar transaksi |
| `GET` | `/api/orders/:id` | - | Detail transaksi & item |
| `PATCH` | `/api/orders/:id/status` | `{ status }` | Update status (`pending`, `paid`, `shipped`, `completed`, `cancelled`) |

---

## 3. Model Data Utama

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  avatarUrl?: string;
  lastLoginAt?: string;
  createdAt: string;
}
```

### Product
```typescript
interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'published' | 'draft' | 'out_of_stock';
  imageUrl?: string;
  createdAt: string;
}
```

### Order
```typescript
interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  createdAt: string;
}
```
