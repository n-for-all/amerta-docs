import { RootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // Create a CSS variable
  display: "swap",
});

// Configure a mono font (great for your Amerta CLI code blocks)
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.amerta.io"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable}`}>
      <body className="flex flex-col min-h-screen font-sans antialiased">
        <RootProvider
        >
          {children}
        </RootProvider>
      </body>
      <GoogleTagManager gtmId="GTM-PTW8J8N2" />
    </html>
  );
}
