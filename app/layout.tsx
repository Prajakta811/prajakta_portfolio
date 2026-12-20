import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://prajakta-portfolio-ten.vercel.app"),
  title: {
    default: "Prajakta Shinde · Full Stack Developer",
    template: "%s · Prajakta Shinde",
  },
  description:
    "I'm Prajakta, a full stack developer in Mumbai building fintech products with React, Next.js, Node.js and PostgreSQL.",
  openGraph: {
    title: "Prajakta Shinde · Full Stack Developer",
    description: "Fintech dashboards, banking admin panels and payment APIs.",
    images: ["/work/trexo-edge/dashboard.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
