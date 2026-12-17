import React from "react";
import Image from "next/image";
import { EXPERTISE_ITEMS, NAV_ITEMS, PROJECTS } from "@/data/traceData";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#D8BBAA]/80 bg-[#F5EBDD] text-[#292326]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block" aria-label="TRACEORIZON Home">
              <Image
                src="/images/trace-logo.jpg"
                alt="TRACEORIZON"
                width={140}
                height={40}
                className="h-8 w-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="mt-4 text-sm font-semibold text-[#710D28]">
              Siliconic Vision. Engineering Excellence.
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#292326]/75">
              An emerging technology initiative focused on building intelligent,
              secure and scalable solutions.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#710D28]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#292326]/80 transition-colors hover:text-[#710D28]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#710D28]">
              Expertise
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPERTISE_ITEMS.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href="#expertise"
                    className="text-sm text-[#292326]/80 transition-colors hover:text-[#710D28]"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#710D28]">
              Projects
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href="#products"
                    className="text-sm text-[#292326]/80 transition-colors hover:text-[#710D28]"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D8BBAA]/70 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#292326]/75">
            &copy; {currentYear} TRACEORIZON. All rights reserved.
          </p>
          <p className="text-xs font-semibold tracking-wide text-[#710D28]">
            Engineering Beyond Boundaries.
          </p>
        </div>
      </div>
    </footer>
  );
}
