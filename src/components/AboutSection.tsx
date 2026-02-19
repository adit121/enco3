import React, { useEffect, useState, useRef, lazy } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Calendar, Globe, Zap, Shield } from 'lucide-react';
function Counter({ from, to }: {from: number;to: number;}) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  useEffect(() => {
    const controls = setInterval(() => {
      setCount((prev) => {
        if (prev < to) return prev + 1;
        clearInterval(controls);
        return to;
      });
    }, 100);
    return () => clearInterval(controls);
  }, [to]);
  return <span ref={ref}>{count}</span>;
}
export function AboutSection() {
  const stats = [
  {
    icon: Calendar,
    label: 'Since',
    value: '2009',
    isCounter: true
  },
  {
    icon: Globe,
    label: 'Projects',
    value: 'Global'
  },
  {
    icon: Zap,
    label: 'Solutions',
    value: 'PV & Industrial'
  },
  {
    icon: Shield,
    label: 'Partner',
    value: 'Trusted'
  }];

  // Mouse Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-300, 300], [3, -3]), {
    stiffness: 100,
    damping: 30
  });
  const rotateY = useSpring(useTransform(x, [-300, 300], [-3, 3]), {
    stiffness: 100,
    damping: 30
  });
  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <section id="about" className="py-20 bg-white overflow-hidden relative">
      {/* Vertical Crimson Line */}
      <motion.div
        className="absolute left-0 top-0 w-[2px] bg-[#C61B5A] h-full origin-top"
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


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content - Split Cinematic Entry */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="relative z-10">

            <div className="flex items-center gap-2 mb-4">
              <motion.div
                className="h-px bg-[#C61B5A]"
                initial={{
                  width: 0
                }}
                whileInView={{
                  width: 32
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1]
                }} />

              <span className="text-[#C61B5A] font-medium uppercase tracking-widest text-sm">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Built on Global Energy Expertise From India
            </h2>

            <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-8">
              <p>
                Encotec Energy (India) Pvt. Ltd. was founded in 2009 and is
                based in Noida, India. We are a premier service provider to the
                energy sector with global operations.
              </p>
              <p>
                We deliver comprehensive solutions ranging from photovoltaic
                system design and supply to operation & maintenance of energy
                facilities and trading of power plant spare parts. Our
                engineering DNA drives everything we do.
              </p>
            </div>

            {/* Mobile Image */}
            <div className="lg:hidden mb-8 rounded-sm overflow-hidden shadow-lg border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
                alt="Engineers working on site"
                className="w-full h-64 object-cover"
                loading="lazy" />

            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
              {stats.map((stat, index) =>
              <motion.div
                key={stat.label}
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
                  duration: 0.5,
                  delay: index * 0.1
                }}
                className="bg-slate-50 p-6 border border-slate-200 transition-colors group rounded-sm relative overflow-hidden">

                  <stat.icon className="w-10 h-10 text-[#C61B5A] mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {stat.isCounter ?
                  <Counter from={2000} to={2009} /> :

                  stat.value
                  }
                  </div>
                  <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">
                    {stat.label}
                  </div>

                  {/* Hover Sweep Border */}
                  <motion.div
                  className="absolute bottom-0 left-0 h-[2px] bg-[#C61B5A] w-full origin-left"
                  initial={{
                    scaleX: 0
                  }}
                  whileHover={{
                    scaleX: 1
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1]
                  }} />

                </motion.div>
              )}
              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{
                  x: '-100%'
                }}
                whileInView={{
                  x: '200%'
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 1.5,
                  delay: 1.2,
                  ease: 'easeInOut'
                }} />

            </div>
          </motion.div>

          {/* Image Column (Desktop) - Interactive Depth */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
              scale: 1.05
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="hidden lg:block relative h-full min-h-[600px]"
            style={{
              perspective: 1000,
              height: '600px'
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}>

            <motion.div
              className="w-full h-full relative"
              style={{
                rotateX,
                rotateY
              }}>

              <div className="absolute inset-0 bg-slate-100 rounded-sm transform rotate-3 translate-x-4 translate-y-4" />
              <div className="absolute inset-0 rounded-sm overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
                  alt="Engineers working on site"
                  className="w-full h-full object-cover"
                  loading="lazy" />

                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8"
                  initial={{
                    opacity: 0
                  }}
                  whileInView={{
                    opacity: 1
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5
                  }}>

                  <motion.p
                    className="text-white font-medium text-lg"
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.6,
                      ease: [0.22, 1, 0.36, 1]
                    }}>

                    "Engineering excellence in every project we undertake."
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>);

}