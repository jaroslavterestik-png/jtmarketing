import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/inter-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../../public/fonts/inter-latin-ext-wght-normal.woff2",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jtmarketing.cz"),
  title: "JT Marketing — Specialista na růst e-shopů | Jaroslav Tichý",
  description:
    "Pomohu vašemu e-shopu růst. 10+ let zkušeností s PPC, SEO a konverzní optimalizací pro malé a střední e-shopy. Získejte bezplatný audit.",
  keywords: [
    "marketing pro e-shopy",
    "PPC správa",
    "SEO optimalizace",
    "audit e-shopu",
    "Jaroslav Tichý",
    "JT Marketing",
    "růst e-shopu",
    "konverzní optimalizace",
  ],
  authors: [{ name: "Jaroslav Tichý" }],
  creator: "Jaroslav Tichý",
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "https://jtmarketing.cz",
    siteName: "JT Marketing",
    title: "JT Marketing — Specialista na růst e-shopů",
    description:
      "Pomohu vašemu e-shopu růst. 10+ let zkušeností s PPC, SEO a konverzní optimalizací. Bezplatný audit e-shopu.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "JT Marketing — Jaroslav Tichý",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JT Marketing — Specialista na růst e-shopů",
    description:
      "Pomohu vašemu e-shopu růst. Bezplatný audit e-shopu od Jaroslava Tichého.",
    images: ["/images/og-image.png"],
  },
  alternates: {
    canonical: "https://jtmarketing.cz",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
