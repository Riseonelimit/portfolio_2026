"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Download,
  MapPin,
  Radio,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import {
  education,
  experience,
  identity,
  projects,
  skills,
} from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { WorldHeading } from "@/components/journey/world-heading";
import { ProductFlow } from "@/components/worlds/product-flow";
import { WorldDoodles } from "@/components/worlds/world-doodles";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const TechField = dynamic(() => import("./tech-field"), { ssr: false });

export function TechWorld() {
  const reduceMotion = useReducedMotion();
  const [showField, setShowField] = useState(false);
  const skillCount = skills.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 800px)");
    const update = () => setShowField(media.matches && !reduceMotion);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reduceMotion]);

  return (
    <section id="tech" className="world world--tech" data-world="tech">
      <div className="tech-grid" aria-hidden="true" />
      <div className="tech-noise" aria-hidden="true" />
      <WorldDoodles variant="tech" />

      <div className="tech-hero">
        {showField ? <TechField /> : null}
        <div className="tech-hero__content section-shell">
          <p className="tech-hero__prelude" data-intro>
            Full Stack Product Engineer · India
          </p>
          <h1>
            <SplitText>ANAND</SplitText>
            <SplitText>SAROLKAR</SplitText>
          </h1>
          <div className="tech-hero__footer" data-intro>
            <p>{identity.intro}</p>
            <a className="scroll-cue" href="#tech-profile">
              <span>About me</span>
              <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </div>

      <div id="tech-profile" className="tech-profile section-shell">
        <Reveal className="tech-profile__statement">
          <span className="section-index">ABOUT</span>
          <p>
            I like the point where a useful system becomes a thoughtful
            experience. Code is the medium. Curiosity is the actual job.
          </p>
        </Reveal>
        <Reveal className="tech-profile__facts" delay={0.12}>
          <div>
            <MapPin size={18} />
            <span>Based in</span>
            <strong>India</strong>
          </div>
          <div>
            <Braces size={18} />
            <span>Working across</span>
            <strong>Interface → infrastructure</strong>
          </div>
          <div>
            <Radio size={18} />
            <span>What I build</span>
            <strong>Products from interface to infrastructure</strong>
          </div>
        </Reveal>
      </div>

      <div className="tech-skills section-shell">
        <WorldHeading
          number="01.2"
          eyebrow="Skills"
          title={
            <>
              Tools I
              <br />
              work with.
            </>
          }
          summary="From interface and APIs to data, cloud, and delivery."
        />
        <div className="skill-shelf">
          <div className="skill-shelf__meta">
            <span>{skillCount} tools in active use</span>
            <span>Five working layers</span>
          </div>
          <div className="skill-shelf__cabinet">
            {skills.map((group, groupIndex) => (
              <Reveal
                className={`skill-shelf__row skill-shelf__row--${groupIndex + 1}`}
                delay={groupIndex * 0.06}
                key={group.label}
              >
                <div className="skill-shelf__label">
                  <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{group.label}</h3>
                    <p>{group.summary}</p>
                  </div>
                </div>
                <ul aria-label={`${group.label} skills`}>
                  {group.items.map((item, itemIndex) => (
                    <li
                      className={`skill-object skill-object--${(itemIndex % 6) + 1}`}
                      key={item}
                    >
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="skill-shelf__plank" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
          <div className="skill-shelf__floor" aria-hidden="true">
            <span>INTERFACE</span>
            <span>SYSTEMS</span>
            <span>DATA</span>
            <span>DELIVERY</span>
            <span>INTELLIGENCE</span>
          </div>
        </div>
      </div>

      <div className="tech-career section-shell">
        <div className="tech-career__intro">
          <WorldHeading
            number="01.3"
            eyebrow="Experience"
            title={
              <>
                Work,
                <br />
                so far.
              </>
            }
            summary="From internships and production delivery to my current role in solutions engineering."
          />
          <a
            href={`${basePath}/Anand_Sarolkar_Resume_2026.pdf`}
            download
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Resume PDF <Download size={16} />
          </a>
        </div>
        <div className="career-timeline">
          {experience.map((item, index) => (
            <Reveal className="career-entry" key={`${item.company}-${item.period}`}>
              <span className="career-entry__number">0{index + 1}</span>
              <div className="career-entry__body">
                <div className="career-entry__top">
                  <div>
                    <p>{item.company}</p>
                    <h3>{item.role}</h3>
                  </div>
                  <div>
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                </div>
                <p className="career-entry__summary">{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="tech-projects section-shell">
        <WorldHeading
          number="01.4"
          eyebrow="Selected projects"
          title={
            <>
              Built for
              <br />
              real use.
            </>
          }
          summary="Communication, electric mobility, and daily reflection."
        />
        <div className="project-list">
          {projects.map((project) => (
            <Reveal className="project-card" key={project.name} as="article">
              <div className="project-card__index">{project.index}</div>
              <div className="project-card__main">
                <span>{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} on GitHub`}
              >
                <ArrowUpRight size={22} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="tech-education section-shell">
        <WorldHeading
          number="01.6"
          eyebrow="Education"
          title="What I studied."
        />
        <div className="education-track">
          {education.map((item) => (
            <Reveal className="education-item" key={`${item.year}-${item.course}`}>
              <span>{item.year}</span>
              <h3>{item.course}</h3>
              <p>{item.place}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <ProductFlow />
    </section>
  );
}
