import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MD Rohul Amin | Web Developer",
  description:
    "Passionate Web Developer skilled in building responsive and scalable web applications using modern frontend and backend technologies. Based in Dhaka, Bangladesh.",
  keywords: [
    "Web Developer",
    "React.js",
    "Next.js",
    "Full Stack",
    "Bangladesh",
    "MD Rohul Amin",
  ],
  authors: [{ name: "MD Rohul Amin" }],
  openGraph: {
    title: "MD Rohul Amin | Web Developer",
    description:
      "Frontend & Full Stack Web Developer based in Dhaka, Bangladesh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
