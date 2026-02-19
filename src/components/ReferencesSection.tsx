import React, { useState, lazy } from 'react';
import { Factory, Settings, Sun, Truck, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
export function ReferencesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const projects = [
  {
    title: 'Erection, Testing & Commissioning',
    client: 'Guru Gobind Singh Super Thermal Power Project',
    icon: Factory,
    type: 'Thermal',
    image:
    'https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Overhauling Services',
    client: 'Nabha Power Limited (L&T Power)',
    icon: Settings,
    type: 'Maintenance',
    image:
    'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: '10 MWp Solar PV Power Plant',
    client: 'Installation & Commissioning',
    icon: Sun,
    type: 'Solar',
    image:
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Power Plant Spare Parts Supply',
    client: 'Coastal Energen Pvt. Ltd.',
    icon: Truck,
    type: 'Supply',
    image:
    'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'O&M Contract',
    client: '765/400 kV Sub-Station',
    icon: Activity,
    type: 'O&M',
    image:
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80'
  }];

  return (
    <section id="references" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[#C61B5A] font-medium uppercase tracking-widest text-sm mb-2 block">
              Track Record
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 flex gap-3 flex-wrap">
              {['Project', 'Highlights'].map((word, i) =>
              <motion.span
                key={i}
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
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}>

                  {word}
                </motion.span>
              )}
            </h2>
          </div>

          {/* Project Count Badge */}
          <motion.div
            className="bg-white px-4 py-2 rounded-sm border border-slate-200 shadow-sm"
            initial={{
              opacity: 0,
              x: 20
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
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <span className="text-[#C61B5A] font-bold text-lg">05</span>
            <span className="text-slate-500 ml-2 font-medium">Projects</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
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
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            animate={{
              scale:
              hoveredIndex === null ?
              1 :
              hoveredIndex === index ?
              1.03 :
              0.97,
              opacity:
              hoveredIndex === null ? 1 : hoveredIndex === index ? 1 : 0.6,
              filter:
              hoveredIndex !== null && hoveredIndex !== index ?
              'brightness(0.7)' :
              'brightness(1)'
            }}
            className="group relative overflow-hidden p-0 border-0 shadow-sm hover:shadow-md transition-all bg-white rounded-sm h-80">

              {/* Top Accent Line Animation */}
              <motion.div
              className="absolute top-0 left-0 h-1 bg-gradient-to-r from-[#C61B5A] to-transparent z-20"
              initial={{
                width: 0
              }}
              animate={{
                width: hoveredIndex === index ? '100%' : 0
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1]
              }} />


              {/* Image Background with Overlay */}
              <div className="absolute inset-0 z-0">
                <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                animate={{
                  scale: hoveredIndex === index ? 1.1 : 1
                }}
                transition={{
                  duration: 0.7
                }}
                loading="lazy" />

                <div className="absolute inset-0 bg-slate-900/80 group-hover:bg-slate-900/70 transition-colors" />
              </div>

              <div className="relative z-10 p-6 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-white/10 backdrop-blur-sm rounded-sm text-[#C61B5A] border border-white/10">
                    <project.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-300 border border-slate-600 px-2 py-1 rounded-sm bg-slate-900/50">
                    {project.type}
                  </span>
                </div>

                <div className="mt-auto">
                  <motion.h3
                  className="text-lg font-bold text-white mb-2 group-hover:text-[#C61B5A] transition-colors"
                  animate={{
                    y: hoveredIndex === index ? -4 : 0
                  }}>

                    {project.title}
                  </motion.h3>
                  <p className="text-slate-400 text-sm group-hover:text-white transition-colors">
                    {project.client}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}