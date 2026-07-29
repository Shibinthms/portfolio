"use client";

import { skillCategories } from "@/data/skills";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#131313] relative overflow-hidden border-b border-[#1F1F1F]/40">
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
            — MY SKILLS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            Tech Stack &amp; Specialities
          </motion.h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="p-8 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] shadow-sm hover:border-accent/30 transition-all duration-300 group"
            >
              <h3 className="font-display text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2 text-[#F0E6D3] group-hover:text-accent transition-colors">
                <span className="w-1 h-5 rounded-none bg-accent" />
                {category.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: (catIdx * 0.1) + (skillIdx * 0.04),
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent/40 text-[#E5E5E5] hover:text-accent font-medium text-xs uppercase tracking-wider transition-all cursor-default"
                  >
                    <Check size={12} className="text-accent" />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
