import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const body = Inter_Tight({ variable: "--font-body", subsets: ["latin"] });
// Extra faces used inside the sample designs (flyers, cards, thumbnails)
const alt = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const luxe = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });
const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: `${site.name} — Social Media, Design, Video & IT`,
  description:
    "Organic and paid social media marketing, digital marketing, graphic design, video editing and IT management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${alt.variable} ${luxe.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {children}
      </body>
    </html>
  );
}
