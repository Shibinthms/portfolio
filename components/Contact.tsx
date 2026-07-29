"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-[#1F1F1F]/40">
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
            — CONTACT ME
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F0E6D3] leading-none"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-lg text-sm text-[#C4C4C4] leading-relaxed font-sans"
          >
            Interested in working together or have a question? Feel free to reach out
            through any of the channels below.
          </motion.p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Phone */}
          <motion.a
            href="tel:+919061807855"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group flex flex-col items-start gap-5 p-8 rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent/40 transition-all duration-300"
          >
            <div className="p-3 rounded-none bg-accent/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
              <Phone size={22} />
            </div>
            <div>
              <span className="text-[10px] text-[#8A8A8A] block uppercase tracking-widest font-extrabold mb-2">
                Phone
              </span>
              <span className="text-lg font-semibold text-[#F0E6D3] group-hover:text-accent transition-colors duration-300">
                +91 9061807855
              </span>
            </div>
          </motion.a>

          {/* Email */}
          <motion.a
            href="mailto:shibinthomas405@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group flex flex-col items-start gap-5 p-8 rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent/40 transition-all duration-300"
          >
            <div className="p-3 rounded-none bg-accent/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
              <Mail size={22} />
            </div>
            <div>
              <span className="text-[10px] text-[#8A8A8A] block uppercase tracking-widest font-extrabold mb-2">
                Email
              </span>
              <span className="text-lg font-semibold text-[#F0E6D3] group-hover:text-accent transition-colors duration-300 break-all">
                shibinthomas405@gmail.com
              </span>
            </div>
          </motion.a>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group flex flex-col items-start gap-5 p-8 rounded-none border border-[#1F1F1F] bg-[#131313]"
          >
            <div className="p-3 rounded-none bg-accent/10 text-accent">
              <MapPin size={22} />
            </div>
            <div>
              <span className="text-[10px] text-[#8A8A8A] block uppercase tracking-widest font-extrabold mb-2">
                Location
              </span>
              <span className="text-lg font-semibold text-[#F0E6D3]">
                Kerala, India
              </span>
            </div>
          </motion.div>
        </div>

        {/* Social Links Row */}
        {/* <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-[#1F1F1F] flex items-center gap-6"
        >
          <span className="text-[10px] text-[#8A8A8A] font-extrabold uppercase tracking-widest">
            Find me on
          </span>
          <a
            href="https://github.com/shibinthomas405"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/shibinthomas"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-none border border-[#1F1F1F] bg-[#131313] hover:border-accent hover:text-accent transition-colors text-muted-foreground"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
        </motion.div> */}
      </div>
    </section>
  );
}
