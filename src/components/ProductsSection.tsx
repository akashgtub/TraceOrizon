"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Cpu, Layers, ShieldCheck } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/traceData";

function ProjectIllustration({ id }: { id: string }) {
  if (id === "datasecure") {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#D8BBAA]/70 bg-[#F5EBDD]/70 p-6">
        <svg
          viewBox="0 0 280 110"
          className="h-full w-full max-w-[260px]"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="24"
            width="64"
            height="62"
            rx="6"
            fill="#FFF9F0"
            stroke="#710D28"
            strokeWidth="1.5"
          />
          <rect
            x="108"
            y="18"
            width="64"
            height="74"
            rx="6"
            fill="#710D28"
          />
          <rect
            x="200"
            y="24"
            width="64"
            height="62"
            rx="6"
            fill="#FFF9F0"
            stroke="#C69A50"
            strokeWidth="1.5"
          />
          <line
            x1="80"
            y1="55"
            x2="108"
            y2="55"
            stroke="#710D28"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <line
            x1="172"
            y1="55"
            x2="200"
            y2="55"
            stroke="#C69A50"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text
            x="48"
            y="59"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#292326"
          >
            Deps
          </text>
          <text
            x="140"
            y="59"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#FFF9F0"
          >
            SBOM
          </text>
          <text
            x="232"
            y="59"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#292326"
          >
            CI/CD
          </text>
        </svg>
        <ShieldCheck
          className="absolute right-4 top-4 h-4 w-4 text-[#710D28]/60"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (id === "architectiq") {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#D8BBAA]/70 bg-[#F5EBDD]/70 p-6">
        <svg
          viewBox="0 0 280 110"
          className="h-full w-full max-w-[260px]"
          aria-hidden="true"
        >
          <rect
            x="22"
            y="16"
            width="236"
            height="78"
            rx="6"
            fill="#FFF9F0"
            stroke="#D8BBAA"
            strokeWidth="1.5"
          />
          <rect x="38" y="30" width="58" height="22" rx="4" fill="#710D28" />
          <rect
            x="111"
            y="30"
            width="58"
            height="22"
            rx="4"
            fill="#C69A50"
            fillOpacity="0.25"
            stroke="#C69A50"
            strokeWidth="1.2"
          />
          <rect
            x="184"
            y="30"
            width="58"
            height="22"
            rx="4"
            fill="#F5EBDD"
            stroke="#710D28"
            strokeWidth="1.2"
          />
          <rect
            x="68"
            y="64"
            width="144"
            height="18"
            rx="4"
            fill="#292326"
            fillOpacity="0.06"
          />
          <line
            x1="67"
            y1="52"
            x2="96"
            y2="64"
            stroke="#710D28"
            strokeWidth="1.2"
          />
          <line
            x1="140"
            y1="52"
            x2="140"
            y2="64"
            stroke="#C69A50"
            strokeWidth="1.2"
          />
          <line
            x1="213"
            y1="52"
            x2="184"
            y2="64"
            stroke="#710D28"
            strokeWidth="1.2"
          />
        </svg>
        <Layers
          className="absolute right-4 top-4 h-4 w-4 text-[#710D28]/60"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#D8BBAA]/70 bg-[#F5EBDD]/70 p-6">
      <svg
        viewBox="0 0 280 110"
        className="h-full w-full max-w-[260px]"
        aria-hidden="true"
      >
        <circle
          cx="70"
          cy="55"
          r="26"
          fill="#FFF9F0"
          stroke="#710D28"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="55" r="28" fill="#710D28" />
        <circle
          cx="210"
          cy="55"
          r="26"
          fill="#FFF9F0"
          stroke="#C69A50"
          strokeWidth="1.5"
        />
        <line
          x1="96"
          y1="55"
          x2="112"
          y2="55"
          stroke="#710D28"
          strokeWidth="1.5"
        />
        <line
          x1="168"
          y1="55"
          x2="184"
          y2="55"
          stroke="#C69A50"
          strokeWidth="1.5"
        />
        <text
          x="70"
          y="58"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#292326"
        >
          Vision
        </text>
        <text
          x="140"
          y="58"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#FFF9F0"
        >
          RAG
        </text>
        <text
          x="210"
          y="58"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#292326"
        >
          Alerts
        </text>
      </svg>
      <Cpu
        className="absolute right-4 top-4 h-4 w-4 text-[#710D28]/60"
        aria-hidden="true"
      />
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex flex-col overflow-hidden rounded-lg border border-[#D8BBAA]/80 bg-[#FFF9F0] transition-all duration-200 hover:border-[#710D28]/45 hover:shadow-[0_10px_28px_rgba(113,13,40,0.06)]"
    >
      <ProjectIllustration id={project.id} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-sm bg-[#710D28]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#710D28]">
            {project.classification}
          </span>
          <span className="text-xs font-medium text-[#C69A50]">
            {project.category}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-[#292326]">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#292326]/80">
          {project.description}
        </p>

        {/* Technology Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#D8BBAA]/80 bg-[#F5EBDD]/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#292326]/85"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable Project Details */}
        {expanded && (
          <div className="mt-5 border-t border-[#D8BBAA]/60 pt-4 text-sm text-[#292326]/80">
            <p className="leading-relaxed">{project.extendedDetails}</p>
            <ul className="mt-3 space-y-1.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-xs">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#710D28]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#710D28] transition-colors hover:text-[#57091E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28] rounded-sm"
          >
            {expanded ? (
              <>
                Hide Technical Details
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                View Technical Details
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductsSection() {
  return (
    <section
      id="products"
      className="border-t border-[#D8BBAA]/60 bg-[#FFF9F0] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#710D28]">
              Engineering Showcase
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
              Engineering Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
              Active engineering initiatives exploring software supply-chain
              security, AI-assisted infrastructure simulation, and applied
              artificial intelligence. These are engineering projects rather
              than commercial products.
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
