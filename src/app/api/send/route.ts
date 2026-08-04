import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isValidInstagramUsername, normalizeUsername } from "@/lib/validate";

// Route ini berjalan sebagai Vercel Serverless Function (Node runtime),
// kompatibel dengan Vercel Hobby (gratis). Tidak perlu server terpisah.
export const runtime = "nodejs";

// Batas sederhana anti-spam per instance (best-effort, tanpa database).
const rateMap = new Map<string, number>();
const RATE_LIMIT_MS = 15_000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const rawUsername = typeof body?.username === "string" ? body.username : "";

    if (!isValidInstagramUsername(rawUsername)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Username tidak valid. Pastikan tidak kosong, tanpa spasi, dan sesuai format Instagram.",
        },
        { status: 400 }
      );
    }

    // Rate limit ringan berdasarkan IP
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    const last = rateMap.get(ip) ?? 0;
    const now = Date.now();
    if (now - last < RATE_LIMIT_MS) {
      return NextResponse.json(
        { success: false, message: "Terlalu cepat mengirim, coba lagi sebentar." },
        { status: 429 }
      );
    }
    rateMap.set(ip, now);

    const username = normalizeUsername(rawUsername);

    const GMAIL_USER = process.env.GMAIL_USER;
    const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
    const RECEIVER_EMAIL = process.env.RECEIVER_EMAIL;

    if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !RECEIVER_EMAIL) {
      console.error("Missing email environment variables.");
      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi email server belum lengkap. Hubungi admin.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Insta Drop" <${GMAIL_USER}>`,
      to: RECEIVER_EMAIL,
      subject: "Ada username Instagram baru masuk!",
      text: `Username Instagram: @${username}`,
      html: `<p>Username Instagram baru:</p><p style="font-size:18px;font-weight:600;">@${username}</p>`,
    });

    return NextResponse.json({
      success: true,
      message: "Terima kasih maniez",
    });
  } catch (error) {
    console.error("Gagal mengirim email:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengirim, coba lagi ya." },
      { status: 500 }
    );
  }
}
