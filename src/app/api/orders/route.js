import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            product: { select: { name: true, sku: true } },
          },
        },
      },
    });
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    console.error("GET orders error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data pesanan" },
      { status: 500 }
    );
  }
}
