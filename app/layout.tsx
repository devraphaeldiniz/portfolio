import type { Metadata } from "next";
import localFont from "next/font/local";
import { Observador } from "@/components/movimento/observador";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devraphaeldiniz.com.br"),
  title: {
    default: "Desenvolvedor de sistemas e sites em BH | Raphael Diniz",
    template: "%s | Raphael Diniz",
  },
  description:
    "Sistemas sob medida, automação e sites para empresas de Belo Horizonte e região, e a distância para todo o Brasil. Você fala direto com o desenvolvedor.",
  authors: [{ name: "Raphael Diniz", url: "https://github.com/devraphaeldiniz" }],
  creator: "Raphael Diniz",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.devraphaeldiniz.com.br",
    siteName: "Raphael Diniz",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="antialiased"><Observador />{children}</body>
    </html>
  );
}
