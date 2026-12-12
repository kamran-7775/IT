import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { About } from "@/components/home/About";
import { Chapter } from "@/components/home/Chapter";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { SplitWords } from "@/components/motion";
import { WorkGallery } from "@/components/gallery/WorkGallery";
import { servicePages } from "@/content/services";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* The whole portfolio, one service after another */}
        <div id="portfolio" className="scroll-mt-24 pt-24">
          <Reveal className="mx-auto max-w-[1240px] px-4 text-center md:px-6">
            <span className="eyebrow">The portfolio</span>
            <h2 className="mt-4 font-serif text-5xl leading-none md:text-7xl">
              <SplitWords text="Four crafts, one partner." accent="one partner." />
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">
              Flyers, business cards, posts, reels, ads, blogs, emails and more — filter by service and tap any piece to see it full size.
            </p>
          </Reveal>
          <div className="mx-auto mt-12 max-w-[1240px] px-4 md:px-6">
            <WorkGallery />
          </div>
          <Reveal className="mx-auto mt-28 max-w-[1240px] px-4 text-center md:px-6">
            <span className="eyebrow">Services</span>
            <h2 className="mt-4 font-serif text-5xl leading-none md:text-6xl">
              <SplitWords text="What I can do for you." accent="do for you." />
            </h2>
          </Reveal>
          {servicePages.map((p, i) => (
            <Chapter key={p.slug} page={p} index={i} total={servicePages.length} />
          ))}
        </div>

        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
