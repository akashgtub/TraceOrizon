"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  BrainCircuit,
  CloudCog,
  Code2,
  LockKeyhole,
  PackageCheck,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { EXPERTISE_ITEMS } from "@/data/traceData";

const ICON_MAP = {
  BrainCircuit,
  ShieldAlert,
  LockKeyhole,
  Workflow,
  CloudCog,
  Code2,
  PackageCheck,
  Bot,
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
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
            Technical Focus
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
            Areas of Expertise
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
            Core engineering domains where we focus our research, tooling, and
            systems development.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-lg border border-[#D8BBAA]/80 bg-[#FFF9F0] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#710D28]/45 hover:shadow-[0_8px_24px_rgba(113,13,40,0.06)]"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28] transition-colors group-hover:bg-[#710D28] group-hover:text-[#FFF9F0]">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold leading-snug text-[#292326]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#292326]/75">
                    {item.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-5 h-0.5 w-8 rounded-full bg-[#C69A50]/60 transition-all duration-200 group-hover:w-12 group-hover:bg-[#710D28]"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
