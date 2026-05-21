import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "LaunchFast - Ship Your SaaS 10x Faster",
    template: "%s | LaunchFast",
  },
  description:
    "A production-ready Next.js SaaS starter kit with authentication, payments, admin dashboard, and beautiful landing pages. Launch your product in days, not months.",
  keywords: ["SaaS", "Next.js", "starter kit", "boilerplate", "React", "TypeScript"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "LaunchFast",
    title: "LaunchFast - Ship Your SaaS 10x Faster",
    description: "Production-ready Next.js SaaS starter kit. Auth, payments, admin, landing pages included.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchFast - Ship Your SaaS 10x Faster",
    description: "Production-ready Next.js SaaS starter kit. Auth, payments, admin, landing pages included.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased text-gray-900 bg-white`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
