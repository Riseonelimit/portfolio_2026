"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Camera,
  CloudRain,
  Coffee,
  Flower2,
  Footprints,
  Map,
  Moon,
  Waves,
} from "lucide-react";
import { travelMoments } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { WorldDoodles } from "@/components/worlds/world-doodles";

const travelManifesto =
  "The best stories begin off the map.";

const travelChapters = [
  {
    id: "detour",
    short: "Detour",
    title: "The road I did not plan.",
    text: "A wrong turn, a missed bus, or a path suggested at the last minute. Often, the best view begins where the itinerary ends.",
    icon: Map,
  },
  {
    id: "table",
    short: "Shared",
    title: "A seat at the local table.",
    text: "I want to remember the recommendation, the unfamiliar dish, and the conversation that made a new place feel briefly familiar.",
    icon: Coffee,
  },
  {
    id: "evening",
    short: "Afterlight",
    title: "The evening with no agenda.",
    text: "No landmark left to chase. Just a street settling down, lights coming on, and enough time to notice where I am.",
    icon: Moon,
  },
] as const;

const travelMemories = [
  {
    id: "rain",
    number: "01",
    title: "Monsoon glass",
    text: "Quiet roads after the first rain",
  },
  {
    id: "bloom",
    number: "02",
    title: "Small wonders",
    text: "I stop when something is worth noticing",
  },
  {
    id: "warmth",
    number: "03",
    title: "Last light",
    text: "Warm air and nowhere else to be",
  },
  {
    id: "local",
    number: "04",
    title: "Shared evenings",
    text: "A place begins with the people I meet",
  },
] as const;

function TravelMemoryReel() {
  return (
    <div className="travel-memory-reel">
      <div className="memory-reel">
        <div className="memory-reel__edge memory-reel__edge--top" />
        <div className="memory-reel__track">
          {travelMemories.map((memory) => (
            <figure
              className={`memory-frame memory-frame--${memory.id}`}
              key={memory.id}
            >
              <div className="memory-frame__visual">
                <span
                  className={`memory-scene memory-scene--${memory.id}`}
                  aria-hidden="true"
                >
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <figcaption className="memory-frame__caption">
                <span>{memory.number}</span>
                <div>
                  <strong>{memory.title}</strong>
                  <small>{memory.text}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="memory-reel__edge memory-reel__edge--bottom" />
      </div>
    </div>
  );
}

export function MountainWorld() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (reduceMotion || !section || !stage) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const reel = stage.querySelector<HTMLElement>(".memory-reel");
      const story = stage.closest<HTMLElement>(".mountain-story");

      if (reel && story) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: story,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            reel,
            { x: 0, rotation: -7 },
            {
              x: () =>
                -Math.max(
                  reel.scrollWidth - window.innerWidth * 0.72,
                  window.innerWidth,
                ),
              rotation: -2,
              ease: "none",
            },
          )
          .fromTo(
            ".memory-frame__visual",
            { scale: 1.08 },
            {
              scale: 0.98,
              stagger: 0.08,
              ease: "none",
            },
            0,
          )
          .to(
            ".travel-memory__lens",
            { rotation: 34, scale: 1.08, ease: "none" },
            0,
          );
      }

      gsap.fromTo(
        ".travel-manifesto__word",
        { opacity: 0.13, yPercent: 28 },
        {
          opacity: 1,
          yPercent: 0,
          ease: "none",
          stagger: 0.035,
          scrollTrigger: {
            trigger: ".travel-manifesto",
            start: "top 86%",
            end: "bottom 52%",
            scrub: 0.65,
          },
        },
      );

      gsap.fromTo(
        ".travel-journal__panel",
        {
          opacity: 0.42,
          yPercent: (index) => 14 + index * 8,
          scale: (index) => 0.96 - index * 0.015,
        },
        {
          opacity: 1,
          yPercent: 0,
          scale: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".travel-journal",
            start: "top 90%",
            end: "top 48%",
            scrub: 0.75,
          },
        },
      );
    }, section);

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
        <div ref={stageRef} className="travel-memory-stage" aria-hidden="true">
          <div className="travel-memory__backdrop" />
          <div className="travel-memory__lens">
            <i />
            <i />
          </div>
          <div className="travel-memory__phrase">
            <span>I remember places</span>
            <strong>by how they felt.</strong>
          </div>
          <TravelMemoryReel />
          <div className="travel-memory-grain" />
        </div>

        <div className="mountain-content section-shell">
          <div className="mountain-intro">
            <WorldHeading
              number="02"
              eyebrow="Travel"
              title={
                <>
                  I like to travel
                  <br />
                  without rushing.
                </>
              }
              summary="I like to travel slowly and stay close to nature. I enjoy rain on leaves, long hikes, warm beaches, the smell of flowers, and small conversations with locals."
            />
            <div className="mountain-intro__weather">
              <div>
                <CloudRain size={18} />
                <span>I wait for rain</span>
              </div>
              <div>
                <Footprints size={18} />
                <span>I walk the trail</span>
              </div>
              <div>
                <Waves size={18} />
                <span>I stay by water</span>
              </div>
              <div>
                <Flower2 size={18} />
                <span>I stop for flowers</span>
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
          <span>STORIES I WANT TO KEEP</span>
          <h3 className="travel-manifesto" aria-label={travelManifesto}>
            {travelManifesto.split(" ").map((word, index) => (
              <span
                className="travel-manifesto__word"
                aria-hidden="true"
                key={`${word}-${index}`}
              >
                {word}
              </span>
            ))}
          </h3>
          <p>
            A wrong turn that reveals a quiet view. A meal recommended by
            someone I have just met. An ordinary evening that becomes the part
            I remember most. Those are the stories I want to bring home.
          </p>
        </Reveal>
        <div
          className={`travel-journal travel-journal--active-${activeChapter + 1}`}
        >
          {travelChapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const isActive = activeChapter === index;

            return (
              <button
                type="button"
                className={`travel-journal__panel travel-journal__panel--${chapter.id}${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                key={chapter.id}
                onClick={() => setActiveChapter(index)}
                onFocus={() => setActiveChapter(index)}
                onMouseEnter={() => setActiveChapter(index)}
              >
                <span className="travel-journal__tab">
                  <Icon size={18} />
                  {chapter.short}
                </span>
                <span className="travel-journal__copy">
                  <strong>{chapter.title}</strong>
                  <span>{chapter.text}</span>
                </span>
                <span
                  className={`travel-journal__scene travel-journal__scene--${chapter.id}`}
                  aria-hidden="true"
                >
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            );
          })}
        </div>
        <div className="field-notes__footer">
          <div>
            <Map size={18} />
            <span>Every detour leaves a story</span>
          </div>
          <div>
            <Camera size={18} />
            <span>The smallest moments stay longest</span>
          </div>
        </div>
      </div>
    </section>
  );
}
