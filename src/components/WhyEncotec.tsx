import React, { useRef, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
export function WhyEncotec() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const reasons = [
  'Deep know-how in solar and conventional energy systems',
  'Proven project execution across varied energy environments',
  'On-site and remote O&M expertise',
  'Global sourcing network for critical components'];

  return (
    <section
      ref={sectionRef}
      id="why-encotec"
      className="py-24 bg-white relative overflow-hidden">

      {/* Background Image with Overlay - Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{
            y: bgY
          }}
          className="absolute inset-0 w-full h-[120%] -top-[10%]">

          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1920&q=80"
            alt="Industrial background"
            className="w-full h-full object-cover opacity-5"
            loading="lazy" />

        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/80" />
      </div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 skew-x-12 translate-x-20 opacity-50 z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            {/* Large Background Number */}
            <motion.div
              className="absolute -top-20 -left-10 text-[120px] font-bold text-slate-100 -z-10 select-none"
              initial={{
                opacity: 0,
                x: -20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1]
              }}>

              01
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
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Trusted Engineering for <br />
                <motion.span
                  className="text-[#C61B5A] inline-block"
                  initial={{
                    color: '#0F172A'
                  }}
                  whileInView={{
                    color: '#C61B5A'
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.4
                  }}>

                  Energy Sector Clients
                </motion.span>
              </h2>
              <p className="text-slate-600 text-lg mb-8">
                We combine technical precision with operational excellence to
                deliver value across the entire energy lifecycle.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-6 relative">
            {/* Energy Pulse Dot Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-100 -ml-6 hidden md:block">
              <motion.div
                className="w-full h-[20%] bg-gradient-to-b from-transparent via-[#C61B5A] to-transparent opacity-50"
                animate={{
                  top: ['-20%', '120%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                style={{
                  position: 'absolute'
                }} />

            </div>

            {reasons.map((reason, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: 30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{
                y: -3,
                boxShadow: '0 8px 30px rgba(198,27,90,0.12)',
                borderColor: 'rgba(198,27,90,0.5)'
              }}
              className="flex items-start gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-sm border-l-4 border-[#C61B5A] shadow-sm transition-all relative overflow-hidden">

                {/* Border Growth Animation */}
                <motion.div
                className="absolute left-0 top-0 w-1 bg-[#C61B5A] h-full"
                initial={{
                  height: 0
                }}
                whileInView={{
                  height: '100%'
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1]
                }} />


                <motion.div
                initial={{
                  scale: 0,
                  rotate: -10
                }}
                whileInView={{
                  scale: 1,
                  rotate: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.12 + 0.1
                }}>

                  <CheckCircle2 className="w-6 h-6 text-[#C61B5A] flex-shrink-0 mt-0.5" />
                </motion.div>
                <motion.span
                initial={{
                  opacity: 0,
                  x: 10
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.12 + 0.2
                }}
                className="text-slate-700 font-medium text-lg">

                  {reason}
                </motion.span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}