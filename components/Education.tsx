"use client";

import { educations } from "@/data/education";
import { languages } from "@/data/languages";
import { GraduationCap, Award, Globe2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#131313] relative overflow-hidden border-b border-[#1F1F1F]/40">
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
            — EDUCATION &amp; LANGUAGES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            Academic Foundation &amp; Languages
          </motion.h2>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          {/* Education Timeline (Left Side - 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold font-display uppercase tracking-wider mb-6 flex items-center gap-2 text-[#F0E6D3]">
              <GraduationCap size={20} className="text-accent" />
              Academic Degrees
            </h3>

            <div className="relative border-l border-[#1F1F1F] ml-3 pl-6 space-y-8">
              {educations
                .filter((edu) => !edu.degree.startsWith("Certification"))
                .map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative"
                  >
                    {/* Bullet marker - sharp square */}
                    <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-none border border-accent bg-[#131313]">
                      <span className="h-1.5 w-1.5 rounded-none bg-accent" />
                    </span>

                    <div>
                      <h4 className="font-display text-lg font-bold text-[#F0E6D3] mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">
                        {edu.institution}
                      </p>
                      <span className="inline-block px-3 py-1 rounded-none bg-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider text-muted-foreground border border-[#1F1F1F]">
                        {edu.detail}
                      </span>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>

          {/* Certifications & Languages (Right Side - 5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            {/* Certifications Card */}
            <div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wider mb-6 flex items-center gap-2 text-[#F0E6D3]">
                <Award size={20} className="text-accent" />
                Certifications
              </h3>

              <div className="space-y-4">
                {educations
                  .filter((edu) => edu.degree.startsWith("Certification"))
                  .map((edu, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="p-5 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent/30 transition-all flex items-start gap-4 group"
                    >
                      <div className="p-2 rounded-none bg-accent/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
                        <Award size={20} />
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-bold text-[#F0E6D3] leading-snug mb-1 group-hover:text-accent transition-colors">
                          {edu.degree.replace("Certification: ", "")}
                        </h4>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">{edu.institution}</p>
                        <span className="inline-block px-2 py-0.5 rounded-none bg-[#131313] text-[9px] font-extrabold text-accent border border-[#1F1F1F] uppercase tracking-wider">
                          {edu.detail}
                        </span>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Languages Card */}
            <div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wider mb-6 flex items-center gap-2 text-[#F0E6D3]">
                <Globe2 size={20} className="text-accent" />
                Languages
              </h3>

              <div className="p-6 rounded-none border border-[#1F1F1F] bg-[#0A0A0A]">
                <div className="flex flex-wrap gap-3">
                  {languages.map((lang, idx) => (
                    <motion.div
                      key={lang.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-none border border-[#1F1F1F] bg-[#131313] text-xs font-bold uppercase tracking-wider hover:border-accent/40 transition-all cursor-default"
                    >
                      <span className="text-[#F0E6D3]">{lang.name}</span>
                      <span className="px-1.5 py-0.5 rounded-none bg-accent/10 border border-accent/20 text-accent text-[9px] font-extrabold">
                        {lang.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
