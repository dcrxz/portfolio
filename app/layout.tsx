import type { Metadata } from "next";
import { Outfit, Space_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "Darwin Ernest Cruz | AI Product Orchestration & Learning Technology",
  description:
    "Translating learning science, platform complexity, and AI-orchestrated engineering into governed systems, interactive prototypes, and decision-ready operating models.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${spaceMono.variable} ${bebasNeue.variable}`}
    >
      <body className="min-h-screen bg-brand-background text-brand-text font-sans antialiased selection:bg-brand-primary selection:text-brand-background">
        {children}
      </body>
    </html>
  );
}