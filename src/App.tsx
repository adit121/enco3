import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyEncotec } from './components/WhyEncotec';
import { ReferencesSection } from './components/ReferencesSection';
import { CTABlock } from './components/CTABlock';
import { Footer } from './components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#C61B5A] selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#C61B5A] z-[100] origin-left"
        style={{
          scaleX
        }} />


      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyEncotec />
        <ReferencesSection />
        <CTABlock />
      </main>
      <Footer />
    </div>);

}