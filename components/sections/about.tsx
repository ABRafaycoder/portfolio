'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Reveal from '../reveal';
import { stats } from '@/lib/data';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [inView, value, count]);

  return (
    <span ref={ref} className="flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section-pad noise overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-[#E4B363]/[0.03] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-16">
          <div className="divider-gold" />
          <span className="eyebrow">About</span>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6 sm:mb-8 text-balance">
                Building digital products with{' '}
                <span className="text-gradient-gold">precision and intention</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-muted text-sm sm:text-base md:text-lg leading-[1.7] mb-4 sm:mb-5">
                I&apos;m a Software Engineering student at SZABIST University who lives at the
                intersection of code and design. As a Full Stack Developer, I build fast, scalable
                web and mobile applications. As a Graphic Designer, I craft visual identities that
                resonate.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="text-muted text-sm sm:text-base md:text-lg leading-[1.7]">
                Over the past few years I&apos;ve partnered with international clients — delivering
                13+ web projects and 100+ design projects. Every project is an opportunity to push
                the bar higher.
              </p>
            </Reveal>
          </div>

          {/* Right - Stats */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.2 + i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="card-luxury p-5 sm:p-6 md:p-8 h-full"
                  >
                    <div className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-muted">{stat.label}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.6}>
              <div className="card-luxury p-5 sm:p-6 md:p-8 mt-3 sm:mt-4 border-accent/10">
                <div className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1">
                  SZABIST University
                </div>
                <div className="text-sm text-muted">Software Engineering Student</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
