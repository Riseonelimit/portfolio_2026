"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Quote } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animeSeries } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { WorldDoodles } from "@/components/worlds/world-doodles";

type PetalStyle = CSSProperties & {
  "--petal-left": string;
  "--petal-delay": string;
  "--petal-drift": string;
  "--petal-duration": string;
};

const petals = Array.from({ length: 8 }, (_, index) => ({
  left: `${(index * 17 + 9) % 100}%`,
  delay: `${(index % 7) * -1.35}s`,
  drift: `${((index % 5) - 2) * 54}px`,
  duration: `${8 + (index % 6) * 0.85}s`,
}));

const aotQuote =
  "何も捨てることができない人には、何も変えることはできないだろう。";

function AnimePosterWall() {
  return (
    <div className="anime-posters">
      <div className="anime-impact-words" aria-hidden="true">
        <span>ドン!!</span>
        <span>ズバッ</span>
        <span>K.O.</span>
      </div>
      <article className="anime-poster anime-poster--one-piece">
        <span>01 / ADVENTURE</span>
        <strong>
          ONE
          <br />
          PIECE
        </strong>
        <p>Freedom. Crew. The open sea.</p>
        <i aria-hidden="true" />
      </article>
      <article className="anime-poster anime-poster--aot">
        <span>02 / DARK FANTASY</span>
        <strong>
          ATTACK
          <br />
          ON TITAN
        </strong>
        <p>Choice. Consequence. What lies beyond.</p>
        <i aria-hidden="true" />
      </article>
      <article className="anime-poster anime-poster--bleach">
        <span>03 / SUPERNATURAL</span>
        <strong>BLEACH</strong>
        <p>Style. Spirit. Resolve.</p>
        <i aria-hidden="true" />
      </article>
    </div>
  );
}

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
        ".anime-quote-band__jp-char",
        { opacity: 0.24, yPercent: 35 },
        {
          opacity: 1,
          yPercent: 0,
          ease: "none",
          stagger: 0.025,
          scrollTrigger: {
            trigger: quote,
            start: "top 90%",
            end: "top 54%",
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
            start: "top 92%",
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
      <p className="anime-quote-band__jp" aria-label={aotQuote}>
        {Array.from(aotQuote).map((character, index) => (
          <span
            className="anime-quote-band__jp-char"
            aria-hidden="true"
            key={`${character}-${index}`}
          >
            {character}
          </span>
        ))}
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
      <span
        className="anime-title__jp"
        lang="ja"
        aria-label="Stories worth getting lost in"
      >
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
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;

    if (!section || !intro) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle(
          "is-anime-intro-visible",
          entry.isIntersecting,
        );
      },
      { rootMargin: "12% 0px", threshold: 0 },
    );

    observer.observe(intro);

    return () => {
      observer.disconnect();
      section.classList.remove("is-anime-intro-visible");
    };
  }, []);

  return (
    <section
      id="anime"
      ref={sectionRef}
      className="world world--anime"
      data-world="anime"
    >
      <div className="anime-halftone" aria-hidden="true" />
      <WorldDoodles variant="anime" />
      <div className="petal-field" aria-hidden="true">
        {petals.map((petal, index) => (
          <i
            className="petal"
            key={index}
            style={
              {
                "--petal-left": petal.left,
                "--petal-delay": petal.delay,
                "--petal-drift": petal.drift,
                "--petal-duration": petal.duration,
              } as PetalStyle
            }
          />
        ))}
      </div>

      <div ref={introRef} className="anime-intro section-shell">
        <WorldHeading
          number="03"
          eyebrow="Anime"
          title={<AnimeTitle />}
          summary="Big worlds, unforgettable characters, and stories that stay with you."
        />
        <AnimeQuoteBand />
      </div>

      <div className="manga-layout section-shell">
        <Reveal className="manga-panel manga-panel--city">
          <AnimePosterWall />
          <div className="anime-wall-meaning">
            <span>WHY THEY STAY</span>
            <p>Freedom to explore. Courage to choose. Resolve to keep moving.</p>
          </div>
        </Reveal>

        <Reveal className="manga-panel manga-panel--title" delay={0.08}>
          <span className="manga-panel__kicker">A FAVOURITE</span>
          <h3>ONE<br />PIECE</h3>
          <p>
            A huge world, a loyal crew, and an adventure that keeps moving.
          </p>
          <BookOpen size={26} />
        </Reveal>

        <Reveal className="manga-panel manga-panel--quote" delay={0.12}>
          <Quote size={22} />
          <blockquote>
            “As long as I live, there are infinite chances.”
          </blockquote>
          <span>One Piece</span>
        </Reveal>
      </div>

      <div className="anime-index section-shell">
        <div className="anime-index__intro">
          <span>ANIME I ENJOY</span>
          <h3>Four series. Four different reasons.</h3>
        </div>
        <Reveal className="detail-table-wrap">
          <table className="detail-table">
            <thead>
              <tr>
                <th scope="col">Series</th>
                <th scope="col">Genre</th>
                <th scope="col">Why it stands out</th>
              </tr>
            </thead>
            <tbody>
              {animeSeries.map((series) => (
                <tr key={series.title}>
                  <td data-label="Series">{series.title}</td>
                  <td data-label="Genre">{series.genre}</td>
                  <td data-label="Why">{series.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <a href="#music" className="anime-next">
          Next: music
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
