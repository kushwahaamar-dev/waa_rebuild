import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { GridBackground } from "@/components/GridBackground";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WAA - Web3 Acceleration Association",
  description: "Educate. Innovate. Connect. The student-led nonprofit accelerating Web3 adoption at Texas Tech.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "WAA — Web3 Acceleration Association",
    description: "Texas Tech's student-led Web3 organization. Learn blockchain, build projects, connect with innovators.",
    url: "https://waatech.xyz",
    siteName: "WAA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "WAA — Web3 Acceleration Association",
    description: "Texas Tech's student-led Web3 organization.",
    creator: "@ttu_waa",
  },
};

const KonamiMatrix = dynamic(() => import("@/components/EasterEggs/KonamiMatrix").then(mod => ({ default: mod.KonamiMatrix })));
const ColorIsBlue = dynamic(() => import("@/components/EasterEggs/ColorIsBlue").then(mod => ({ default: mod.ColorIsBlue })));
const BullishForm = dynamic(() => import("@/components/EasterEggs/BullishForm").then(mod => ({ default: mod.BullishForm })));
import { ConsoleSignature } from "@/components/EasterEggs/ConsoleSignature";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Cart } from "@/components/merch/Cart";
import { Web3Provider } from "@/components/Web3Provider";
import { MembershipProvider } from "@/context/MembershipContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable} antialiased bg-light-1 text-dark-1 font-sans selection:bg-dark-1 selection:text-light-1`}
      >
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <ScrollProgress />
        <Web3Provider>
          <MembershipProvider>
            <ConsoleSignature />
            <KonamiMatrix />
            <ColorIsBlue />
            <BullishForm />
            <GridBackground />
            <SmoothScroll>
              <div id="main-content" className="relative z-10">
                {children}
              </div>
            </SmoothScroll>
            <Cart />
            <Analytics />
            <SpeedInsights />
          </MembershipProvider>
        </Web3Provider>
      </body>
    </html>
  );
}

