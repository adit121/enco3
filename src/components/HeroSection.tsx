import React, { useRef, Children, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };
  const accentVariants = {
    hidden: {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0
    },
    visible: {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.4
      }
    }
  };
  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Animated Energy Lines */}
        <motion.div
          className="absolute top-[20%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/30 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute top-[50%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/20 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 1.0,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute top-[80%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/30 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 1.2,
            ease: [0.22, 1, 0.36, 1]
          }} />


        {/* Hero Image */}
        <motion.img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=80"
          alt="Solar farm aerial view"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{
            opacity: 0.05
          }}
          animate={{
            opacity: 0.2
          }}
          transition={{
            duration: 2,
            ease: 'easeOut'
          }}
          loading="lazy" />


        {/* Light gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-white/80 to-white z-10" />

        {/* Geometric Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30 z-10"
          style={{
            backgroundImage:
            'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />


        {/* Animated Accent Blob 1 */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C61B5A] rounded-full blur-[120px] z-10" />


        {/* Animated Accent Blob 2 (Ambient Glow) */}
        <motion.div
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 20, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-[#C61B5A] rounded-full blur-[150px] opacity-[0.04] z-10" />

      </div>

      <motion.div
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{
          opacity,
          y
        }}>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible">

          {/* 1. Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 mb-8 shadow-sm relative overflow-hidden">

            <span className="w-2 h-2 rounded-full bg-[#C61B5A] animate-pulse relative z-10" />
            <span className="text-xs font-medium text-slate-600 uppercase tracking-wider relative z-10">
              Since 2009
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              initial={{
                x: '100%'
              }}
              animate={{
                x: '-100%'
              }}
              transition={{
                duration: 1.5,
                delay: 1.5,
                ease: 'easeInOut'
              }} />

          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            {/* 2. H1 Line 1 */}
            <motion.span variants={itemVariants} className="block">
              Engineering
            </motion.span>

            {/* 3. H1 Accent Span */}
            <motion.span
              variants={accentVariants}
              className="text-[#C61B5A] inline-block">

              High-Performance
            </motion.span>
            <br />

            {/* 4. H1 Line 2 */}
            <motion.span variants={itemVariants} className="block">
              Energy Systems
            </motion.span>
          </h1>

          {/* 5. Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto font-light">

            Powering Solutions in Renewable & Conventional Energy
          </motion.p>

          {/* 6. Service Tags */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 uppercase tracking-widest mb-12 font-medium">

            {['Design', 'Supply', 'Operation & Maintenance', 'Trading'].map(
              (tag, i) =>
              <div key={tag} className="flex items-center gap-4">
                  <motion.span
                  className="relative cursor-default inline-block"
                  whileHover={{
                    y: -2,
                    color: '#C61B5A'
                  }}
                  transition={{
                    duration: 0.3
                  }}>

                    {tag}
                    <motion.span
                    className="absolute bottom-0 left-0 h-[1px] bg-[#C61B5A] w-full origin-left"
                    initial={{
                      scaleX: 0
                    }}
                    whileHover={{
                      scaleX: 1
                    }}
                    transition={{
                      duration: 0.3
                    }} />

                  </motion.span>
                  {i < 3 && <span className="text-[#C61B5A]">•</span>}
                </div>

            )}
          </motion.div>

          {/* 7. CTA Buttons */}
          <motion.div
            variants={itemVariants}
            whileInView={{
              scale: [0.95, 1]
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">

            <Button
              variant="primary"
              size="lg"
              onClick={() =>
              document.getElementById('services')?.scrollIntoView({
                behavior: 'smooth'
              })
              }
              className="group">

              Our Services
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/50 backdrop-blur-sm hover:bg-white"
              onClick={() =>
              document.getElementById('references')?.scrollIntoView({
                behavior: 'smooth'
              })
              }>

              Our References
            </Button>
          </motion.div>

          {/* Animated Counter */}
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 1.2,
              duration: 1
            }}
            className="text-xs text-slate-400 font-medium tracking-widest uppercase">

            15+ Years | Global Projects | 3 Service Lines
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1,
          y: [0, 10, 0]
        }}
        transition={{
          delay: 1,
          duration: 2,
          repeat: Infinity
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hover:text-[#C61B5A] transition-colors z-20"
        aria-label="Scroll down">

        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>);

}