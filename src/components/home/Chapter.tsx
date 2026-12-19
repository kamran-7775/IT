import Link from "next/link";
import type { ServicePage } from "@/content/services";
import { getOverrides } from "@/lib/builtins";
import { chapterPieces } from "@/lib/chapters";
import { getGallery, getUploads } from "@/lib/uploads";
import { ratioValue } from "@/content/gallery";
import { GalleryMedia } from "../gallery/GalleryMedia";
import { Item, Lift, Parallax, SplitWords, Stagger } from "../motion";
import { Reveal } from "../Reveal";

/**
 * One service as a chapter of the scrolling portfolio on the home page:
 * intro + highlights on one side, a gallery of work on the other,
 * and a link to the full service page.
 */
export async function Chapter({ page, index, total }: { page: ServicePage; index: number; total: number }) {
  const flip = index % 2 === 1;
  const href = `/services/${page.slug}`;
  const all = await getGallery(page.slug);
  const picks = chapterPieces(page.slug, await getUploads(), await getOverrides());
  // Put each piece in whichever column is shorter so far, so the two columns end at about the same height
  const columns: { piece: (typeof picks)[number]; i: number }[][] = [[], []];
  const heights = [0, 0];
  picks.forEach((piece, i) => {
    const col = heights[0] <= heights[1] ? 0 : 1;
    columns[col].push({ piece, i });
    heights[col] += 1 / ratioValue[piece.item.ratio];
  });

  return (
    <section id={page.slug} className="mx-auto max-w-[1240px] scroll-mt-28 px-4 py-3 md:px-6 md:py-4">
      <div className="glow glass relative overflow-clip rounded-[28px] p-5 md:rounded-[36px] md:p-8">
        <Parallax speed={70} className={`pointer-events-none absolute -top-10 select-none ${flip ? "left-6" : "right-6"}`}>
          <span className="font-serif text-[260px] leading-none text-white/[0.04]" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Parallax>
        <div className={`grid gap-8 lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {/* Text */}
          <div className="flex flex-col gap-8 p-2 md:p-4 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <div className="flex items-baseline justify-between text-[13px] text-muted">
                <span className="text-violet tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span>{page.eyebrow}</span>
              </div>
              <h2 className="mt-5 font-serif text-5xl leading-[0.95] md:text-7xl">
                <SplitWords text={page.label} />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{page.teaser}</p>
            </Reveal>

            <Reveal delay={80}>
              <Stagger as="ul" className="grid grid-cols-2 gap-2">
                {page.included.slice(0, 4).map((it) => (
                  <Item as="li" key={it.title} className="shine flex items-center gap-2 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
                    <span className="size-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8fb0ff] to-[#e2a8ff]" aria-hidden="true" />
                    {it.title}
                  </Item>
                ))}
              </Stagger>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {page.stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="px-1">
                    <div className="text-gradient font-serif text-4xl leading-none">{s.value}</div>
                    <div className="mt-1 text-xs text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link href={href} className="btn-primary mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium text-white sm:inline-flex sm:w-auto">
                <span className="sm:hidden">Explore this service →</span>
                <span className="hidden sm:inline">Explore {page.label} →</span>
              </Link>
            </Reveal>
          </div>

          {/* Client work for this service */}
          <div className="lg:col-span-7">
            {/* Two hand-balanced columns (CSS columns mis-measure animated items on phones) */}
            <div className="grid grid-cols-2 items-start gap-2.5 sm:gap-3">
              {columns.map((column, col) => (
                <div key={col} className="flex flex-col gap-2.5 sm:gap-3">
                  {column.map(({ piece: { item, ref, service }, i }) => (
                      <Reveal key={ref} delay={i * 120} y={60} scale={0.94}>
                        <Lift>
                          <Link href={`/services/${service}#gallery`} className="group shine relative block overflow-hidden rounded-[16px] sm:rounded-[20px]">
                            <div className="transition duration-[1.2s] ease-out group-hover:scale-[1.03]">
                              <GalleryMedia item={item} sizes="(min-width: 1024px) 340px, 50vw" />
                            </div>
                            <span className="absolute top-3 right-3 z-10 hidden size-10 translate-y-2 items-center justify-center rounded-full bg-white text-lg text-[#14123a] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex" aria-hidden="true">
                              ↗
                            </span>
                            <span className="glass-dark absolute inset-x-3 bottom-3 hidden rounded-2xl px-3 py-2 text-xs sm:block">
                              {item.title}
                              {item.brand && <span className="text-white/60"> · {item.brand}</span>}
                            </span>
                          </Link>
                        </Lift>
                      </Reveal>
                    ))}
                </div>
              ))}
            </div>
            <Link href={`${href}#gallery`} className="link-draw mt-3 inline-block text-sm text-muted">
              View all {all.length} pieces in the {page.label} gallery →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
