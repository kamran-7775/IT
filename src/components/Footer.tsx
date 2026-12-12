import Link from "next/link";
import { servicePages } from "@/content/services";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="px-4 pb-6">
      <div className="glass mx-auto max-w-[1240px] rounded-[32px]">
        <div className="grid gap-12 px-8 pt-14 pb-10 md:grid-cols-12 md:px-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-serif text-5xl leading-none md:text-6xl">{site.name}</Link>
            <p className="mt-4 max-w-sm text-muted">{site.role}. Based in {site.location}.</p>
          </div>
          <nav aria-label="Services" className="flex flex-col gap-2.5 md:col-span-4">
            <span className="mb-2 text-xs tracking-widest text-muted uppercase">Services</span>
            {servicePages.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="link-draw self-start">{s.label}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2.5 md:col-span-3">
            <span className="mb-2 text-xs tracking-widest text-muted uppercase">Elsewhere</span>
            <a href="tel:+923164656966" className="link-draw self-start">{site.phone}</a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="link-draw self-start">WhatsApp</a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-draw self-start">{s.label}</a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line px-8 py-6 text-xs text-muted md:px-12">
          <span>© {site.year} {site.name}</span>
          <span>Sample photos: Pexels &amp; Unsplash · Sample clips: Mixkit</span>
        </div>
      </div>
    </footer>
  );
}
