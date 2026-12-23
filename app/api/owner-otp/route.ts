// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// const STORE_NAME = "Shri Balaji Medical Store";
// const CIRCULAR_REF = "FSDA/OC/2026-27/3208";

// const sendAttempts = new Map<string, { count: number; resetAt: number; lastSentAt: number }>();
// const WINDOW_MS = 15 * 60 * 1000;
// const COOLDOWN_MS = 60 * 1000;
// const MAX_SENDS_PER_WINDOW = 5;

// function getClientIp(req: Request): string {
// const forwarded = req.headers.get("x-forwarded-for");
// if (forwarded) return forwarded.split(",")[0].trim();
// return req.headers.get("x-real-ip") || "unknown";
// }

// function buildPremiumOtpEmailHtml(otp: string, email: string, requestedAt: string) {
// const otpBoxes = otp
// .split("")
// .map(
//   (d) =>
//     `<td style="padding:0 4px;"><div style="width:40px;height:48px;line-height:48px;text-align:center;font-family:'Courier New',Courier,monospace;font-size:24px;font-weight:800;color:#4c0519;background-color:#fdf2f4;border:1.5px solid #9f1239;border-radius:10px;">${d}</div></td>`
// )
// .join("");

// return `<!DOCTYPE html>
// <html lang="en">
// <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Store Owner Verification Code</title></head>
// <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#e2e8f0;">
// <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0f172a;padding:32px 12px;">
// <tr><td align="center">
//   <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:500px;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #334155;">
//     <tr><td style="height:4px;background:linear-gradient(90deg,#881337 0%,#d4af37 50%,#881337 100%);"></td></tr>
//     <tr><td style="background:linear-gradient(145deg,#1f0a13 0%,#4c0519 60%,#0f172a 100%);padding:28px 30px;text-align:center;">
//       <span style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:rgba(212,175,55,0.14);border:1px solid rgba(212,175,55,0.45);color:#f3d27a;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">UPFSDA Verified Access</span>
//       <h1 style="margin:14px 0 4px;font-size:22px;line-height:1.25;color:#ffffff;font-weight:800;">${STORE_NAME}</h1>
//       <p style="margin:0;font-size:12px;color:#cbd5e1;">Circular Reference: <strong style="color:#f3d27a;">${CIRCULAR_REF}</strong></p>
//     </td></tr>
//     <tr><td style="padding:30px 28px 24px;color:#0f172a;">
//       <h2 style="margin:0 0 8px;font-size:18px;font-weight:800;color:#111827;">Admin Panel Login Code</h2>
//       <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#475569;">Aapke registered owner email (<strong>${email}</strong>) ke liye one-time verification code generate kiya gaya hai:</p>
//       <table role="presentation" align="center" cellspacing="0" cellpadding="0" style="margin:0 auto 22px;"><tr>${otpBoxes}</tr></table>
//       <p style="margin:0 0 18px;text-align:center;font-size:12px;color:#64748b;">Valid for <strong style="color:#111827;">5 minutes</strong> | Requested at ${requestedAt}</p>
//       <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #d4af37;border-radius:8px;">
//         <tr><td style="padding:12px 14px;font-size:12px;line-height:1.55;color:#334155;"><strong style="color:#881337;">Security Notice:</strong> Yeh code kisi ke saath share na karein.</td></tr>
//       </table>
//     </td></tr>
//     <tr><td style="background-color:#f1f5f9;border-top:1px solid #e2e8f0;padding:16px 28px;text-align:center;">
//       <p style="margin:0;font-size:11px;color:#64748b;">Automated security mail | ${STORE_NAME} Compliance Portal</p>
//     </td></tr>
//   </table>
// </td></tr>
// </table>
// </body>
// </html>`;
// }

// export async function POST(req: Request) {
// try {
// const { email } = await req.json();
// const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

// if (!normalizedEmail || normalizedEmail !== process.env.OWNER_EMAIL?.toLowerCase()) {
//   return NextResponse.json({ error: "Yeh email store owner ke roop mein registered nahi hai." }, { status: 403 });
// }

// const now = Date.now();
// const key = `${getClientIp(req)}:${normalizedEmail}`;
// const record = sendAttempts.get(key);

// if (record && now < record.resetAt) {
//   const waitCooldown = Math.ceil((COOLDOWN_MS - (now - record.lastSentAt)) / 1000);
//   if (waitCooldown > 0) {
//     return NextResponse.json({ error: `Kripya ${waitCooldown} second baad dubara OTP mangwayein.` }, { status: 429 });
//   }
//   if (record.count >= MAX_SENDS_PER_WINDOW) {
//     const waitMins = Math.ceil((record.resetAt - now) / 60000);
//     return NextResponse.json({ error: `Bahut zyada OTP requests. Kripya ${waitMins} min baad try karein.` }, { status: 429 });
//   }
//   record.count += 1;
//   record.lastSentAt = now;
//   sendAttempts.set(key, record);
// } else {
//   sendAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS, lastSentAt: now });
// }

// const otp = Math.floor(100000 + Math.random() * 900000).toString();
// const requestedAt = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT || 587),
//   secure: false,
//   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
// });

// await transporter.sendMail({
//   from: `"${STORE_NAME} Admin" <${process.env.SMTP_USER}>`,
//   to: normalizedEmail,
//   subject: `${otp} - UPFSDA Admin Verification Code`,
//   text: `Aapka 6-digit login OTP hai: ${otp}. Yeh 5 minutes ke liye valid hai.`,
//   html: buildPremiumOtpEmailHtml(otp, normalizedEmail, requestedAt),
// });

// const res = NextResponse.json({ ok: true, message: "OTP email par bhej diya gaya hai." });
// res.cookies.set("upfsda_otp", otp, { httpOnly: true, sameSite: "lax", maxAge: 300, path: "/" });
// return res;
// } catch (err) {
// console.error("SMTP error:", err);
// return NextResponse.json({ error: "Email bhejne mein error aayi." }, { status: 500 });
// }
// }
import { NextResponse } from 'next/server';

export async function POST() {
  // Bypass external email service for demo/deployment
  return NextResponse.json({
    success: true,
    message: 'Demo mode: Use OTP 123456',
  });
}
