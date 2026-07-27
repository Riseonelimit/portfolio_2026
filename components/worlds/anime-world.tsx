"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Quote } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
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

const petals = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 17 + 9) % 100}%`,
  delay: `${(index % 7) * -1.35}s`,
  drift: `${((index % 5) - 2) * 54}px`,
  duration: `${8 + (index % 6) * 0.85}s`,
}));

function AnimePosterWall() {
  return (
    <div className="anime-posters">
      <div className="anime-impact-words" aria-hidden="true">
        <span>ドン!!</span>
        <span>ズバッ</span>
        <span>K.O.</span>
        <span>必殺</span>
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

function AnimeTransformTitle() {
  const reduceMotion = useReducedMotion();

  return (
    <span className="anime-transform-title">
      {!reduceMotion ? (
        <motion.span
          className="anime-transform-title__jp"
          aria-hidden="true"
          initial={{ opacity: 0, filter: "blur(12px)", y: 18 }}
          whileInView={{
            opacity: [0, 1, 1, 0],
            filter: ["blur(12px)", "blur(0px)", "blur(0px)", "blur(10px)"],
            y: [18, 0, 0, -14],
          }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 1.55, times: [0, 0.2, 0.62, 1] }}
        >
          迷い込む価値のある物語。
        </motion.span>
      ) : null}
      <motion.span
        className="anime-transform-title__en"
        initial={reduceMotion ? undefined : { opacity: 0, filter: "blur(14px)", y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, amount: 0.65 }}
        transition={{ duration: 0.8, delay: 1.18, ease: [0.22, 1, 0.36, 1] }}
      >
        Stories worth
        <br />
        getting lost in.
      </motion.span>
    </span>
  );
}

export function AnimeWorld() {
  return (
    <section id="anime" className="world world--anime" data-world="anime">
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

      <div className="anime-intro section-shell">
        <WorldHeading
          number="03"
          eyebrow="Anime"
          title={<AnimeTransformTitle />}
          summary="Big worlds, unforgettable characters, and stories that stay with you."
        />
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
