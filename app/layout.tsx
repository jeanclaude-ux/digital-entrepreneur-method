import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Digital Entrepreneur Method — Honest Reviews for Digital Entrepreneurs",
    template: "%s | Digital Entrepreneur Method",
  },
  description: "Honest, in-depth reviews of digital marketing tools, AI software, and online business courses. Cut through the hype. Find what actually works.",
  keywords: ["digital entrepreneur", "affiliate marketing", "AI tools review", "JVZoo review", "WarriorPlus review", "online business tools"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://digitalentrepreneurmethod.com",
    siteName: "Digital Entrepreneur Method",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
