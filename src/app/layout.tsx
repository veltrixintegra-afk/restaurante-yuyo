import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Restaurante Yuyo | Cocina Peruana en Villa Alemana",
  description:
    "Descubre los sabores auténticos del Perú en Villa Alemana. Restaurante Yuyo ofrece ceviche, lomo saltado, causa limeña y más. Reserva tu mesa hoy.",
  keywords: [
    "restaurante peruano",
    "Yuyo",
    "Villa Alemana",
    "ceviche",
    "lomo saltado",
    "comida peruana Chile",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌿</text></svg>",
  },
  openGraph: {
    title: "Restaurante Yuyo | Cocina Peruana en Villa Alemana",
    description:
      "Sabores auténticos del Perú en el corazón de Villa Alemana",
    type: "website",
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
        className={`${playfair.variable} ${lato.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}