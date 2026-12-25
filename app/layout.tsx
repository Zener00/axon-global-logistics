import type { Metadata } from "next";
import "./globals.css";
import { Navbar, Footer, WhatsAppFloat } from "@/components/site";

export const metadata: Metadata = {
  title: "Axon Global Logistics | The Smart Trade Solutions",
  description: "Customs clearance, sea freight, air freight and integrated logistics solutions in Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /><WhatsAppFloat /></body></html>;
}