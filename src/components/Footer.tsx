import React from 'react';
import { Zap, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
export function Footer() {
  return (
    <motion.footer
      initial={{
        backgroundColor: '#0A1628'
      }}
      whileInView={{
        backgroundColor: '#0F172A'
      }}
      viewport={{
        once: true
      }}
      transition={{
        duration: 1.5
      }}
      className="border-t border-slate-800 pt-16 pb-8 relative">

      {/* Top Accent Bar */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#C61B5A] to-transparent"
        initial={{
          width: 0,
          opacity: 0
        }}
        whileInView={{
          width: '100%',
          opacity: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1]
        }} />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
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

            <motion.div className="flex items-center gap-2 mb-6">
              <motion.div
                className="w-8 h-8 bg-[#C61B5A] rounded-sm flex items-center justify-center text-white"
                whileInView={{
                  boxShadow: '0 0 20px rgba(198,27,90,0.4)'
                }}
                transition={{
                  duration: 0.8
                }}>

                <Zap className="w-5 h-5 fill-current" />
              </motion.div>
              <span className="text-lg font-bold text-white tracking-tight">
                ENCOTEC
              </span>
            </motion.div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Engineering high-performance energy systems and supporting global
              energy infrastructure since 2009.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                className="text-slate-400 hover:text-[#C61B5A] transition-colors"
                whileHover={{
                  scale: 1.1,
                  color: '#C61B5A'
                }}>

                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-slate-400 hover:text-[#C61B5A] transition-colors"
                whileHover={{
                  scale: 1.1,
                  color: '#C61B5A'
                }}>

                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Services */}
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
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Core Services
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
              'PV System Design',
              'EPC Solutions',
              'Operation & Maintenance',
              'Spare Parts Trading',
              'Performance Optimization'].
              map((item, i) =>
              <li key={i}>
                  <a
                  href="#services"
                  className="hover:text-[#C61B5A] transition-colors flex items-center group">

                    <motion.span className="w-1 h-1 bg-[#C61B5A] rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              )}
            </ul>
          </motion.div>

          {/* Contact */}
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
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C61B5A] flex-shrink-0" />
                <span>
                  Encotec Energy (India) Pvt. Ltd.
                  <br />
                  Noida, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C61B5A] flex-shrink-0" />
                <a href="mailto:info@encotec.com" className="hover:text-white">
                  info@encotec.com
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Leadership */}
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
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Leadership
            </h3>
            <div className="bg-slate-800 p-4 rounded-sm border border-slate-700">
              <p className="text-white font-medium mb-1">Arun Kumar Sarna</p>
              <p className="text-[#C61B5A] text-xs uppercase tracking-wide">
                Managing Director
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500"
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
            duration: 1,
            delay: 0.5
          }}>

          <p>
            &copy; {new Date().getFullYear()} Encotec Energy (India) Pvt. Ltd.
            All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>);

}