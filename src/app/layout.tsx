import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Agentic Futurism",
  description:
    "Descubre experiencias web envolventes con interactividad inmersiva impulsada por IA y diseño futurista.",
  metadataBase: new URL("https://agentic-aafe71f1.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-slate-950">{children}</body>
    </html>
  );
}
