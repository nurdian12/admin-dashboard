# Database (Prisma) & Next.js API Specification

Dokumen ini mendefinisikan skema database menggunakan **Prisma ORM** (PostgreSQL / SQLite) serta kontrak **Next.js App Router API Route Handlers** (`/api/*`).

---

## 1. Skema Database (`prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // Bisa diganti "sqlite" untuk local dev cepat
  url      = env("DATABASE_URL")
}

enum Role {
  SUPER_ADMIN
  ADMIN
  EDITOR
  VIEWER
}

enum UserStatus {
  ACTIVE
  INACTIVE
}

enum ProductStatus {
  PUBLISHED
  DRAFT
  OUT_OF_STOCK
}

enum OrderStatus {
  PENDING
  PAID
  SHIPPED
  COMPLETED
  CANCELLED
}

model User {
  id           String        @id @default(cuid())
  name         String
  email        String        @unique
  passwordHash String
  role         Role          @default(VIEWER)
  status       UserStatus    @default(ACTIVE)
  avatarUrl    String?
  lastLoginAt  DateTime?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  activities   ActivityLog[]
}

model Product {
  id         String        @id @default(cuid())
  sku        String        @unique
  name       String
  category   String
  price      Int
  stock      Int           @default(0)
  status     ProductStatus @default(DRAFT)
  imageUrl   String?
  createdAt  DateTime      @default(now())
  updatedAt  DateTime      @updatedAt
  orderItems OrderItem[]
}

model Order {
  id            String      @id @default(cuid())
  orderNumber   String      @unique
  customerName  String
  customerEmail String
  totalAmount   Int
  status        OrderStatus @default(PENDING)
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  items         OrderItem[]
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  productId String
  quantity  Int
  price     Int
  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id])
}

model ActivityLog {
  id        String   @id @default(cuid())
  userId    String
  action    String
  target    String?
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

---

## 2. Standar Format Response Next.js Route Handler

### Sukses (`NextResponse.json(..., { status: 200 })`)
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

### Error (`400`, `401`, `403`, `404`, `500`)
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

## 3. Daftar Next.js API Route Handlers (`src/app/api/`)

### A. Authentication
| Method | Route File | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `src/app/api/auth/login/route.js` | Verifikasi email & password (`bcryptjs`), set HTTP-Only Cookie JWT |
| `POST` | `src/app/api/auth/logout/route.js` | Hapus cookie sesi |
| `GET` | `src/app/api/auth/me/route.js` | Mengambil profil user aktif dari JWT cookie |

### B. Dashboard Analytics
| Method | Route File | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `src/app/api/analytics/summary/route.js` | Agregasi Prisma (`count`, `aggregate._sum`) untuk KPI cards |
| `GET` | `src/app/api/analytics/revenue-chart/route.js` | Data time-series pendapatan berdasarkan rentang tanggal |
| `GET` | `src/app/api/analytics/activities/route.js` | Log aktivitas terbaru dari tabel `ActivityLog` |

### C. User Management
| Method | Route File | Query / Body | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `src/app/api/users/route.js` | `?page=1&limit=10&search=&role=&status=` | Query `prisma.user.findMany` + `count` |
| `POST` | `src/app/api/users/route.js` | `{ name, email, password, role }` | Hash password & `prisma.user.create` |
| `GET` | `src/app/api/users/[id]/route.js` | - | Detail user (`prisma.user.findUnique`) |
| `PATCH` | `src/app/api/users/[id]/route.js` | `{ name, role, status }` | Update user (`prisma.user.update`) |
| `DELETE` | `src/app/api/users/[id]/route.js` | - | Hapus user (`prisma.user.delete`) |

### D. Product & Order Management
| Method | Route File | Deskripsi |
| :--- | :--- | :--- |
| `GET/POST` | `src/app/api/products/route.js` | Daftar produk & tambah produk baru |
| `PATCH/DELETE` | `src/app/api/products/[id]/route.js` | Update atau hapus produk |
| `GET` | `src/app/api/orders/route.js` | Daftar transaksi dengan filter status & tanggal |
| `PATCH` | `src/app/api/orders/[id]/route.js` | Update status pesanan (`PENDING` -> `PAID` -> `COMPLETED`) |
