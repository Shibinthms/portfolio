"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#1F1F1F] bg-[#131313] py-12 text-left">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8">
          {/* Logo / Name */}
          <div>
            <span className="font-display text-xl font-black tracking-widest text-[#F0E6D3] uppercase">
              SHIBIN THOMAS<span className="text-accent">.</span>
            </span>
            <p className="text-xs text-muted-foreground mt-2 max-w-xs font-sans leading-relaxed">
              Frontend/Full-Stack Developer focused on building clean, high-performance, and accessible web experiences.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider text-muted-foreground justify-start md:justify-center">
            <a href="#home" className="hover:text-accent transition-colors">Home</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-start md:justify-end gap-4">
            <a
              href="https://github.com/shibinthomas405"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/shibinthomas"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:shibinthomas405@gmail.com"
              className="p-2 rounded-none border border-[#1F1F1F] bg-[#0A0A0A] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
              aria-label="Email Shibin"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="h-px bg-[#1F1F1F] w-full mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-sans">
          <p>&copy; {currentYear} Shibin Thomas. All rights reserved.</p>

        </div>
      </div>

      {/* Scroll to Top Button - sharp corners, orange accent background, black icon */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-3.5 rounded-none bg-accent text-black shadow-lg shadow-accent/25 hover:bg-transparent hover:text-accent border border-accent transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
