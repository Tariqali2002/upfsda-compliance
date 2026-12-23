// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

// const verifyAttempts = new Map<string, { count: number; resetAt: number }>();
// const WINDOW_MS = 15 * 60 * 1000;
// const MAX_VERIFY_ATTEMPTS = 5;

// function getClientIp(req: Request): string {
// const forwarded = req.headers.get("x-forwarded-for");
// if (forwarded) return forwarded.split(",")[0].trim();
// return req.headers.get("x-real-ip") || "unknown";
// }

// export async function POST(req: Request) {
// const now = Date.now();
// const key = getClientIp(req);
// const record = verifyAttempts.get(key);

// if (record && now < record.resetAt && record.count >= MAX_VERIFY_ATTEMPTS) {
// const waitMins = Math.ceil((record.resetAt - now) / 60000);
// return NextResponse.json({ error: `Bahut galat attempts. Kripya ${waitMins} min baad try karein.` }, { status: 429 });
// }

// const { otp } = await req.json();
// const cookieStore = await cookies();
// const savedOtp = cookieStore.get("upfsda_otp")?.value;

// if (!savedOtp || otp !== savedOtp) {
// if (record && now < record.resetAt) {
//   record.count += 1;
//   verifyAttempts.set(key, record);
// } else {
//   verifyAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
// }
// return NextResponse.json({ error: "Galat ya expired OTP." }, { status: 400 });
// }

// verifyAttempts.delete(key);
// const res = NextResponse.json({ ok: true });
// res.cookies.delete("upfsda_otp");
// return res;
// }
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { otp } = await req.json();

  if (otp === '123456') {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json(
    { success: false, error: 'Invalid OTP' },
    { status: 400 }
  );
}
