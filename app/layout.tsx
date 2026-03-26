import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trafficker Digital Semi-Senior | Aplica Ahora",
  description:
    "Buscamos un Trafficker Digital Semi-Senior con experiencia en Meta Ads, Google Ads e IA. Modalidad híbrida, USD 750-1,000 mensuales.",
  openGraph: {
    title: "Trafficker Digital Semi-Senior | Aplica Ahora",
    description:
      "Buscamos un Trafficker Digital Semi-Senior con experiencia en Meta Ads, Google Ads e IA. Modalidad híbrida, USD 750-1,000 mensuales.",
    type: "website",
    locale: "es_LA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trafficker Digital Semi-Senior | Aplica Ahora",
    description:
      "Buscamos un Trafficker Digital Semi-Senior con experiencia en Meta Ads, Google Ads e IA.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
