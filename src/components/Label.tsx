import { Reveal } from "./Reveal";

/** Section marker: "(02)  Selected work ———— note" */
export function Label({ n, children, note }: { n: string; children: React.ReactNode; note?: string }) {
  return (
    <Reveal className="flex items-baseline gap-4 border-t border-line pt-4 text-[13px]">
      <span className="tabular-nums text-violet">({n})</span>
      <span className="font-medium tracking-wide uppercase">{children}</span>
      {note && <span className="ml-auto hidden text-muted sm:block">{note}</span>}
    </Reveal>
  );
}
