import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { COMPANY_INFO } from "@/data/company";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: `${COMPANY_INFO.name} — ${COMPANY_INFO.tagline}`,
    template: `%s · ${COMPANY_INFO.name}`,
  },
  description:
    "Independent IT & software engineering studio building React, Next.js, cloud infrastructure, and applied AI products.",
};

// Next.js already emits `width=device-width, initial-scale=1`; this only adds
// the browser-chrome colour on mobile.
export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${fraunces.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="paper-grain flex min-h-full flex-col"
      >
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
