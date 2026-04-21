import type { Metadata } from "next";
import { JetBrains_Mono, Inter, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/effects/custom-cursor";
import Scanlines from "@/components/effects/scanlines";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXUS — We Build The Builders",
  description:
    "NEXUS creates autonomous AI agents that design, train, and deploy other AI systems. Zero code. Infinite scale.",
  openGraph: {
    title: "NEXUS — We Build The Builders",
    description:
      "Autonomous AI agents that design, train, and deploy other AI systems.",
    type: "website",
    url: "https://ai-startup.nuvion-solutions.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXUS — We Build The Builders",
    description: "Autonomous AI agents that design, train, and deploy other AI systems.",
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
      className={`${jetbrainsMono.variable} ${shareTechMono.variable} ${inter.variable}`}
    >
      <body className="scanlines bg-black text-matrix-green font-mono min-h-screen overflow-x-hidden">
        <CustomCursor />
        <Scanlines />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
