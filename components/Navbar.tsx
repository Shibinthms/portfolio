"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    // Active Section tracking
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.href.replace("#", ""));
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
      setActiveSection(targetId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0A0A0A] ${scrolled
          ? "py-4 border-b border-[#1F1F1F]/70 shadow-lg shadow-black/20"
          : "py-5 border-b border-[#1F1F1F]/30"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Name */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className="font-display text-xl font-extrabold tracking-widest text-[#F0E6D3] uppercase flex items-center gap-1 group"
        >
          SHIBIN THOMAS<span className="text-accent group-hover:scale-125 transition-transform">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`text-xs font-bold uppercase tracking-widest transition-colors relative py-2 ${activeSection === item.href.replace("#", "")
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {item.name}
                  {activeSection === item.href.replace("#", "") && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-[#1F1F1F]" />

          {/* CTA */}
          <div className="flex items-center gap-4">
            <a
              href="/resume.pdf"
              download="Shibin_Thomas_Resume.pdf"
              className="flex items-center gap-2 px-5 py-2.5 rounded-none bg-accent text-black font-bold text-xs uppercase tracking-widest border border-accent hover:bg-transparent hover:text-accent transition-all duration-300"
            >
              <Download size={12} />
              Resume
            </a>
          </div>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-none border border-[#1F1F1F] hover:bg-[#131313] hover:text-accent transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0A0A] border-t border-[#1F1F1F] absolute top-full left-0 right-0 shadow-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`text-sm font-bold uppercase tracking-wider block py-2 ${activeSection === item.href.replace("#", "")
                          ? "text-accent pl-2 border-l-2 border-accent"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="h-px bg-[#1F1F1F] w-full" />

              <a
                href="/resume.pdf"
                download="Shibin_Thomas_Resume.pdf"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-none bg-accent text-black font-bold text-sm uppercase tracking-widest border border-accent hover:bg-transparent hover:text-accent transition-all duration-300"
              >
                <Download size={14} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

