'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '@/lib/data';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="relative noise overflow-hidden border-t border-white/[0.04]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-[#E4B363]/[0.03] blur-[100px] pointer-events-none" />

      <div className="container-lux relative z-10 px-5 sm:px-6 md:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-12 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="block mb-4 sm:mb-5">
              <span className="font-display text-lg sm:text-xl font-semibold text-white">Abdul Rafay </span>
              <span className="font-display text-lg sm:text-xl font-semibold text-accent">Rizwan</span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-sm mb-5 sm:mb-6">
              Full Stack Developer, App Developer, and Graphic Designer crafting premium digital
              experiences for clients worldwide.
            </p>
            <div className="flex gap-2 sm:gap-2.5">
              {[
                { icon: Github, href: personalInfo.socials.github, label: 'GitHub' },
                { icon: Linkedin, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted hover:text-accent transition-colors duration-300"
                >
                  <s.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted hover:text-accent transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-semibold text-white mb-4">Get in touch</h4>
            <div className="space-y-2 sm:space-y-2.5">
              <a href={`mailto:${personalInfo.email}`} className="block text-sm text-muted hover:text-accent transition-colors duration-300">
                {personalInfo.email}
              </a>
              <a href={`tel:+${personalInfo.phone}`} className="block text-sm text-muted hover:text-accent transition-colors duration-300">
                {personalInfo.phone}
              </a>
              <a
                href={personalInfo.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors duration-300"
              >
                Behance Portfolio
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 sm:pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-dim">
            © {new Date().getFullYear()} Abdul Rafay Rizwan. All rights reserved.
          </p>
          <p className="text-xs text-dim">
            Built with Next.js, TypeScript & Framer Motion
          </p>
        </div>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full btn-gold justify-center z-40"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
