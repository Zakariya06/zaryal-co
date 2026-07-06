import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/shared/AppShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zaryal_Co | Premium Luxury Accessories",
  description: "Experience the ultimate collection of luxury bags, sunglasses, watches, wallets, belts, and jewelry. Meticulously crafted editorial pieces that elevate your everyday style.",
  keywords: "luxury accessories, premium watches, designer bags, high fashion, Zaryal Co, luxury lifestyle",
  authors: [{ name: "Zaryal_Co" }],
  openGraph: {
    title: "Zaryal_Co | Premium Luxury Accessories",
    description: "Discover curated editorial accessories including Premium Bags, Sunglasses, Watches, and Jewelry.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[var(--gold)] selection:text-black bg-white dark:bg-black text-primary">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
