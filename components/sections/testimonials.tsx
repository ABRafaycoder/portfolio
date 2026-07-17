'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Reveal from '../reveal';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 7000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="relative section-pad noise overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#E4B363]/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Testimonials</span>
        </Reveal>

        <Reveal delay={0.1} className="mb-10 sm:mb-16">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-2xl text-balance">
            What clients{' '}
            <span className="text-gradient-gold">say about me</span>
          </h2>
        </Reveal>

        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px] sm:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="card-luxury p-6 sm:p-8 md:p-12"
              >
                <Quote size={26} className="text-accent/30 mb-4 sm:mb-6" />

                <p className="text-base sm:text-lg md:text-xl text-white/90 leading-[1.6] mb-6 sm:mb-8 font-display font-medium text-balance">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-white/5">
                  <div>
                    <div className="font-display font-semibold text-white">
                      {testimonials[current].name}
                    </div>
                    <div className="text-sm text-muted">{testimonials[current].role}</div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-accent text-accent" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === current ? 'w-8 bg-accent' : 'w-1.5 bg-white/15'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
