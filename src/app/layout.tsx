import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hanif Estates — Real Estate",
    template: "%s | Hanif Estates",
  },

  description:
    "Hanif Estates helps buyers, sellers and investors discover verified property opportunities across Pakistan.",

  keywords: [
    "Hanif Estates",
    "real estate Pakistan",
    "property Pakistan",
    "houses for sale",
    "apartments for sale",
    "plots for sale",
    "commercial property",
    "Islamabad real estate",
  ],

  authors: [
    {
      name: "Hanif Estates",
    },
  ],

  creator: "Hanif Estates",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Hanif Estates — Property • Trust • Legacy",
    description:
      "Discover verified property opportunities across Pakistan with Hanif Estates.",
    type: "website",
    locale: "en_PK",
    siteName: "Hanif Estates",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hanif Estates",
    description:
      "Verified property opportunities across Pakistan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={`
          ${displayFont.variable}
          ${bodyFont.variable}
          font-body
          min-h-screen
          bg-[#070914]
          text-white
          antialiased
          selection:bg-[#D9B43A]/30
          selection:text-white
        `}
      >
        {children}
      </body>
    </html>
  );
}