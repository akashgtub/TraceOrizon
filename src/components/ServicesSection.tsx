"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  GitBranch,
  ServerCog,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { SERVICES } from "@/data/traceData";

const ICON_MAP = {
  BrainCircuit,
  ShieldCheck,
  GitBranch,
  ServerCog,
  Cloud,
  Terminal,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-[#D8BBAA]/60 bg-[#F5EBDD] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#710D28]">
              Capabilities Roadmap
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
              Services We Are Building Toward
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
              As TRACEORIZON matures, we intend to offer specialized engineering
              services across AI, security, and cloud infrastructure for
              organizations seeking dependable technical foundations.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#710D28] px-6 py-3 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#57091E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD]"
          >
            Make an Enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-lg border border-[#D8BBAA]/80 bg-[#FFF9F0] p-6 transition-all duration-200 hover:border-[#710D28]/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28]">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#292326]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292326]/75">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
