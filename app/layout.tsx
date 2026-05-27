import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurora Dental — Tu sonrisa, nuestra pasión",
  description: "La primera clínica dental que te atiende 24/7. Reserva tu cita en menos de 30 segundos sin llamadas ni esperas.",
  keywords: ["dentista", "clínica dental", "ortodoncia", "implantes", "Madrid"],
  openGraph: {
    title: "Aurora Dental — Tu sonrisa, nuestra pasión",
    description: "Atención dental premium con asistente virtual 24/7",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}