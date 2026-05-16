import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import WaterBackgroundWrapper from "@/components/WaterBackgroundWrapper";

const inter = Inter({
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "LMS",
  description: "Learning Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} ${dmMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <WaterBackgroundWrapper />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
