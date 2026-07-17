import type { Metadata } from 'next';
import { JsonLd } from '@/lib/json-ld';
import Navigation from '@/components/sections/navigation';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Skills from '@/components/sections/skills';
import Projects from '@/components/sections/projects';
import GraphicDesign from '@/components/sections/graphic-design';
import Services from '@/components/sections/services';
import Process from '@/components/sections/process';
import Testimonials from '@/components/sections/testimonials';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import CursorGlow from '@/components/cursor-glow';
import SmoothScroll from '@/components/smooth-scroll';

export const metadata: Metadata = {
  alternates: { canonical: 'https://abdulrafayrizwan.com' },
};

export default function Home() {
  return (
    <>
      <JsonLd />
      <SmoothScroll />
      <CursorGlow />
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GraphicDesign />
        <Services />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
