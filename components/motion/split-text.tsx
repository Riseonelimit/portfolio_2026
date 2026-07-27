"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export function SplitText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const words = children.split(" ");

  return (
    <span className={cn("split-text", className)} aria-label={children}>
      {words.map((word, index) => (
        <span className="split-text__clip" aria-hidden="true" key={`${word}-${index}`}>
          <motion.span
            data-intro-word
            initial={reduceMotion ? undefined : { y: "115%" }}
            animate={reduceMotion ? undefined : { y: 0 }}
            transition={{
              duration: 0.95,
              delay: 0.12 + index * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}
