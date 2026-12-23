import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UPFSDA Compliance Portal",
  description: "Digital pharmacist profile, Form 20/21 display, QR standee, and stock portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#eef4f2] text-slate-900 antialiased"
      >
        {children}
      </body>
    </html>
  );
}