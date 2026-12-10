import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(body.sku ? { sku: body.sku } : {}),
        ...(body.name ? { name: body.name } : {}),
        ...(body.category ? { category: body.category } : {}),
        ...(body.price !== undefined ? { price: Number(body.price) } : {}),
        ...(body.stock !== undefined ? { stock: Number(body.stock) } : {}),
        ...(body.status ? { status: body.status } : {}),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Produk diperbarui",
      data: product,
    });
  } catch (error) {
    console.error("PATCH product error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui produk" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Produk dihapus" });
  } catch (error) {
    console.error("DELETE product error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menghapus produk" },
      { status: 500 }
    );
  }
}
