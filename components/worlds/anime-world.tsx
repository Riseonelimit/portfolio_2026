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
    scene: "The horizon opens",
    note: "The one I return to when I want the world to feel bigger.",
  },
  {
    id: "attack-on-titan",
    japanese: "進撃の巨人",
    impact: "進撃",
    keyword: "Choice",
    scene: "Beyond the wall",
    note: "It makes every decision feel heavy and every consequence matter.",
  },
  {
    id: "bleach",
    japanese: "ブリーチ",
    impact: "斬月",
    keyword: "Resolve",
    scene: "A blade, drawn",
    note: "Style, restraint, and the confidence to stand your ground.",
  },
  {
    id: "naruto",
    japanese: "ナルト",
    impact: "忍道",
    keyword: "Growth",
    scene: "Home at dusk",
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

function AnimeScene({
  series,
  index,
}: {
  series: (typeof animeWorlds)[number];
  index: number;
}) {
  return (
    <article
      className={`anime-archive__stage anime-archive__stage--${series.id} anime-scene anime-scene--${series.id}`}
    >
      <div className="anime-stage__art" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <span className="anime-stage__impact" aria-hidden="true">
        {series.impact}
      </span>
      <div className="anime-scene__meta">
        <span>SCENE {String(index + 1).padStart(2, "0")} / 04</span>
        <span>{series.genre}</span>
      </div>
      <div className="anime-scene__caption">
        <span>{series.keyword}</span>
        <h3>{series.scene}</h3>
        <p>{series.note}</p>
      </div>
    </article>
  );
}

export function AnimeWorld() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const experience = experienceRef.current;

    if (reduceMotion || !experience) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>(".anime-scene");
      const credits = gsap.utils.toArray<HTMLElement>(".anime-roll__item");

      scenes.forEach((scene) => {
        const art = scene.querySelector(".anime-stage__art");

        gsap.fromTo(
          scene,
          { opacity: 0.42, y: 52 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: scene,
              start: "top 92%",
              end: "top 54%",
              scrub: 0.55,
            },
          },
        );

        if (art) {
          gsap.fromTo(
            art,
            { scale: 1.08, yPercent: -2 },
            {
              scale: 1,
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }
      });

      if (credits.length) {
        gsap.fromTo(
          credits,
          {
            opacity: 0.18,
            x: (index) => (index % 2 === 0 ? -16 : 16),
          },
          {
            opacity: 1,
            x: 0,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: ".anime-roll__list",
              start: "top 88%",
              end: "bottom 62%",
              scrub: 0.65,
            },
          },
        );
      }
    }, experience);

    return () => context.revert();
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

      <div ref={experienceRef}>
        <div className="anime-montage section-shell">
          <Reveal className="anime-archive__header">
            <span>AN OPENING MONTAGE</span>
            <h3>
              Four scenes.
              <br />
              Four feelings.
            </h3>
            <p>
              Before the names, there are the moments I remember: a horizon,
              a wall, a drawn blade, and a village glowing at dusk.
            </p>
          </Reveal>

          <div className="anime-montage__grid">
            {animeWorlds.map((series, index) => (
              <AnimeScene
                series={series}
                index={index}
                key={series.id}
              />
            ))}
          </div>
        </div>

        <div className="anime-roll section-shell">
          <Reveal className="anime-roll__intro">
            <span>ROLL CREDITS / 03</span>
            <h3>The worlds behind the frames.</h3>
            <p>
              These are the stories I keep returning to—for freedom, difficult
              choices, quiet resolve, and the patience to grow.
            </p>
          </Reveal>

          <ol className="anime-roll__list">
            {animeWorlds.map((series, index) => (
              <li className="anime-roll__item" key={series.id}>
                <span className="anime-roll__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="anime-roll__title">
                  <span lang="ja">{series.japanese}</span>
                  <h4>{series.title}</h4>
                </div>
                <span className="anime-roll__genre">{series.genre}</span>
                <p>{series.reason}</p>
                <strong>{series.keyword}</strong>
              </li>
            ))}
          </ol>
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
