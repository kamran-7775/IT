import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Label } from "@/components/Label";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { showcases } from "@/components/service/Showcases";
import { ServiceGallery } from "@/components/gallery/WorkGallery";
import { featured, galleries, ratioValue } from "@/content/gallery";
import { GalleryMedia } from "@/components/gallery/GalleryMedia";
import { getServicePage, servicePages } from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return { title: `${page.label} — ${site.name}`, description: page.intro };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const Showcase = showcases[page.showcase];
  const [before, after] = page.title.split(page.highlight);
  const index = servicePages.findIndex((s) => s.slug === page.slug);
  const next = servicePages[(index + 1) % servicePages.length];
  const heroWork = (featured[page.slug] ?? []).map((n) => galleries[page.slug]?.[n]).filter((x) => x !== undefined);

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1240px] px-4 pt-32 md:px-6 md:pt-40">
          <Reveal className="flex flex-wrap justify-between gap-4 border-b border-line pb-4 text-[13px] text-muted">
            <span>
              <Link href="/" className="link-draw">Home</Link> / <Link href="/#portfolio" className="link-draw">Portfolio</Link> / {page.label}
            </span>
            <span className="tabular-nums">Service {String(index + 1).padStart(2, "0")} of {String(servicePages.length).padStart(2, "0")}</span>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-10 text-[15px] text-muted md:mt-14">{page.eyebrow}</p>
            <h1 className="mt-4 max-w-[1150px] font-serif text-[13vw] leading-[0.9] tracking-[-0.02em] md:text-[7.4vw] xl:text-[108px]">
              {before}
              <em className="text-gradient pr-2">{page.highlight}</em>
              {after}
            </h1>
          </Reveal>
          <Reveal delay={120} className="mt-12 grid gap-8 md:grid-cols-12">
            <p className="text-lg leading-relaxed md:col-span-6">{page.intro}</p>
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3 text-[15px] md:col-span-4 md:col-start-9 md:justify-end">
              <a href="#contact" className="btn-primary rounded-full px-6 py-3.5 text-white">Start a project</a>
              <a href="#packages" className="link-draw py-3.5">See packages ↓</a>
            </div>
          </Reveal>
        </section>

        <Reveal className="mx-auto mt-16 max-w-[1240px] px-4 md:px-6">
          {page.slug === "it-management" ? (
            <figure>
              <div className="glass-strong relative aspect-[4/3] overflow-hidden rounded-[36px] md:aspect-[16/7]">
                <Image src={page.heroImage} alt={page.heroAlt} fill sizes="100vw" placeholder="blur" loading="eager" className="object-cover" />
              </div>
            </figure>
          ) : (
            // Collage of this service's client work; each piece keeps its own shape, all the same height
            <a href="#gallery" className="glow glass-strong flex items-start gap-2 rounded-[36px] p-2 md:gap-3 md:p-3">
              {heroWork.map((item, i) => (
                <div key={i} className={`min-w-0 ${i > 0 ? "hidden md:block" : ""}`} style={{ flex: `${ratioValue[item.ratio]} 1 0%` }}>
                  <GalleryMedia item={item} sizes="(min-width: 1024px) 700px, 60vw" />
                </div>
              ))}
            </a>
          )}
        </Reveal>

        {/* Numbers */}
        <section className="mx-auto max-w-[1240px] px-4 md:px-6">
          <div className="grid grid-cols-2 border-b border-line md:grid-cols-4">
            {page.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 60} className={`py-10 pr-6 ${i % 2 ? "pl-6 md:pl-0" : ""}`}>
                <div className="text-gradient font-serif text-5xl leading-none md:text-6xl">{s.value}</div>
                <div className="mt-2 text-sm text-muted">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 pt-24 md:px-6 md:pt-32">
          <Label n="01" note="Sample brands — concept work">{`Gallery — ${galleries[page.slug]?.length ?? 0} pieces`}</Label>
          <Reveal>
            <h2 className="mt-8 mb-10 max-w-3xl font-serif text-5xl leading-[0.95] md:text-6xl">
              The <em className="text-gradient pr-2">work</em>, up close.
            </h2>
          </Reveal>
          <ServiceGallery slug={page.slug} />
        </section>

        {/* What's included */}
        <section className="mx-auto max-w-[1240px] px-4 py-24 md:px-6 md:py-32">
          <Label n="02">What&apos;s included</Label>
          <div className="mt-6 grid md:grid-cols-2 md:gap-x-16">
            {page.included.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 80} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-7">
                <span className="pt-2 text-sm tabular-nums text-muted">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-3xl leading-tight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Showcase */}
        <section className="mx-auto max-w-[1240px] px-4 pb-24 md:px-6 md:pb-32">
          <Label n="03" note="Concept work — photos are placeholders">{page.showcaseTitle}</Label>
          <Reveal>
            <p className="mt-6 mb-14 max-w-2xl text-lg leading-relaxed text-muted">{page.showcaseIntro}</p>
          </Reveal>
          <Showcase />
        </section>

        {/* Process */}
        <section className="mx-auto max-w-[1240px] px-4 md:px-6">
          <div className="glass rounded-[36px] px-6 py-16 md:px-12 md:py-20">
            <Label n="04">How it works</Label>
            <ol className="mt-10 grid gap-10 md:grid-cols-5 md:gap-6">
              {page.process.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 70} className="flex flex-col gap-3">
                  <span className="font-serif text-6xl leading-none text-violet/50">{i + 1}</span>
                  <h3 className="text-lg font-medium">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="mx-auto max-w-[1240px] px-4 py-24 md:px-6 md:py-32">
          <Label n="05" note="Every package can be tailored">Packages</Label>
          <div className="mt-6">
            {page.packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 70} className={`mt-3 grid gap-6 rounded-[28px] p-7 md:grid-cols-12 md:items-baseline md:p-9 ${p.featured ? "glass-strong" : "glass"}`}>
                <div className="md:col-span-3">
                  <h3 className="font-serif text-4xl">{p.name}</h3>
                  {p.featured && <span className="mt-2 inline-block text-xs tracking-widest text-accent uppercase">Most chosen</span>}
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] md:col-span-5">
                  {p.features.map((f) => (
                    <li key={f} className="before:mr-2 before:text-muted before:content-['—']">{f}</li>
                  ))}
                </ul>
                <div className="md:col-span-2">
                  <div className="font-serif text-3xl">{p.price}</div>
                  <div className="text-sm text-muted">{p.note}</div>
                </div>
                <a href="#contact" className="link-draw self-start text-[15px] md:col-span-2 md:justify-self-end">
                  Enquire →
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto grid max-w-[1240px] gap-10 px-4 pb-12 md:grid-cols-12 md:px-6">
          <div className="md:col-span-4">
            <Label n="06">Questions</Label>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {page.faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 font-serif text-2xl md:text-3xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 text-xl transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Contact />

        {/* Next service */}
        <Link href={`/services/${next.slug}`} className="group block border-t border-white/25">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-6 px-4 py-16 md:px-6 md:py-24">
            <div>
              <span className="text-[13px] text-muted">Next service</span>
              <div className="mt-3 font-serif text-6xl leading-none transition duration-500 group-hover:italic md:text-[120px]">{next.label}</div>
            </div>
            <span className="text-5xl transition duration-500 group-hover:translate-x-3 group-hover:text-accent md:text-7xl" aria-hidden="true">→</span>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
