"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const transitionCopy = {
  dawn: {
    from: "Away from the desk",
    to: "Next: travel",
  },
  frames: {
    from: "Back home",
    to: "Next: anime",
  },
  frequency: {
    from: "End credits",
    to: "Next: music",
  },
  daylight: {
    from: "Headphones off",
    to: "Everything else",
  },
} as const;

export function JourneyTransition({
  kind,
}: {
  kind: keyof typeof transitionCopy;
}) {
  const reduceMotion = useReducedMotion();
  const copy = transitionCopy[kind];

  return (
    <div className={`journey-transition journey-transition--${kind}`} aria-hidden="true">
      <div className="journey-transition__line" />
      <motion.div
        className="journey-transition__copy"
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ amount: 0.6, once: true }}
        transition={{ duration: 0.8 }}
      >
        <span>{copy.from}</span>
        <ArrowDown size={18} strokeWidth={1.5} />
        <strong>{copy.to}</strong>
      </motion.div>
    </div>
  );
}
