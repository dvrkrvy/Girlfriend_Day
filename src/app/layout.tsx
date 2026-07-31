import type { Metadata, Viewport } from "next";
import { Outfit, Caveat } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Happy Girlfriend Day, ${siteConfig.girlfriendName}! ❤️`,
  description: `A special interactive Girlfriend Day surprise created just for ${siteConfig.girlfriendName}.`,
  authors: [{ name: siteConfig.boyfriendName }],
  openGraph: {
    title: `Happy Girlfriend Day, ${siteConfig.girlfriendName}! ❤️`,
    description: `A personalized interactive surprise experience built with love.`,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#09070f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${caveat.variable} dark`}>
      <body className="bg-[#09070f] text-[#fffdfa] font-sans antialiased selection:bg-pink-500 selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
