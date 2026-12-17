"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Layers, ShieldCheck } from "lucide-react";
import { HERO_FEATURES } from "@/data/traceData";

const ICON_MAP = {
  Cpu,
  ShieldCheck,
  Layers,
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F5EBDD] pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle architectural grid & geometric accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #710D28 1px, transparent 1px), linear-gradient(to bottom, #710D28 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/2 translate-x-1/2 h-96 w-[44rem] rounded-full bg-[#C69A50]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8BBAA] bg-[#FFF9F0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#710D28]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#C69A50]"
            />
            Engineering Beyond Boundaries.
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#292326] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            Think Beyond Limits.
            <br />
            <span className="text-[#710D28]">Engineer What Matters.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#292326]/85 sm:text-lg sm:leading-relaxed">
            TRACEORIZON is an emerging technology initiative focused on building
            intelligent, secure and scalable solutions. Guided by our philosophy
            of{" "}
            <span className="font-semibold text-[#710D28]">
              Siliconic Vision. Engineering Excellence.
            </span>
            , we turn meaningful ideas into real-world technology.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#products"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#710D28] px-7 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow-sm transition-all duration-200 hover:bg-[#57091E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD]"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-md border border-[#710D28]/35 bg-[#FFF9F0] px-7 py-3.5 text-sm font-semibold text-[#710D28] transition-all duration-200 hover:border-[#710D28] hover:bg-[#710D28]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD]"
            >
              Discover TRACEORIZON
            </a>
          </div>
        </motion.div>

        {/* Three Compact Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3"
        >
          {HERO_FEATURES.map((feature) => {
            const IconComponent = ICON_MAP[feature.icon];
            return (
              <div
                key={feature.id}
                className="group rounded-lg border border-[#D8BBAA]/80 bg-[#FFF9F0] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#710D28]/40 hover:shadow-[0_8px_24px_rgba(113,13,40,0.06)]"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#710D28]/10 text-[#710D28] transition-colors group-hover:bg-[#710D28] group-hover:text-[#FFF9F0]">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-[#292326]">
                  {feature.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292326]/75">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
