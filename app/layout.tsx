import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageLoader from "@/components/PageLoader";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LEF-CAR — Concesionaria Multimarca",
  description: "Unidades 0 km y Usados seleccionados. Entrega inmediata.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/logo/lef-car-mark.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/logo/lef-car-mark.png",
  },
  openGraph: {
    title: "LEF-CAR — Concesionaria Multimarca",
    description: "Unidades 0 km y Usados seleccionados. Entrega inmediata.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${archivo.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-ink min-h-screen flex flex-col">
        <PageLoader />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
