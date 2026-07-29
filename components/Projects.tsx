"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectItem } from "@/types";
import { ExternalLink, Info, X } from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-[#1F1F1F]/40">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent text-xs font-bold uppercase tracking-widest mb-3"
          >
            — FEATURED WORK
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            Featured Projects &amp; Demos
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col h-full rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent/40 transition-all duration-300 group"
            >
              {/* Header Visual accent bar */}
              <div className="h-1 bg-accent opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow text-left">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] text-accent font-bold text-[10px] tracking-wider uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold uppercase text-[#F0E6D3] mb-3 group-hover:text-accent transition-colors leading-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#E5E5E5] leading-relaxed mb-6 flex-grow line-clamp-3 font-sans">
                  {project.description}
                </p>

                {/* Action Links */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1F1F1F]/60">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors cursor-pointer"
                  >
                    <Info size={14} className="text-accent" />
                    Details
                  </button>

                  {/* <div className="flex items-center gap-3">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
                      title="Source Code"
                    >
                      <Github size={15} />
                    </a>
                    {project.links.live && project.links.live !== "#" && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
                        title="Live Demo"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div> */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal Box - Editorial styling, sharp corners, charcoal colors */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-xl rounded-none border border-[#1F1F1F] bg-[#131313] p-8 shadow-2xl z-10 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 rounded-none border border-[#1F1F1F] hover:bg-[#0A0A0A] text-muted-foreground hover:text-[#F0E6D3] transition-colors cursor-pointer"
                aria-label="Close details modal"
              >
                <X size={16} />
              </button>

              {/* Title & Badge */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-none border border-accent/20 bg-accent/10 text-accent font-bold text-[10px] tracking-wider uppercase mb-3">
                  Project Detail
                </span>
                <h3 className="font-display text-2xl font-black uppercase text-[#F0E6D3]">
                  {activeProject.title}
                </h3>
              </div>

              {/* Details Content */}
              <div className="space-y-5 text-sm text-[#E5E5E5] leading-relaxed font-sans mb-8">
                <p>{activeProject.description}</p>
                <p>
                  Built with high performance and accessibility in mind, prioritizing
                  responsive performance, smooth interactive transitions, and reusable component libraries.
                  API communication is fully typed and structured.
                </p>
                <div>
                  <h4 className="font-bold text-[#F0E6D3] mb-3 text-xs uppercase tracking-wider">
                    Technologies Utilized
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] text-[#E5E5E5] font-semibold text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links Footer */}
              {/* <div className="flex items-center gap-4 pt-6 border-t border-[#1F1F1F]">
                <a
                  href={activeProject.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:bg-[#1F1F1F] text-[#F0E6D3] font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  <Github size={16} />
                  Source Code
                </a>
                {activeProject.links.live && activeProject.links.live !== "#" && (
                  <a
                    href={activeProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-none bg-accent text-black font-extrabold text-xs uppercase tracking-widest border border-accent hover:bg-transparent hover:text-accent transition-all duration-300"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div> */}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
