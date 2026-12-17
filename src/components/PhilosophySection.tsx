"use client";

import React from "react";
import { motion } from "framer-motion";
import { LIFECYCLE_STAGES } from "@/data/traceData";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-t border-[#D8BBAA]/60 bg-[#FFF9F0] py-20 sm:py-24"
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
            Engineering Methodology
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
            The TRACEORIZON Engineering Lifecycle
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
            A structured, security-conscious progression from initial problem
            discovery to resilient deployment and continuous evolution.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#D8BBAA]"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {LIFECYCLE_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-md border border-[#710D28]/25 bg-[#F5EBDD] font-mono text-sm font-bold text-[#710D28]">
                  {stage.step}
                </div>
                <h3 className="text-base font-bold text-[#292326]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292326]/75">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
