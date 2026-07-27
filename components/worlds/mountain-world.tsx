"use client";

import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, CloudRain, Flower2, Footprints, Map, Waves } from "lucide-react";
import { travelMoments } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { WorldDoodles } from "@/components/worlds/world-doodles";

function NatureAtlas() {
  return (
    <svg
      className="nature-atlas__map"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        className="nature-atlas__land nature-atlas__land--far"
        d="M0 472c174-72 308-71 443-18 147 58 231 58 376-23 166-93 312-82 456-9 113 57 214 68 325 24v454H0Z"
      />
      <path
        className="nature-atlas__land nature-atlas__land--middle"
        d="M0 574c139-74 275-93 417-31 154 67 286 66 425-9 143-77 286-82 429-5 118 64 227 71 329 30v341H0Z"
      />
      <path
        className="nature-atlas__land nature-atlas__land--near"
        d="M0 709c177-88 339-96 486-23 151 75 294 80 432 14 181-87 337-82 682 51v149H0Z"
      />
      <path
        className="nature-atlas__water"
        d="M836 435c-58 71-53 122 15 153 87 39 108 91 58 156-45 58-44 110 15 156h196c-83-74-92-138-25-192 83-67 59-137-73-208-65-34-65-76 0-125Z"
      />
      <g className="nature-atlas__contours">
        <path d="M86 515c118-88 230-91 337-9s219 77 335-9" />
        <path d="M42 555c135-103 265-108 389-13s251 89 379-12" />
        <path d="M1052 494c120-88 234-91 341-7 69 54 126 69 171 47" />
        <path d="M1001 539c148-111 283-112 405-4 65 57 117 72 158 45" />
        <path d="M133 692c107-58 211-51 311 20s208 80 326 29" />
      </g>
      <path
        className="nature-atlas__route"
        pathLength="1"
        d="M235 644c162-167 324-154 460-13 115 119 213 136 330 42 111-90 196-105 340-33"
      />
      <g className="nature-atlas__marker nature-atlas__marker--rain">
        <circle cx="235" cy="644" r="10" />
        <circle cx="235" cy="644" r="23" />
        <text x="257" y="626">RAIN</text>
      </g>
      <g className="nature-atlas__marker nature-atlas__marker--trail">
        <circle cx="697" cy="632" r="10" />
        <circle cx="697" cy="632" r="23" />
        <text x="719" y="612">TRAIL</text>
      </g>
      <g className="nature-atlas__marker nature-atlas__marker--tide">
        <circle cx="1365" cy="640" r="10" />
        <circle cx="1365" cy="640" r="23" />
        <text x="1388" y="620">TIDE</text>
      </g>
      <g className="nature-atlas__rain">
        <path d="m116 270-30 52m88-88-30 52m99-24-30 52m83-14-30 52m-96 9-30 52" />
      </g>
      <g className="nature-atlas__flowers">
        <path d="M1168 711v74m-27-48c21-2 30 13 27 30m27-38c-22 2-30 16-27 34" />
        <circle cx="1168" cy="704" r="13" />
        <path d="M1250 748v54m-20-35c16-2 23 9 20 22m20-29c-16 2-22 12-20 26" />
        <circle cx="1250" cy="742" r="10" />
      </g>
    </svg>
  );
}

export function MountainWorld() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const compassY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [150, -170],
  );
  const ridgeY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [65, -35],
  );
  const fogX = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ["0%", "0%"] : ["-12%", "12%"],
  );

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (reduceMotion || !section || !stage) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        })
        .fromTo(
          ".nature-atlas__map",
          { opacity: 0.58, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "none" },
        )
        .to(".nature-atlas__map", {
          opacity: 0.32,
          scale: 1.055,
          duration: 0.55,
          ease: "none",
        });
    }, stageRef);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section
      id="travel"
      ref={sectionRef}
      className="world world--mountains"
      data-world="travel"
    >
      <div className="mountain-story">
        <div ref={stageRef} className="mountain-stage" aria-hidden="true">
          <div className="mountain-sky" />
          <WorldDoodles variant="travel" />
          <motion.div className="travel-compass" style={{ y: compassY }}>
            <span>N</span>
            <i />
            <strong>WANDER</strong>
          </motion.div>
          <div className="travel-atlas__legend">
            <span>MONSOON FIELD MAP</span>
            <strong>RAIN → TRAIL → TIDE</strong>
          </div>
          <motion.div className="nature-atlas" style={{ y: ridgeY }}>
            <NatureAtlas />
          </motion.div>
          <motion.div className="mountain-fog" style={{ x: fogX }} />
          <div className="mountain-grain" />
        </div>

        <div className="mountain-content section-shell">
          <div className="mountain-intro">
            <WorldHeading
              number="02"
              eyebrow="Travel"
              title={
                <>
                  Let nature
                  <br />
                  set the pace.
                </>
              }
              summary="Rain on the leaves, long trails, warm beaches, wild flowers, and conversations with the people who make a place feel alive."
            />
            <div className="mountain-intro__weather">
              <div>
                <CloudRain size={18} />
                <span>Rainy days</span>
              </div>
              <div>
                <Footprints size={18} />
                <span>Hike the trail</span>
              </div>
              <div>
                <Waves size={18} />
                <span>Warm coasts</span>
              </div>
              <div>
                <Flower2 size={18} />
                <span>Notice the flowers</span>
              </div>
            </div>
          </div>

          <div className="trail-notes">
            {travelMoments.map((note, index) => (
              <motion.article
                className={`trail-note trail-note--${index + 1}`}
                key={note.number}
                initial={reduceMotion ? undefined : { opacity: 0, y: 70 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ amount: 0.3, once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{note.number}</span>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <div className="field-notes section-shell">
        <WorldDoodles variant="travel" />
        <Reveal className="field-notes__header">
          <span>HOW I LIKE TO TRAVEL</span>
          <p>
            Close to nature and never rushing through a checklist. I want the
            rain, the climb, the warmth of the shore, the scent of flowers,
            and enough time to meet the locals.
          </p>
        </Reveal>
        <div className="field-notes__grid">
          <Reveal className="field-photo field-photo--sunrise">
            <div className="field-photo__scene" aria-hidden="true">
              <span className="field-photo__sun" />
              <span className="field-photo__land field-photo__land--back" />
              <span className="field-photo__land field-photo__land--front" />
            </div>
            <div>
              <span>PHOTO / 01</span>
              <strong>Rain in the hills</strong>
            </div>
          </Reveal>
          <Reveal className="field-photo field-photo--trail" delay={0.08}>
            <div className="field-photo__scene" aria-hidden="true">
              <span className="field-photo__path" />
              <span className="field-photo__tree field-photo__tree--one" />
              <span className="field-photo__tree field-photo__tree--two" />
              <span className="field-photo__tree field-photo__tree--three" />
            </div>
            <div>
              <span>PHOTO / 02</span>
              <strong>The longer trail</strong>
            </div>
          </Reveal>
          <Reveal className="field-photo field-photo--river" delay={0.16}>
            <div className="field-photo__scene" aria-hidden="true">
              <span className="field-photo__riverline" />
              <span className="field-photo__riverline" />
              <span className="field-photo__riverline" />
            </div>
            <div>
              <span>PHOTO / 03</span>
              <strong>Warmth by the water</strong>
            </div>
          </Reveal>
        </div>
        <div className="field-notes__footer">
          <div>
            <Map size={18} />
            <span>Routes over checklists</span>
          </div>
          <div>
            <Camera size={18} />
            <span>Moments over landmarks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
