import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lucas Becker - Desenvolvedor Full Stack",
  description:
    "Portfólio de Lucas Becker Felisberto, desenvolvedor de software Full Stack especialista em Front-End.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${newsreader.variable} h-full`}
    >
      <body className="h-full">{children}</body>
      <Script
        defer
        src="https://cloud.umami.is/script.js"
        data-website-id="baf624cf-39b3-42e9-83e6-5cb2717f3782"
      />
    </html>
  );
}
