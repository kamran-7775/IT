"use client";

/**
 * Small animation building blocks (Motion, formerly Framer Motion).
 * Everything animates transform / opacity only, runs once when it scrolls into view,
 * and respects "reduce motion" through <MotionProvider reducedMotion="user">.
 */

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { Children, useEffect, useRef, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ───────── Reveal: fade + rise (+ a touch of blur) as it enters the screen ───────── */

const tags = { div: motion.div, li: motion.li, section: motion.section, span: motion.span, p: motion.p } as const;

type RevealProps = {
  children: ReactNode;
  as?: keyof typeof tags;
  delay?: number; // ms
  className?: string;
  id?: string;
  y?: number;
  x?: number;
  scale?: number;
  style?: React.CSSProperties;
};

export function Reveal({ children, as = "div", delay = 0, className, id, y = 36, x = 0, scale = 1, style }: RevealProps) {
  const M = tags[as];
  return (
    <M
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, y, x, scale, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease, delay: delay / 1000 }}
    >
      {children}
    </M>
  );
}

/* ───────── Stagger: children pop in one after another ───────── */

export function Stagger({
  children,
  className,
  gap = 0.08,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
}) {
  const M = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </M>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 24 } },
} as const;

export function Item({ children, className, as = "div", ...rest }: { children: ReactNode; className?: string; as?: "div" | "li" | "span" } & HTMLMotionProps<"div">) {
  const M = as === "li" ? motion.li : as === "span" ? motion.span : motion.div;
  return (
    <M className={className} variants={itemVariants} {...(rest as object)}>
      {children}
    </M>
  );
}

/* ───────── SplitWords: a heading whose words slide up out of a mask ───────── */

export function SplitWords({ text, className, delay = 0, accent, once = true }: { text: string; className?: string; delay?: number; accent?: string; once?: boolean }) {
  // `accent` = the words (exact substring at the end or middle) shown in the gradient italic
  const parts: { w: string; em: boolean }[] = [];
  const pushWords = (s: string, em: boolean) => s.split(/\s+/).filter(Boolean).forEach((w) => parts.push({ w, em }));
  if (accent && text.includes(accent)) {
    const [before, after] = text.split(accent);
    pushWords(before, false);
    pushWords(accent, true);
    pushWords(after, false);
  } else pushWords(text, false);

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay / 1000 } } }}
      aria-label={text}
    >
      {parts.map((p, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className={`inline-block ${p.em ? "text-gradient pr-[0.08em] italic" : ""}`}
            variants={{
              hidden: { y: "110%", rotate: 4, opacity: 0 },
              show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.9, ease } },
            }}
          >
            {p.w}
          </motion.span>
          {i < parts.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}

/* ───────── CountUp: "6+" counts 0 → 6 when seen; non-numbers stay as they are ───────── */

export function CountUp({ value, className, duration = 1.6 }: { value: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const m = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || !inView || reduce || !ref.current) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const el = ref.current;
    const controls = animate(0, target, {
      duration,
      ease,
      onUpdate: (v) => {
        el.textContent = `${pre}${v.toFixed(decimals)}${post}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, duration, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/* ───────── Magnetic: the element leans toward the cursor ───────── */

export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });
  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );
}

/* ───────── Tilt: 3D tilt toward the cursor, with depth ───────── */

export function Tilt({ children, className, max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 150, damping: 18 });
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100, transformStyle: "preserve-3d" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── Parallax: drifts up/down as the page scrolls past ───────── */

export function Parallax({ children, className, speed = 80 }: { children: ReactNode; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/* ───────── ScrollProgress: springy bar at the very top ───────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ───────── PopIn: springs in from small (badges, chips) ───────── */

export function PopIn({ children, className, delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.span
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay: delay / 1000 }}
    >
      {children}
    </motion.span>
  );
}

/* ───────── Lift: springy hover lift for cards ───────── */

export function Lift({ children, className, y = -8 }: { children: ReactNode; className?: string; y?: number }) {
  return (
    <motion.div className={className} whileHover={{ y, scale: 1.015 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      {Children.only(children)}
    </motion.div>
  );
}
