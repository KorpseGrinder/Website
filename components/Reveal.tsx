"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** stagger index for grid children */
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "span";
  y?: number;
  id?: string;
};

/**
 * Single source of truth for scroll-reveal motion across the site.
 * Fades + rises into view once, and fully disables when the user
 * prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  y = 24,
  id,
}: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} id={id}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
