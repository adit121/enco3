import React, { lazy } from 'react';
import { Sun, Wrench, Package, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
export function ServicesSection() {
  const services = [
  {
    icon: Sun,
    title: 'Design & Supply of PV Systems',
    description:
    'We engineer and deliver photovoltaic systems planned for performance and reliability, covering feasibility, design, and supply of EPC solutions.',
    image:
    'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Wrench,
    title: 'Operation & Maintenance',
    description:
    'Our experienced team manages the operation and maintenance of energy plants, including preventive maintenance, troubleshooting, monitoring, diagnostics, and performance optimization.',
    image:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Package,
    title: 'Trading — Spare Parts',
    description:
    'We support strategic sourcing and supply of Chinese power plant spare parts with quality and logistical precision for industrial clients.',
    image:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80'
  }];

  return (
    <section
      id="services"
      className="py-24 bg-slate-50 relative overflow-hidden">

      {/* Connecting Line (Desktop) */}
      <motion.div
        className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -z-10"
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
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1]
        }} />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-[#C61B5A] font-medium uppercase tracking-widest text-sm mb-2 block"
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
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Our Expertise
          </motion.span>
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-slate-900"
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

            Engineering Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 40
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover="hover"
            className="h-full flex flex-col p-0 overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow bg-white rounded-sm group relative">

              {/* Top Accent Line */}
              <motion.div
              className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#C61B5A] to-transparent z-30"
              initial={{
                scaleX: 0
              }}
              variants={{
                hover: {
                  scaleX: 1
                }
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1]
              }}
              style={{
                originX: 0
              }} />


              {/* Hover Energy Glow */}
              <motion.div
              className="absolute inset-0 pointer-events-none border-2 border-[#C61B5A] opacity-0 rounded-sm z-20"
              variants={{
                hover: {
                  opacity: 0.15
                }
              }} />


              {/* Card Image Header */}
              <div className="relative h-48 w-full overflow-hidden">
                <motion.img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                variants={{
                  hover: {
                    scale: 1.08
                  }
                }}
                transition={{
                  duration: 0.5
                }}
                loading="lazy" />

                <motion.div
                className="absolute inset-0 bg-slate-900"
                variants={{
                  hover: {
                    opacity: 0.3
                  }
                }}
                initial={{
                  opacity: 0.1
                }} />

                <motion.div
                className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-sm flex items-center justify-center shadow-lg z-10"
                initial={{
                  scale: 0
                }}
                whileInView={{
                  scale: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2 + index * 0.1
                }}>

                  <service.icon className="w-6 h-6 text-[#C61B5A]" />
                </motion.div>
              </div>

              <div className="p-6 flex flex-col flex-grow bg-white border-x border-b border-slate-200 rounded-b-sm relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <motion.h3
                  className="text-xl font-bold text-slate-900"
                  variants={{
                    hover: {
                      y: -4
                    }
                  }}>

                    {service.title}
                  </motion.h3>
                  <motion.div
                  variants={{
                    hover: {
                      x: 0,
                      opacity: 1
                    }
                  }}
                  initial={{
                    x: 10,
                    opacity: 0
                  }}>

                    <ArrowRight className="w-5 h-5 text-[#C61B5A]" />
                  </motion.div>
                </div>
                <p className="text-slate-600 leading-relaxed flex-grow text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}