"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Code, Handshake, Sparkles } from "lucide-react";

const CULTURE_PILLARS = [
  {
    title: "Engineering Culture",
    description:
      "First-principles thinking, clean architecture, and a commitment to building systems that last.",
    icon: Code,
  },
  {
    title: "Learning & Growth",
    description:
      "Continuous exploration of emerging AI, security, and cloud-native engineering practices.",
    icon: BookOpen,
  },
  {
    title: "Innovation-Driven Environment",
    description:
      "Space to prototype, test assumptions, and turn thoughtful research into practical software.",
    icon: Sparkles,
  },
  {
    title: "Future Collaboration",
    description:
      "Open to connecting with engineers, researchers, and builders who share our engineering standards.",
    icon: Handshake,
  },
];

export function CareersSection() {
  return (
    <section
      id="careers"
      className="border-t border-[#D8BBAA]/60 bg-[#F5EBDD] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#710D28]">
            Careers & Collaboration
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
            Build With Purpose
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
            We value curiosity, engineering discipline, and thoughtful
            collaboration.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CULTURE_PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-lg border border-[#D8BBAA]/80 bg-[#FFF9F0] p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28]">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#292326]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292326]/75">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-[#710D28]/25 bg-[#FFF9F0] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#710D28]">
              Openings Status
            </p>
            <p className="mt-1 text-base font-medium text-[#292326]">
              We are building something meaningful. Stay connected for future
              opportunities.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-md border border-[#710D28] px-5 py-2.5 text-sm font-semibold text-[#710D28] transition-colors hover:bg-[#710D28] hover:text-[#FFF9F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28]"
          >
            Stay Connected
          </a>
        </motion.div>
      </div>
    </section>
  );
}
