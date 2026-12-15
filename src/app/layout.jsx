import { Plus_Jakarta_Sans } from "next/font/google";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { COMPANY_INFO } from "@/data/company";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: `${COMPANY_INFO.name} | Software Development Company in Ahmedabad`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description:
    "GoalScripture Technologies is a software development company in Ahmedabad building web applications, mobile apps, cloud infrastructure and AI integrations for businesses in India and abroad.",
  icons: {
    icon: "/images/logos/tab-logo.png",
    apple: "/images/logos/tab-logo.png",
  },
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
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
