const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: "admin@dashboard.dev" },
    update: {},
    create: {
      name: "Super Admin",
      email: "admin@dashboard.dev",
      passwordHash: adminPassword,
      role: "SUPER_ADMIN",
      status: "ACTIVE",
    },
  });

  const users = [
    { name: "Siti Rahma", email: "siti@dashboard.dev", role: "ADMIN", status: "ACTIVE" },
    { name: "Budi Santoso", email: "budi@dashboard.dev", role: "EDITOR", status: "ACTIVE" },
    { name: "Dewi Lestari", email: "dewi@dashboard.dev", role: "VIEWER", status: "ACTIVE" },
    { name: "Andi Pratama", email: "andi@dashboard.dev", role: "EDITOR", status: "INACTIVE" },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        passwordHash: userPassword,
      },
    });
  }

  const products = [
    { sku: "PRD-001", name: "Mechanical Keyboard Pro", category: "Electronics", price: 1250000, stock: 42, status: "PUBLISHED" },
    { sku: "PRD-002", name: "Ergonomic Wireless Mouse", category: "Electronics", price: 450000, stock: 85, status: "PUBLISHED" },
    { sku: "PRD-003", name: "4K IPS Monitor 27-inch", category: "Monitors", price: 4800000, stock: 12, status: "PUBLISHED" },
    { sku: "PRD-004", name: "USB-C Multiport Hub", category: "Accessories", price: 320000, stock: 0, status: "OUT_OF_STOCK" },
    { sku: "PRD-005", name: "Standing Desk Frame", category: "Furniture", price: 3200000, stock: 8, status: "DRAFT" },
  ];

  const createdProducts = [];
  for (const p of products) {
    const prod = await prisma.product.upsert({
      where: { sku: p.sku },
      update: {},
      create: p,
    });
    createdProducts.push(prod);
  }

  const orders = [
    { orderNumber: "ORD-2026-001", customerName: "Rizky Ramadhan", customerEmail: "rizky@example.com", totalAmount: 1700000, status: "COMPLETED" },
    { orderNumber: "ORD-2026-002", customerName: "Nadia Putri", customerEmail: "nadia@example.com", totalAmount: 4800000, status: "PAID" },
    { orderNumber: "ORD-2026-003", customerName: "Fajar Nugroho", customerEmail: "fajar@example.com", totalAmount: 900000, status: "SHIPPED" },
    { orderNumber: "ORD-2026-004", customerName: "Clara Wijaya", customerEmail: "clara@example.com", totalAmount: 1250000, status: "PENDING" },
  ];

  for (const o of orders) {
    await prisma.order.upsert({
      where: { orderNumber: o.orderNumber },
      update: {},
      create: {
        ...o,
        items: {
          create: {
            productId: createdProducts[0].id,
            quantity: 1,
            price: createdProducts[0].price,
          },
        },
      },
    });
  }

  const logCount = await prisma.activityLog.count();
  if (logCount === 0) {
    await prisma.activityLog.createMany({
      data: [
        { userId: superAdmin.id, action: "Inisialisasi database & seed data awal", target: "System" },
        { userId: superAdmin.id, action: "Menambahkan produk baru", target: "Mechanical Keyboard Pro" },
        { userId: superAdmin.id, action: "Memperbarui status pesanan", target: "ORD-2026-001" },
      ],
    });
  }

  console.log("Seed data berhasil dibuat.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
