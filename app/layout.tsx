import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tariqali2002.github.io"),
  title: "MedCompliance.in — UPFSDA Digital Compliance & QR Standee",
  description:
    "Drug inspection ke time Form 20, Form 21, Pharmacist registration aur live stock status sirf 2 second mein QR scan se dikhayein.",
  openGraph: {
    title: "MedCompliance.in — UPFSDA Digital Compliance & QR Standee",
    description:
      "Form 20/21, Pharmacist registration details aur live medicine availability ek QR scan par — bina purani files palte.",
    url: "https://tariqali2002.github.io/upfsda-compliance/",
    siteName: "MedCompliance.in",
    images: [
      {
        url: "https://github.io",
        width: 1200,
        height: 630,
        alt: "MedCompliance.in UPFSDA Digital Compliance Portal",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MedCompliance.in — UPFSDA Digital Compliance & QR Standee",
    description:
      "Form 20, Form 21 aur live stock status sirf 2 second mein QR scan se dikhayein.",
    images: ["https://github.io"],
  },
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
