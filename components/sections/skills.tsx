'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Reveal from '../reveal';
import { skills } from '@/lib/data';

/* Marquee slider for language/tech lists */
function MarqueeSlider({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Duplicate items for seamless loop
  const loop = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 -mx-1">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#09090B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#09090B] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-2.5 w-max"
        animate={mounted ? { x: reverse ? ['0%', '-50%'] : ['-50%', '0%'] } : {}}
        transition={{
          duration: items.length * 2.5,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex-shrink-0 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-medium text-muted whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function SkillCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <Reveal delay={index * 0.1}>
      <div ref={ref} className="card-luxury p-5 md:p-7 h-full group">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-base md:text-lg font-semibold text-white">
            {category.label}
          </h3>
          <span className="text-xs text-dim font-medium">{category.count} skills</span>
        </div>

        {/* Progress line */}
        <div className="relative h-px w-full bg-white/5 mb-5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '100%' } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-accent/30"
          />
        </div>

        {/* Marquee slider */}
        <MarqueeSlider items={category.items} reverse={index % 2 === 1} />
      </div>
    </Reveal>
  );
}

const categories = [
  { key: 'web', label: 'Web Development', count: skills.web.length, items: skills.web },
  { key: 'app', label: 'App Development', count: skills.app.length, items: skills.app },
  { key: 'design', label: 'Graphic Design', count: skills.design.length, items: skills.design },
  { key: 'marketing', label: 'Digital Marketing', count: skills.marketing.length, items: skills.marketing },
];

export default function Skills() {
  return (
    <section id="skills" className="relative section-pad noise overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#E4B363]/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Skills</span>
        </Reveal>

        <Reveal delay={0.1} className="mb-12 md:mb-16">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-2xl text-balance">
            A versatile toolkit for{' '}
            <span className="text-gradient-gold">building and designing</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {categories.map((cat, i) => (
            <SkillCard key={cat.key} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
