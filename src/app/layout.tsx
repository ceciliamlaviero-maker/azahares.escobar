import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azahares de Escobar | Donde la Naturaleza Celebra con vos",
  description: "Salón de eventos en Belén de Escobar. El lugar ideal para tus casamientos, fiestas de 15 y eventos corporativos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
