import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error("GET products error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data produk" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { sku, name, category, price, stock, status } = await request.json();

    if (!sku || !name || !category) {
      return NextResponse.json(
        { success: false, message: "SKU, nama, dan kategori wajib diisi" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        sku,
        name,
        category,
        price: Number(price) || 0,
        stock: Number(stock) || 0,
        status: status || "PUBLISHED",
      },
    });

    return NextResponse.json(
      { success: true, message: "Produk ditambahkan", data: product },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST product error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menambah produk" },
      { status: 500 }
    );
  }
}
