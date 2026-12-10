import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    if (!status) {
      return NextResponse.json(
        { success: false, message: "Status wajib diisi" },
        { status: 400 }
      );
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({
      success: true,
      message: "Status pesanan diperbarui",
      data: order,
    });
  } catch (error) {
    console.error("PATCH order error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui status pesanan" },
      { status: 500 }
    );
  }
}
