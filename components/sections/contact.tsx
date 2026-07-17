'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import Reveal from '../reveal';
import { personalInfo } from '@/lib/data';

export default function Contact() {

  const contactItems = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:+${personalInfo.phone}` },
    { icon: MessageCircle, label: 'WhatsApp', value: personalInfo.whatsapp, href: `https://wa.me/92${personalInfo.whatsapp.replace(/^0/, '')}` },
    { icon: Github, label: 'GitHub', value: 'ABRafaycoder', href: personalInfo.socials.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'abrafay0', href: personalInfo.socials.linkedin },
  ];

  return (
    <section id="contact" className="relative section-pad noise overflow-hidden">

      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#E4B363]/[0.04] blur-[120px] pointer-events-none" />

      <div className="container-lux relative z-10">

        <Reveal className="flex items-center gap-4 mb-6">
          <div className="divider-gold" />
          <span className="eyebrow">Contact</span>
        </Reveal>


        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-10 sm:mb-16">

          <Reveal delay={0.1}>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] max-w-xl text-balance">
              Let&apos;s build{' '}
              <span className="text-gradient-gold">something great</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-muted text-xs sm:text-sm max-w-xs">
              Open to new projects, collaborations, and opportunities.
            </p>
          </Reveal>

        </div>


        <div className="max-w-2xl">

          <Reveal delay={0.15}>
            <p className="text-muted text-sm sm:text-base leading-[1.7] mb-6 sm:mb-8">
              Have a project in mind or just want to say hi? I&apos;m always open to discussing
              new opportunities, creative ideas, and collaborations.
            </p>
          </Reveal>


          <Reveal delay={0.25}>
            <div className="space-y-3">

              {contactItems.map((item) => (

                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="flex items-center gap-4 p-4 rounded-xl card-luxury group"
                >

                  <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center group-hover:border-accent/20 transition-colors">
                    <item.icon size={17} className="text-accent" />
                  </div>


                  <div className="flex-1">
                    <div className="text-xs text-dim">
                      {item.label}
                    </div>

                    <div className="text-sm text-white font-medium">
                      {item.value}
                    </div>
                  </div>


                  <ArrowUpRight 
                    size={14} 
                    className="text-dim group-hover:text-accent transition-colors" 
                  />

                </motion.a>

              ))}

            </div>
          </Reveal>

        </div>

      </div>

    </section>
  );
}