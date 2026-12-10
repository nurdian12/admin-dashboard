import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueAgg, recentOrders, activities] =
      await Promise.all([
        prisma.user.count(),
        prisma.product.count(),
        prisma.order.count(),
        prisma.order.aggregate({
          _sum: { totalAmount: true },
        }),
        prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
        }),
        prisma.activityLog.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: { name: true, role: true },
            },
          },
        }),
      ]);

    return NextResponse.json({
      success: true,
      data: {
        kpis: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalRevenue: revenueAgg._sum.totalAmount || 0,
        },
        recentOrders,
        activities,
      },
    });
  } catch (error) {
    console.error("Summary error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memuat ringkasan dashboard" },
      { status: 500 }
    );
  }
}
