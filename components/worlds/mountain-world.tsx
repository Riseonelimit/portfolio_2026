"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Camera, Footprints, Map, TrainFront } from "lucide-react";
import { travelMoments } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";

function RidgeLines() {
  return (
    <svg
      className="ridge-lines"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        className="ridge-lines__far"
        d="M0 640 165 506 280 574 435 394 585 566 737 328 902 552 1086 412 1242 548 1390 362 1600 565V900H0Z"
      />
      <path
        className="ridge-lines__mid"
        d="M0 718 190 560 330 650 508 458 676 644 842 495 1014 650 1186 468 1326 625 1480 520 1600 620V900H0Z"
      />
      <path
        className="ridge-lines__near"
        d="M0 760 185 682 330 724 510 590 676 704 840 612 1022 721 1205 600 1396 705 1600 624V900H0Z"
      />
      <path
        className="ridge-lines__snow"
        d="m666 644 176-149 76 71-76-35-61 56-34-17-40 30Z"
      />
    </svg>
  );
}

export function MountainWorld() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const sunY = useTransform(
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

  return (
    <section
      id="travel"
      ref={sectionRef}
      className="world world--mountains"
      data-world="travel"
    >
      <div className="mountain-story">
        <div className="mountain-stage" aria-hidden="true">
          <div className="mountain-sky" />
          <motion.div className="mountain-sun" style={{ y: sunY }} />
          <div className="mountain-cloud mountain-cloud--one" />
          <div className="mountain-cloud mountain-cloud--two" />
          <div className="mountain-birds">
            <i />
            <i />
            <i />
          </div>
          <motion.div className="mountain-ridges" style={{ y: ridgeY }}>
            <RidgeLines />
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
                  Go somewhere
                  <br />
                  new.
                </>
              }
              summary="New roads, unfamiliar places, and enough time to notice them."
            />
            <div className="mountain-intro__weather">
              <div>
                <TrainFront size={18} />
                <span>Roads and rail</span>
              </div>
              <div>
                <Footprints size={18} />
                <span>Explore on foot</span>
              </div>
              <div>
                <Camera size={18} />
                <span>Keep a frame</span>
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
        <Reveal className="field-notes__header">
          <span>HOW I LIKE TO TRAVEL</span>
          <p>
            No race through a checklist. Take the slower route, walk around,
            and leave with a few photographs worth keeping.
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
              <span>06:12</span>
              <strong>Start early</strong>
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
              <span>08:47</span>
              <strong>Take the long road</strong>
            </div>
          </Reveal>
          <Reveal className="field-photo field-photo--river" delay={0.16}>
            <div className="field-photo__scene" aria-hidden="true">
              <span className="field-photo__riverline" />
              <span className="field-photo__riverline" />
              <span className="field-photo__riverline" />
            </div>
            <div>
              <span>16:31</span>
              <strong>Stop for the view</strong>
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
