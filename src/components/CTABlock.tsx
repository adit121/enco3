import React, { useRef, lazy } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, useMotionValue, useSpring } from 'framer-motion';
function MagneticButton({
  children,
  className,
  variant = 'primary',
  ...props
}: any) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = {
    damping: 20,
    stiffness: 300
  };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    // Limit movement
    x.set(distanceX * 0.2);
    y.set(distanceY * 0.2);
  }
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div
      style={{
        x: springX,
        y: springY
      }}>

      <Button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
        variant={variant}
        {...props}>

        {children}
      </Button>
    </motion.div>);

}
export function CTABlock() {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Background Image with Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
          alt="Global network background"
          className="w-full h-full object-cover"
          loading="lazy"
          animate={{
            scale: [1, 1.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear'
          }} />

        <div className="absolute inset-0 bg-gradient-to-r from-[#C61B5A]/90 to-[#A3164A]/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) =>
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-white/20 rounded-full"
        initial={{
          x: Math.random() * 100 + '%',
          y: '100%',
          opacity: 0
        }}
        animate={{
          y: '-20%',
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: Math.random() * 5 + 5,
          repeat: Infinity,
          delay: Math.random() * 5,
          ease: 'linear'
        }} />

      )}

      {/* Animated Border Frame */}
      <div className="absolute inset-4 border border-white/10 pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-full h-[1px] bg-white/30"
          initial={{
            scaleX: 0
          }}
          whileInView={{
            scaleX: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute bottom-0 right-0 w-full h-[1px] bg-white/30"
          initial={{
            scaleX: 0
          }}
          whileInView={{
            scaleX: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute top-0 left-0 h-full w-[1px] bg-white/30"
          initial={{
            scaleY: 0
          }}
          whileInView={{
            scaleY: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute bottom-0 right-0 h-full w-[1px] bg-white/30"
          initial={{
            scaleY: 0
          }}
          whileInView={{
            scaleY: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1]
          }} />

      </div>

      {/* Section Enter Glow */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        whileInView={{
          opacity: 1,
          scale: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1.2
        }}
        className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />


      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="mb-8">

          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white drop-shadow-md"
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Looking for Reliable
          </motion.h2>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white drop-shadow-md"
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Energy Engineering Partners?
          </motion.h2>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <MagneticButton
              className="bg-[#0F172A] text-white hover:bg-slate-800 border-none w-full sm:w-auto shadow-xl group font-semibold"
              size="lg">

              Talk to Our Experts
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <MagneticButton
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 w-full sm:w-auto shadow-lg"
              size="lg">

              Get a Project Quote
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>);

}