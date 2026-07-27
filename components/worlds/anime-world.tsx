"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animeSeries } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";

const aotQuote =
  "何も捨てることができない人には、何も変えることはできないだろう。";

const animeDetails = [
  {
    id: "one-piece",
    japanese: "ワンピース",
    impact: "自由",
    keyword: "Freedom",
    note: "The one I return to when I want the world to feel bigger.",
  },
  {
    id: "attack-on-titan",
    japanese: "進撃の巨人",
    impact: "進撃",
    keyword: "Choice",
    note: "It makes every decision feel heavy and every consequence matter.",
  },
  {
    id: "bleach",
    japanese: "ブリーチ",
    impact: "斬月",
    keyword: "Resolve",
    note: "Style, restraint, and the confidence to stand your ground.",
  },
  {
    id: "naruto",
    japanese: "ナルト",
    impact: "忍道",
    keyword: "Growth",
    note: "A reminder that persistence can become its own kind of strength.",
  },
] as const;

const animeWorlds = animeSeries.map((series, index) => ({
  ...series,
  ...animeDetails[index],
}));

function AnimeQuoteBand() {
  const quoteRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const quote = quoteRef.current;

    if (reduceMotion || !quote) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".anime-quote-band__jp",
        { opacity: 0.18, yPercent: 22 },
        {
          opacity: 1,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: quote,
            start: "top 88%",
            end: "top 56%",
            scrub: 0.65,
          },
        },
      );

      gsap.fromTo(
        ".anime-quote-band__rule",
        { scaleX: 0.08 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: quote,
            start: "top 90%",
            end: "top 58%",
            scrub: 0.65,
          },
        },
      );
    }, quoteRef);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <aside ref={quoteRef} className="anime-quote-band">
      <div className="anime-quote-band__rule" aria-hidden="true" />
      <p className="anime-quote-band__jp" lang="ja">
        {aotQuote}
      </p>
      <div className="anime-quote-band__translation">
        <blockquote>
          “People who cannot throw something away can never hope to change
          anything.”
        </blockquote>
        <span>ATTACK ON TITAN / ARMIN ARLERT</span>
      </div>
    </aside>
  );
}

function AnimeTitle() {
  return (
    <span className="anime-title">
      <span className="anime-title__jp" lang="ja">
        物語の中へ
      </span>
      <span>
        Stories worth
        <br />
        getting lost in.
      </span>
    </span>
  );
}

export function AnimeWorld() {
  const [activeSeries, setActiveSeries] = useState(0);
  const selected = animeWorlds[activeSeries];

  return (
    <section
      id="anime"
      className="world world--anime"
      data-world="anime"
    >
      <div className="anime-halftone" aria-hidden="true" />
      <div className="anime-ink anime-ink--one" aria-hidden="true" />
      <div className="anime-ink anime-ink--two" aria-hidden="true" />

      <div className="anime-intro section-shell">
        <WorldHeading
          number="03"
          eyebrow="Anime"
          title={<AnimeTitle />}
          summary="Big worlds, unforgettable characters, and stories that stay with me long after the episode ends."
        />
        <AnimeQuoteBand />
      </div>

      <div className="anime-archive section-shell">
        <Reveal className="anime-archive__header">
          <span>MY ANIME ARCHIVE</span>
          <h3>
            Four worlds.
            <br />
            Four different pulls.
          </h3>
          <p>
            I come back for the sense of freedom, the weight of a difficult
            choice, unmistakable style, and characters who keep growing.
          </p>
        </Reveal>

        <div className="anime-archive__experience">
          <div
            className="anime-archive__tabs"
            role="tablist"
            aria-label="Choose an anime world"
          >
            {animeWorlds.map((series, index) => (
              <button
                type="button"
                role="tab"
                aria-controls="anime-archive-stage"
                aria-selected={activeSeries === index}
                className={activeSeries === index ? "is-active" : undefined}
                key={series.id}
                onClick={() => setActiveSeries(index)}
                onFocus={() => setActiveSeries(index)}
                onPointerEnter={() => setActiveSeries(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{series.title}</strong>
                <small>{series.keyword}</small>
              </button>
            ))}
          </div>

          <article
            id="anime-archive-stage"
            role="tabpanel"
            className={`anime-archive__stage anime-archive__stage--${selected.id}`}
          >
            <div className="anime-stage__art" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span
              className="anime-stage__impact"
              aria-hidden="true"
              key={selected.id}
            >
              {selected.impact}
            </span>
            <div className="anime-stage__meta">
              <span>WORLD {String(activeSeries + 1).padStart(2, "0")} / 04</span>
              <span>{selected.genre}</span>
            </div>
            <div className="anime-stage__copy">
              <span lang="ja">{selected.japanese}</span>
              <h3>{selected.title}</h3>
              <p>{selected.reason}</p>
            </div>
            <div className="anime-stage__footer">
              <strong>{selected.keyword}</strong>
              <span>{selected.note}</span>
            </div>
          </article>
        </div>
      </div>

      <Reveal className="anime-creed section-shell">
        <Quote size={24} />
        <blockquote>
          “As long as I live, there are infinite chances.”
        </blockquote>
        <span>ONE PIECE</span>
      </Reveal>

      <div className="anime-index section-shell">
        <div className="anime-index__intro">
          <span>WHAT STAYS WITH ME</span>
          <h3>More than a watchlist.</h3>
        </div>
        <Reveal>
          <ol className="anime-reading-list">
            {animeWorlds.map((series, index) => (
              <li key={series.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{series.title}</strong>
                <em>{series.keyword}</em>
                <p>{series.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <a href="#music" className="anime-next">
          Next: music
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
