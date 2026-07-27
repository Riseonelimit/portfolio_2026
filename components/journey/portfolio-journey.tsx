"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type WorldId } from "@/data/content";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { WorldNav } from "@/components/journey/world-nav";
import { JourneyTransition } from "@/components/journey/journey-transition";
import { TechWorld } from "@/components/worlds/tech-world";
import { MountainWorld } from "@/components/worlds/mountain-world";
import { AnimeWorld } from "@/components/worlds/anime-world";
import { MusicWorld } from "@/components/worlds/music-world";
import { ElsewhereWorld } from "@/components/worlds/elsewhere-world";

export function PortfolioJourney() {
  const [activeWorld, setActiveWorld] = useState<WorldId>("tech");
  const [curtainVisible, setCurtainVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = reduceMotion ? 80 : 1450;
    const timeout = window.setTimeout(() => setCurtainVisible(false), duration);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-world]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-world-visible", entry.isIntersecting);
        });

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveWorld(
            (visible.target as HTMLElement).dataset.world as WorldId,
          );
        }
      },
      {
        rootMargin: "-28% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("is-world-visible"));
    };
  }, []);

  return (
    <SmoothScroll>
      <a className="skip-link" href="#tech-profile">
        Skip to portfolio content
      </a>

      <AnimatePresence>
        {curtainVisible ? (
          <motion.div
            className="intro-curtain"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.85, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          >
            <div className="intro-curtain__meta">
              <span>PORTFOLIO</span>
              <span>INDIA / 2026</span>
            </div>
            <div className="intro-curtain__name">
              <span className="intro-curtain__line">
                <motion.span
                  initial={reduceMotion ? undefined : { y: "110%" }}
                  animate={reduceMotion ? undefined : { y: 0 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                >
                  ANAND
                </motion.span>
              </span>
              <span className="intro-curtain__line intro-curtain__line--outline">
                <motion.span
                  initial={reduceMotion ? undefined : { y: "110%" }}
                  animate={reduceMotion ? undefined : { y: 0 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  SAROLKAR
                </motion.span>
              </span>
            </div>
            <div className="intro-curtain__footer">
              <span>FULL-STACK DEVELOPER / WORLD COLLECTOR</span>
              <div className="intro-curtain__track">
                <motion.i
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.15,
                    delay: 0.12,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <header className="site-chrome" data-chrome>
        <a href="#tech" className="site-chrome__mark" aria-label="Back to the beginning">
          AS<span>/26</span>
        </a>
      </header>

      <WorldNav activeWorld={activeWorld} />

      <main>
        <TechWorld />
        <JourneyTransition kind="dawn" />
        <MountainWorld />
        <JourneyTransition kind="frames" />
        <AnimeWorld />
        <JourneyTransition kind="frequency" />
        <MusicWorld />
        <JourneyTransition kind="daylight" />
        <ElsewhereWorld />
      </main>
    </SmoothScroll>
  );
}
