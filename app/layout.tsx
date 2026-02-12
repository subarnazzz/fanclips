import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { brandConfig } from "./config/brand";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: brandConfig.name,
  description: brandConfig.hero.subtitle,
  icons: {
    icon: '/logo.jpg.jpg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
