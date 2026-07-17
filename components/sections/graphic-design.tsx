'use client';

import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, Eye } from 'lucide-react';
import Reveal from '../reveal';
import { personalInfo } from '@/lib/data';

export default function GraphicDesign() {
  return (
    <section className="relative section-pad noise overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-[#E4B363]/[0.04] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">
        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Graphic Design</span>
        </Reveal>

        <Reveal delay={0.1} className="mb-10 sm:mb-16">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-2xl text-balance">
            100+ designs.{' '}
            <span className="text-gradient-gold">One identity.</span>
          </h2>
        </Reveal>

        {/* Single portfolio card */}
        <Reveal delay={0.2}>
          <div className="max-w-2xl mx-auto">
            <a
              href="https://quiet-forest-568.linkyhost.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card-luxury overflow-hidden"
              >
                {/* Cover preview */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                  {/* Premium gradient cover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1e] via-[#18181B] to-[#0F0F12]" />

                  {/* Background Image */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "url('https://wearebluegrass.com/wp-content/uploads/2024/05/importance-of-graphic-design-services-in-digital-marketing-2.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                  />

                  {/* Center content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass flex items-center justify-center mb-4 sm:mb-6"
                    >
                      <FileText size={26} className="text-accent" />
                    </motion.div>

                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-2">
                      Graphic Design Portfolio
                    </h3>

                    <p className="text-xs sm:text-sm text-muted max-w-md">
                      A curated collection of 100+ design projects — logos, branding, social media, and print work.
                    </p>

                    {/* Preview hint */}
                    <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass text-xs text-muted group-hover:text-accent transition-colors duration-300">
                      <Eye size={13} />
                      Click to view PDF
                      <ArrowUpRight
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>

                  {/* Subtle shimmer on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
              </motion.div>
            </a>

            {/* Behance button */}
            <div className="flex justify-center mt-6">
              <a
                href={personalInfo.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                View on Behance
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}