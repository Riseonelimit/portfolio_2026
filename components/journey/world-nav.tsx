"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Compass } from "lucide-react";
import { worlds, type WorldId } from "@/data/content";
import { cn } from "@/lib/cn";

export function WorldNav({ activeWorld }: { activeWorld: WorldId }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const current = worlds.find((world) => world.id === activeWorld) ?? worlds[0];

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <nav className="world-nav" aria-label="Journey worlds">
        <div className="world-nav__status">
          <Compass size={17} strokeWidth={1.6} aria-hidden="true" />
          <span>
            {current.short} / {current.label}
          </span>
        </div>
        <ol>
          {worlds.map((world) => (
            <li key={world.id}>
              <a
                href={`#${world.id}`}
                className={cn(activeWorld === world.id && "is-active")}
                aria-current={activeWorld === world.id ? "location" : undefined}
              >
                <span className="world-nav__number">{world.short}</span>
                <span className="world-nav__label">{world.title}</span>
                <span className="world-nav__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
