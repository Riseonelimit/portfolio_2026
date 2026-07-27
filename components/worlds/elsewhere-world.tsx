"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  Download,
  GitBranch,
  Mail,
  Phone,
} from "lucide-react";
import { identity, smallThings } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ElsewhereWorld() {
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  async function copyEmail() {
    await navigator.clipboard.writeText(identity.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section
      id="elsewhere"
      className="world world--elsewhere"
      data-world="elsewhere"
    >
      <div className="elsewhere-doodles" aria-hidden="true">
        <span>✦</span>
        <span>↗</span>
        <span>◎</span>
        <span>~</span>
      </div>

      <div className="elsewhere-intro section-shell">
        <WorldHeading
          number="05"
          eyebrow="Beyond work"
          title={
            <>
              A life is more
              <br />
              than its main quest.
            </>
          }
          summary="The unstructured bits are often the ones that make the structured work better."
        />
        <motion.div
          className="elsewhere-sticker"
          whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.04 }}
        >
          <span>STILL</span>
          <strong>CURIOUS</strong>
          <span>EST. ALWAYS</span>
        </motion.div>
      </div>

      <div className="side-quest-grid section-shell">
        {smallThings.map((thing, index) => (
          <Reveal
            className={`side-quest side-quest--${index + 1}`}
            key={thing.title}
            as="article"
            delay={index * 0.06}
          >
            <span>{thing.icon}</span>
            <div>
              <h3>{thing.title}</h3>
              <p>{thing.text}</p>
            </div>
          </Reveal>
        ))}

        <Reveal className="side-quest side-quest--manifesto" as="article">
          <span>NOTE TO SELF</span>
          <p>
            Stay technical enough to make it work. Stay human enough to know
            why it should exist.
          </p>
        </Reveal>
      </div>

      <div className="contact-panel section-shell">
        <div className="contact-panel__eyebrow">
          <span>GET IN TOUCH</span>
          <span>India · Remote-friendly</span>
        </div>
        <div className="contact-panel__main">
          <div>
            <p>Have a problem worth making tangible?</p>
            <h2>LET&apos;S<br />BUILD IT.</h2>
          </div>
          <div className="contact-panel__actions">
            <a
              className="contact-email"
              href={`mailto:${identity.email}`}
            >
              <Mail size={19} />
              <span>{identity.email}</span>
              <ArrowUpRight size={18} />
            </a>
            <button
              className="copy-email"
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </div>

        <div className="contact-panel__links">
          <a href={identity.github} target="_blank" rel="noreferrer">
            <GitBranch size={18} />
            GitHub
            <ArrowUpRight size={15} />
          </a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={18} />
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
          <a href={`tel:+91${identity.phone}`}>
            <Phone size={18} />
            +91 93568 06025
          </a>
          <a
            href={`${basePath}/Anand_Sarolkar_2025.pdf`}
            download
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            <Download size={17} />
            Resume
          </a>
        </div>
      </div>

      <footer className="site-footer section-shell">
        <div>
          <span>ANAND SAROLKAR / 2026</span>
          <p>Designed as a journey. Built to stay fast.</p>
        </div>
        <a href="#tech">
          Back to signal
          <ArrowUpRight size={16} />
        </a>
      </footer>
    </section>
  );
}
