import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { SITE_CONFIG } from "@/constants/data";
import "@/app/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.metaDescription,
  openGraph: {
    images: [SITE_CONFIG.openGraphImage],
  },
  themeColor: SITE_CONFIG.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${playfair.variable} ${lato.variable}`}>
      <body className="bg-emerald-950 text-amber-50 antialiased">
        {children}
      </body>
    </html>
  );
}
