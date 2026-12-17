"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Compass, Eye, Target } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/traceData";

export function AboutSection() {
  return (
    <section
      id="about"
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
            About TRACEORIZON
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
            Engineering with Purpose and Discipline
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292326]/80 sm:text-lg">
            {ABOUT_CONTENT.whoWeAre}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Who We Are */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/60 p-7"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#292326]">Who We Are</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#292326]/80">
              {ABOUT_CONTENT.whoWeAre}
            </p>
          </motion.div>

          {/* Our Vision */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/60 p-7"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28]">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#292326]">Our Vision</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#292326]/80">
              {ABOUT_CONTENT.vision}
            </p>
          </motion.div>

          {/* Our Mission */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/60 p-7"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#292326]">Our Mission</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#292326]/80">
              {ABOUT_CONTENT.mission}
            </p>
          </motion.div>
        </div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/40 p-7 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#292326]">Our Values</h3>
              <p className="mt-1 text-sm text-[#292326]/75">
                Principles that guide every architecture decision and line of code.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-3">
              {ABOUT_CONTENT.values.map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#292326]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#710D28]"
                    aria-hidden="true"
                  />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
