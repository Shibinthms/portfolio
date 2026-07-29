"use client";

import { experiences } from "@/data/experience";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#111111] relative overflow-hidden border-b border-[#2A2A2A]/40">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent text-xs font-bold uppercase tracking-widest mb-3"
          >
            — EXPERIENCE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            Work History &amp; Milestones
          </motion.h2>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-8 mt-12">
          {experiences.map((exp, idx) => {
            const isCurrent = exp.period.toLowerCase().includes("present");

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 md:p-10 rounded-none border border-[#2A2A2A] bg-[#1A1A1A] hover:border-accent/40 transition-all duration-300 group"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Metadata & Role Info */}
                  <div className="md:col-span-5 flex flex-col space-y-4">
                    {/* Period Indicator */}
                    <div className="flex items-center gap-2">
                      {/* Orange marker next to date */}
                      <span className={`w-1.5 h-1.5 bg-accent ${isCurrent ? "animate-pulse" : ""}`} />
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#8A8A8A]">
                        {exp.period}
                      </span>
                    </div>

                    {/* Job Title - Semi-bold sans-serif, not heavy display */}
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-[#F0E6D3] leading-tight">
                        {exp.role}
                      </h3>
                      {/* Company name - same size or slightly smaller, orange accent, medium weight */}
                      <span className="text-base font-medium text-accent mt-2 block tracking-wide">
                        {exp.company}
                      </span>
                    </div>

                    {/* Location */}
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A8A8A]">
                      {exp.location}
                    </span>
                  </div>

                  {/* Right Column: Bullets List */}
                  <div className="md:col-span-7">
                    <ul className="space-y-4">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="relative pl-5 text-sm text-[#C4C4C4] leading-[1.65] font-sans"
                        >
                          {/* Consistent bullet marker in muted gray */}
                          <span className="absolute left-0 top-[10px] w-2.5 h-px bg-[#8A8A8A]" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
