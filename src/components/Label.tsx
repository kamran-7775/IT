"use client";

import { motion } from "motion/react";
import { ease } from "./motion";

/** Section marker: "(02)  Selected work ———— note" — the top rule draws itself in. */
export function Label({ n, children, note }: { n: string; children: React.ReactNode; note?: string }) {
  return (
    <motion.div
      className="relative flex items-baseline gap-4 pt-4 text-[13px]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <motion.span
        className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#8fb0ff] via-white/25 to-white/5"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease } } }}
        aria-hidden="true"
      />
      {[
        <span key="n" className="tabular-nums text-violet">({n})</span>,
        <span key="t" className="font-medium tracking-wide uppercase">{children}</span>,
        note ? <span key="note" className="ml-auto hidden text-muted sm:block">{note}</span> : null,
      ].map(
        (el, i) =>
          el && (
            <motion.span
              key={i}
              className={i === 2 ? "ml-auto" : undefined}
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.1, duration: 0.6, ease } } }}
            >
              {el}
            </motion.span>
          ),
      )}
    </motion.div>
  );
}
