import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emanuel Gastronomía Urbana | Pastelería de Barrio para el Barrio",
  description:
    "Pastelería criolla, panadería de autor y gastronomía urbana en Puente Alto. Tortas artesanales, sándwiches gourmet, pizza napolitana y más. Acercando la alta cocina al barrio.",
  keywords: [
    "Emanuel Gastronomía Urbana",
    "pastelería Puente Alto",
    "tortas artesanales Santiago",
    "panadería de autor",
    "sándwiches gourmet",
    "pizza napolitana",
    "Bajos de Mena",
    "Emanuel Culinaria",
  ],
  authors: [{ name: "Emanuel Gastronomía Urbana" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Emanuel Gastronomía Urbana",
    description:
      "Pastelería de barrio para el barrio. Acercando la alta cocina al barrio.",
    type: "website",
    locale: "es_CL",
    siteName: "Emanuel Gastronomía Urbana",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
