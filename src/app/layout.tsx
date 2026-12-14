import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight, Playfair_Display } from "next/font/google";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { Spotlight } from "@/components/Spotlight";
import { site } from "@/content/site";
import "./globals.css";

const body = Inter_Tight({ variable: "--font-body", subsets: ["latin"] });
// Extra faces used inside the sample designs (flyers, cards, thumbnails)
const alt = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const luxe = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });
const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: `${site.name} — Social Media, Design & Video`,
  description:
    "Amna Naveed, IT Manager at DEPLLC, offers social media marketing (organic and paid), digital marketing, graphic design and video editing.",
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
        <ScrollProgress />
        <Spotlight />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
