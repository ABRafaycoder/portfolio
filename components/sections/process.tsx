'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Reveal from '../reveal';
import { processSteps } from '@/lib/data';

function ProcessStep({ step, index }: { step: typeof processSteps[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="relative flex gap-4 sm:gap-6">
      {/* Left: number + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#18181B] border border-white/10 flex items-center justify-center font-display text-xs sm:text-sm font-semibold text-accent"
        >
          {String(index + 1).padStart(2, '0')}
        </motion.div>
        {/* Connector */}
        {index < processSteps.length - 1 && (
          <div className="w-px flex-1 bg-gradient-to-b from-white/10 to-transparent mt-2 mb-2" />
        )}
      </div>

      {/* Right: content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pb-8 sm:pb-12"
      >
        <h3 className="font-display text-base sm:text-lg font-semibold text-white mb-2">{step.title}</h3>
        <p className="text-sm text-muted leading-relaxed max-w-md">{step.desc}</p>
      </motion.div>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative section-pad noise overflow-hidden">
      <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-[#E4B363]/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Process</span>
        </Reveal>

        <Reveal delay={0.1} className="mb-10 sm:mb-16">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-2xl text-balance">
            From idea to{' '}
            <span className="text-gradient-gold">launch and beyond</span>
          </h2>
        </Reveal>

        <div className="max-w-2xl">
          {processSteps.map((step, i) => (
            <ProcessStep key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
