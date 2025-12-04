import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Superconverter - Gratis Online Bestandsconversie",
  description:
    "Converteer PDF, afbeeldingen, video en audio bestanden gratis in je browser. Geen upload, 100% privacy. HEIC naar JPG, PDF samenvoegen, video comprimeren en meer.",
  keywords: [
    "bestandsconversie",
    "pdf converter",
    "heic naar jpg",
    "video comprimeren",
    "gratis converter",
    "online converter",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.className} antialiased bg-white dark:bg-gray-950`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
