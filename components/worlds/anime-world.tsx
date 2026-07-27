"use client";

import { useLayoutEffect, useRef } from "react";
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

function AnimeChapter({
  series,
  index,
}: {
  series: (typeof animeWorlds)[number];
  index: number;
}) {
  return (
    <article
      className={`anime-archive__stage anime-archive__stage--${series.id} anime-chapter`}
    >
      <div className="anime-stage__art" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <span className="anime-stage__impact" aria-hidden="true">
        {series.impact}
      </span>
      <div className="anime-stage__meta">
        <span>CHAPTER {String(index + 1).padStart(2, "0")} / 04</span>
        <span>{series.genre}</span>
      </div>
      <div className="anime-chapter__progress" aria-hidden="true">
        {animeWorlds.map((world, progressIndex) => (
          <i
            className={progressIndex <= index ? "is-filled" : undefined}
            key={world.id}
          />
        ))}
      </div>
      <div className="anime-stage__copy">
        <span lang="ja">{series.japanese}</span>
        <h3>{series.title}</h3>
        <p>{series.reason}</p>
      </div>
      <div className="anime-stage__footer">
        <strong>{series.keyword}</strong>
        <span>{series.note}</span>
      </div>
    </article>
  );
}

export function AnimeWorld() {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const sequence = sequenceRef.current;

    if (reduceMotion || !sequence) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    const context = gsap.context(() => {
      media.add("(min-width: 801px)", () => {
        const chapters = gsap.utils.toArray<HTMLElement>(".anime-chapter");

        if (chapters.length < 2) {
          return;
        }

        gsap.set(chapters, {
          zIndex: (index) => index + 1,
        });
        gsap.set(chapters.slice(1), {
          clipPath: "inset(100% 0% 0% 0%)",
          yPercent: 7,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sequence,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        chapters.slice(1).forEach((chapter, index) => {
          timeline
            .to(
              chapters[index],
              {
                opacity: 0.32,
                scale: 0.94,
                ease: "none",
              },
              index,
            )
            .to(
              chapter,
              {
                clipPath: "inset(0% 0% 0% 0%)",
                yPercent: 0,
                ease: "none",
              },
              index,
            );
        });
      });
    }, sequence);

    return () => {
      media.revert();
      context.revert();
    };
  }, [reduceMotion]);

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
          <span>THE MANGA SEQUENCE</span>
          <h3>
            Four chapters.
            <br />
            One endless opening.
          </h3>
          <p>
            Scroll to turn the page. Each world leaves me with something
            different: freedom, choice, resolve, or growth.
          </p>
        </Reveal>

        <div ref={sequenceRef} className="anime-sequence">
          <div className="anime-sequence__sticky">
            <div className="anime-sequence__stack">
              {animeWorlds.map((series, index) => (
                <AnimeChapter
                  series={series}
                  index={index}
                  key={series.id}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="anime-finale section-shell">
        <Reveal className="anime-finale__quote">
          <Quote size={24} />
          <blockquote>
            “As long as I live, there are infinite chances.”
          </blockquote>
          <span>ONE PIECE</span>
        </Reveal>
        <Reveal className="anime-finale__closing">
          <span>END OF CHAPTER 03</span>
          <h3>
            Not shows I finished.
            <br />
            Worlds I still carry.
          </h3>
          <p>
            I remember the feeling of these stories more than the episode
            count—the courage, the losses, the style, and the reasons to keep
            moving.
          </p>
          <a href="#music" className="anime-next">
            Next: music
            <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
