import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const setting = await prisma.appSetting.upsert({
      where: { id: "default" },
      update: {},
      create: {
        id: "default",
        appName: "AdminPanel",
        tagline: "Panel Administrasi Bisnis",
        supportEmail: "support@dashboard.dev",
      },
    });
    return NextResponse.json({ success: true, data: setting });
  } catch (error) {
    console.error("GET settings error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memuat pengaturan" },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const { appName, tagline, supportEmail } = await request.json();
    const setting = await prisma.appSetting.upsert({
      where: { id: "default" },
      update: {
        ...(appName ? { appName } : {}),
        ...(tagline !== undefined ? { tagline } : {}),
        ...(supportEmail !== undefined ? { supportEmail } : {}),
      },
      create: {
        id: "default",
        appName: appName || "AdminPanel",
        tagline: tagline || "Panel Administrasi Bisnis",
        supportEmail: supportEmail || "support@dashboard.dev",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Pengaturan berhasil disimpan",
      data: setting,
    });
  } catch (error) {
    console.error("PATCH settings error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan pengaturan" },
      { status: 500 }
    );
  }
}
