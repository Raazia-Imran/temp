import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google"; // Fonts import
import "./globals.css";
import Cursor from "./components/sections/Cursor"; // Cursor import

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "RSI Studio | The Next Legacy",
  description: "Futuristic Web Development Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-rsi-black text-white antialiased overflow-x-hidden`}>
        
        {/* Custom Cursor Added Here */}
        <Cursor />
        
        {children}
      </body>
    </html>
  );
}