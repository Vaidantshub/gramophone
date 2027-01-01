import type { Metadata } from "next";
import { Playfair_Display, Lora, Smokum, Shrikhand, Alfa_Slab_One } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const smokum = Smokum({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-smokum",
  display: "swap",
});

const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-shrikhand",
  display: "swap",
});

const alfaSlab = Alfa_Slab_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alfa-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: "New Gramophone House — Est. 1930 | Chandni Chowk, Delhi",
  description:
    "Concept heritage homepage for New Gramophone House, established 1930 in Anarkali Bazaar, Lahore and located at Shop No. 9, Opposite Moti Cinema, Chandni Chowk, Delhi 110006. Demo concept by ScaleBuzz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lora.variable} ${smokum.variable} ${shrikhand.variable} ${alfaSlab.variable}`}
    >
      <body className="bg-cream text-vinyl antialiased selection:bg-maroon selection:text-cream">
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
