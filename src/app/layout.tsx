import type { Metadata } from "next";
import { Inter, Special_Elite } from "next/font/google";
import "./globals.css";
// Fix 3: Import ReactNode for typing
import { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const specialElite = Special_Elite({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-special-elite" 
});

export const metadata: Metadata = {
  title: "Job Hunter",
  description: "Crack the case of your next career move.",
};

// Fix 4: Explicitly type the props
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${specialElite.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}