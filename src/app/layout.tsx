import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PwaProvider } from "@/components/PwaProvider";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "مونجي ديزاد | طلب ماكلة أونلاين",
  description:
    "مونجي ديزاد — اطلب من مطاعمك المفضلة في الجزائر و توصلك حتى باب الدار.",
  applicationName: "مونجي ديزاد",
  manifest: `${BASE}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "مونجي ديزاد",
  },
  icons: {
    icon: [
      { url: `${BASE}/icons/favicon-32.png`, sizes: "32x32", type: "image/png" },
      { url: `${BASE}/icons/favicon-64.png`, sizes: "64x64", type: "image/png" },
      { url: `${BASE}/icons/icon.svg`, type: "image/svg+xml" },
    ],
    apple: [{ url: `${BASE}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#e2571f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <PwaProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </PwaProvider>
      </body>
    </html>
  );
}
