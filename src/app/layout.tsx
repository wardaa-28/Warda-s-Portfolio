import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wardamujahid.dev"),
  title: "Warda Mujahid | React Native & Full Stack Developer",
  description:
    "Building high-performance mobile & web apps — from Pakistan, for the world. React Native, React, Node.js developer with 2.5 years of experience.",
  openGraph: {
    title: "Warda Mujahid | React Native & Full Stack Developer",
    description:
      "Building high-performance mobile & web apps — from Pakistan, for the world.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Warda Mujahid Portfolio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-dark-base text-white`}>
        {children}
      </body>
    </html>
  );
}
