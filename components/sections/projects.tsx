'use client';

import { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import Reveal from '../reveal';
import ProjectCover from '../project-cover';
import { projects } from '@/lib/data';

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group"
    >
      <div className="card-luxury overflow-hidden group/card">
        {/* Custom cover thumbnail */}
        <div className="project-thumb relative aspect-[16/10] overflow-hidden">
          <ProjectCover name={project.name} />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/10 transition-colors duration-500" />

          {/* Visit button on hover */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover/card:opacity-100 transition-all duration-500 translate-y-2 group-hover/card:translate-y-0">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white hover:bg-accent hover:text-[#09090B] transition-colors duration-300"
            >
              Visit Website
              <ArrowUpRight size={13} />
            </a>
          </div>

          {/* Project number */}
          <div className="absolute top-4 left-4 text-xs font-display font-semibold text-white/30">
            0{index + 1}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-white mb-2 group-hover/card:text-accent transition-colors duration-300">
            {project.name}
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-dim"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent link-underline"
          >
            Live Demo
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative section-pad noise overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#E4B363]/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Selected Work</span>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 sm:gap-4 mb-10 sm:mb-16">
          <Reveal delay={0.1}>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-xl text-balance">
              Web development{' '}
              <span className="text-gradient-gold">portfolio</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted text-xs sm:text-sm max-w-xs">
              Premium projects delivered to international clients. Click through to explore live.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
