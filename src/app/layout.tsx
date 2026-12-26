import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Header from "@/components/site/Header";
import { Footer } from "@/components/site/parts";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const TITLE = "Vaibhav Jain, application security";
const DESCRIPTION =
  "Vaibhav Jain is a cybersecurity undergraduate who tests web applications for access-control flaws and builds security tools in Python.";

// No metadataBase or canonical URL yet: add them once the final domain is set.
export const metadata: Metadata = {
  title: { default: TITLE, template: "%s | Vaibhav Jain" },
  description: DESCRIPTION,
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#111315" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={archivo.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
