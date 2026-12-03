import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "สวัสดี! ข้อมูลนี้ถูกส่งมาจาก Node.js Backend ผ่าน Next.js API Route",
    nodeVersion: process.version,
    platform: process.platform,
    serverTime: new Date().toLocaleString("th-TH"),
  });
}
