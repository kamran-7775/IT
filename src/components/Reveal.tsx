import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Fades content in as it scrolls into view using CSS scroll-driven animations.
 * Content is always present and visible in the HTML; browsers without support
 * (or with reduced motion) simply show it without the animation.
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className = "", id }: Props) {
  return (
    <Tag id={id} className={`reveal ${className}`} style={delay ? ({ "--delay": `${delay / 1000}` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
