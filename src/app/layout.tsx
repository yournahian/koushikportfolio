import type { Metadata } from "next";
import {
  Inter,
  Big_Shoulders,
  Spline_Sans_Mono,
  Newsreader,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Koushik Nir (@AhmedNir) — Web3 Moderator, Community Manager & Ambassador",
  description:
    "Portfolio of Koushik Nir (@AhmedNir) — 3–4 years experience moderating, managing, and growing Web3 communities.",
  icons: {
    icon: "/avatar.jpg",
    shortcut: "/avatar.jpg",
    apple: "/avatar.jpg",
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
      className={`${inter.variable} ${bigShoulders.variable} ${splineMono.variable} ${newsreader.variable}`}
    >
      <body className="font-sans antialiased bg-[#f4f2ee] text-[#0e0e0e]">
        {children}
      </body>
    </html>
  );
}
