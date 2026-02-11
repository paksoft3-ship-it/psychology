import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Orkide Psikoloji - Ruh Sağlığınız İçin Güvenli Alan",
  description: "Bilimsel yaklaşımlar ve etik değerler ışığında, kendinizi keşfetme yolculuğunuzda yanınızdayız.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-text-main font-display antialiased overflow-x-hidden"
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
