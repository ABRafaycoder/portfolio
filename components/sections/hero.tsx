'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '@/lib/data';
import Magnetic from '../magnetic';

const roles = personalInfo.titles;

function useTyping() {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    const speed = deleting ? 35 : 80;
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000);
        }
      } else {
        setText(current.substring(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIdx((p) => (p + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return text;
}

export default function Hero() {
  const typed = useTyping();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: MouseEvent) => {
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#09090B]" />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(228, 179, 99, 0.06), transparent 70%)',
        }}
      />

      {/* Parallax orbs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: parallax.x, y: parallax.y }}
        className="absolute top-1/4 left-10 w-64 h-64 rounded-full bg-[#E4B363]/[0.04] blur-[100px]"
      />
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: -parallax.x, y: -parallax.y }}
        className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full bg-white/[0.02] blur-[120px]"
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-lux px-5 sm:px-6 text-center pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full glass mb-8 sm:mb-10"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="text-xs text-muted tracking-wide">Available for new projects</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-6"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name with reveal mask */}
        <h1 className="font-display font-bold text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] mb-5 sm:mb-6 text-balance">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block text-white"
            >
              Abdul Rafay
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block text-gradient-gold"
            >
              Rizwan
            </motion.span>
          </span>
        </h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-7 mb-6 sm:mb-8 flex items-center justify-center"
        >
          <span className="font-display text-base sm:text-lg md:text-xl font-medium text-accent typing-cursor">
            {typed}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-muted text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-10 sm:mb-12 leading-relaxed text-balance px-2 sm:px-0"
        >
          {personalInfo.education}. Crafting premium digital experiences for international clients —
          13+ web projects and 100+ designs shipped worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12 sm:mb-14"
        >
          <Magnetic strength={0.3}>
            <a href="#projects" className="btn-gold">
              View Projects
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </Magnetic>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center justify-center gap-2.5 sm:gap-3"
        >
          {[
            { icon: Github, href: personalInfo.socials.github, label: 'GitHub' },
            { icon: Linkedin, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
          ].map((s) => (
            <Magnetic key={s.label} strength={0.4}>
              <motion.a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted hover:text-accent transition-colors duration-300"
              >
                <s.icon size={16} />
              </motion.a>
            </Magnetic>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator - hidden on small screens to save space */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] text-dim tracking-[0.3em] uppercase">Scroll</span>
        <div className="relative w-5 h-9 rounded-full border border-white/10 overflow-hidden flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-accent"
          />
        </div>
        <ArrowDown size={12} className="text-dim" />
      </motion.div>
    </section>
  );
}
