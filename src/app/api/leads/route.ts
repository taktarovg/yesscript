import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    let data: Record<string, any> = {};

    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      data = await req.json();
    } else if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        data[key] = value;
      });
    }

    const name = data.name || data.Name || data.fio || data.ФИО || data["Имя"] || "Без имени";
    const phone = data.phone || data.Phone || data.telephone || data.Телефон || "";
    const email = data.email || data.Email || data["Электронная почта"] || "";
    const message = data.comment || data.message || data.text || data.question || JSON.stringify(data);
    const source = data.formname || data.source || req.headers.get("referer") || "Сайт yesscript.ru";

    const lead = await prisma.lead.create({
      data: {
        name: String(name),
        phone: String(phone),
        email: email ? String(email) : null,
        message: String(message),
        source: String(source),
        status: "NEW",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Заявка успешно принята",
      leadId: lead.id,
    });
  } catch (error: any) {
    console.error("Ошибка сохранения лида:", error);
    return NextResponse.json(
      { error: "Не удалось сохранить заявку", details: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: "ok", endpoint: "/api/leads" });
}
