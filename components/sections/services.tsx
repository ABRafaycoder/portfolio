'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2, Globe, Smartphone, Layout, Server, PenTool,
  Palette, TrendingUp, Sparkles, Search, Share2, type LucideIcon,
} from 'lucide-react';
import Reveal from '../reveal';
import { services } from '@/lib/data';

const iconMap: Record<string, LucideIcon> = {
  Code2, Globe, Smartphone, Layout, Server, PenTool,
  Palette, TrendingUp, Sparkles, Search, Share2,
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const Icon = iconMap[service.icon] || Code2;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="card-luxury p-5 sm:p-6 group"
    >
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4 sm:mb-5 group-hover:border-accent/20 transition-colors duration-300">
        <Icon size={18} className="text-accent" />
      </div>
      <h3 className="font-display text-base font-semibold text-white mb-2 group-hover:text-accent transition-colors duration-300">
        {service.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{service.desc}</p>

      <span className="absolute top-6 right-6 text-xs text-white/[0.06] font-display font-bold">
        0{index + 1}
      </span>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative section-pad noise overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#E4B363]/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Services</span>
        </Reveal>

        <Reveal delay={0.1} className="mb-10 sm:mb-16">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-2xl text-balance">
            What I can{' '}
            <span className="text-gradient-gold">do for you</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
