"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const elem = document.getElementById("projects");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const elem = document.getElementById("contact");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start pt-24 pb-16 bg-[#0A0A0A] overflow-hidden"
    >
      {/* Background texture with low opacity & desaturated filter */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero_bg.png')",
            opacity: 0.12,
            filter: "grayscale(100%) contrast(120%) brightness(40%)",
          }}
        />
        {/* Dark gradient fade-out at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]" />
      </div>

      <div className="max-w-6xl w-full mx-auto px-6 relative z-10 flex flex-col justify-center items-start text-left">
        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent text-xs md:text-sm font-bold uppercase tracking-widest mb-6"
        >
          — PORTFOLIO ·
        </motion.div>

        {/* Giant Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.95] tracking-tight mb-8 text-[#F0E6D3] max-w-5xl"
        >
          Designing &amp; Building
          <span className="block text-accent mt-2">Premium Web Apps</span>
        </motion.h1>

        {/* Short Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[550px] text-base md:text-lg text-body-text mb-10 leading-relaxed font-sans"
        >
          Frontend &amp; Full-Stack Developer specializing in high-performance React &amp;
          Next.js applications, TypeScript, and Java Spring Boot backend integrations. Focused
          on clean architectures and premium user experiences.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            onClick={handleScrollToProjects}
            className="px-8 py-4 rounded-none bg-accent text-black font-extrabold text-xs uppercase tracking-widest border border-accent hover:bg-transparent hover:text-accent transition-all duration-300 shadow-lg shadow-accent/10"
          >
            Explore Projects
          </button>
        </motion.div>
      </div>

      {/* Floating Pill-shaped Secondary CTA anchored bottom-right of the hero viewport */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute bottom-10 right-6 md:right-12 z-20"
      >
        <button
          onClick={handleScrollToContact}
          className="flex items-center gap-3 px-6 py-3.5 rounded-full border border-[#F0E6D3] bg-[#0A0A0A] text-[#F0E6D3] font-bold text-xs uppercase tracking-widest hover:bg-[#F0E6D3] hover:text-[#0A0A0A] transition-all duration-300"
        >
          Get In Touch <span className="text-sm">→</span>
        </button>
      </motion.div>
    </section>
  );
}

