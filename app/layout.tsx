import { RootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";
import { Inter, Geist_Mono } from "next/font/google";
import SearchDialog from "@/components/search";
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable}`}>
      <body className="flex flex-col min-h-screen font-sans antialiased">
        <RootProvider
          search={{
            SearchDialog,
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
