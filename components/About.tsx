"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#131313] relative overflow-hidden border-b border-[#1F1F1F]/40">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent text-xs font-bold uppercase tracking-widest mb-3"
          >
            — ABOUT ME
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            The Developer Behind The Code
          </motion.h2>
        </div>

        {/* Content */}
        <div className="max-w-3xl border-l-2 border-accent/40 pl-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base md:text-lg text-[#E5E5E5] leading-relaxed font-sans mb-6"
          >
            Results-driven Frontend Developer with hands-on experience building
            scalable web applications using React.js, Next.js, and modern JavaScript
            (ES6+). Proficient in component-based architecture, responsive design,
            state management, and frontend performance optimization.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base md:text-lg text-[#E5E5E5] leading-relaxed font-sans"
          >
            Experienced in TypeScript, REST API integration, web accessibility
            (WCAG) standards, and UI/UX best practices. Also skilled in backend
            development using Spring Boot, Java, and Hibernate, making it easy to
            bridge the gap between UI design and database layers.
          </motion.p>
        </div>
      </div>
    </section>
  );
}