import type { Metadata, Viewport } from "next";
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

const SITE_URL = "https://lucasbecker.github.io";
const TITLE = "Lucas Becker Felisberto | Desenvolvedor Full Stack";
const DESCRIPTION =
  "Portfólio de Lucas Becker Felisberto, desenvolvedor de software Full Stack especialista em Front-End.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Lucas Becker Felisberto" },
  description: DESCRIPTION,
  applicationName: "Lucas Becker Felisberto",
  authors: [{ name: "Lucas Becker Felisberto", url: SITE_URL }],
  keywords: [
    "Lucas Becker",
    "desenvolvedor full stack",
    "front-end",
    "React",
    "Next.js",
    "TypeScript",
    "portfólio",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Lucas Becker Felisberto",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#191919",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lucas Becker Felisberto",
  alternateName: "Lucas Becker",
  jobTitle: "Desenvolvedor Full Stack",
  url: SITE_URL,
  sameAs: ["https://github.com/lucasbecker"],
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
      <body className="h-full">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="baf624cf-39b3-42e9-83e6-5cb2717f3782"
        />
      </body>
    </html>
  );
}
