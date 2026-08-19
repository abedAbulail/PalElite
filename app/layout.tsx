import type { Metadata, Viewport } from "next";
import { Cairo, Playfair_Display } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = site.siteUrl || "https://palelite.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PalElite SuaveTie | الموزع الرسمي في فلسطين",
    template: "%s | PalElite",
  },
  description:
    "الموزع الرسمي في فلسطين لربطات عنق Suave — تسوق الربطات، الأحزمة، وتواصل معنا مباشرة.",
  applicationName: "PalElite SuaveTie",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "PalElite SuaveTie",
    title: "PalElite SuaveTie | الموزع الرسمي في فلسطين",
    description:
      "الموزع الرسمي في فلسطين لربطات عنق Suave — تسوق الربطات، الأحزمة، وتواصل معنا مباشرة.",
    locale: "ar_AR",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "PalElite SuaveTie",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "PalElite SuaveTie",
    description: "الموزع الرسمي في فلسطين لربطات عنق Suave",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070707",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className={`${cairo.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
