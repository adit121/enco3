import React, { useEffect, useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Services',
    href: '#services'
  },
  {
    name: 'Why Encotec',
    href: '#why-encotec'
  },
  {
    name: 'References',
    href: '#references'
  }];

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            })
            }
            className="flex items-center gap-2 group">

            <div className="w-10 h-10 bg-[#C61B5A] rounded-sm flex items-center justify-center text-white">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900 tracking-tight leading-none group-hover:text-[#C61B5A] transition-colors">
                ENCOTEC
              </span>
              <span className="text-xs text-slate-500 tracking-widest uppercase leading-none">
                Energy (India) Pvt. Ltd.
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-medium text-slate-600 hover:text-[#C61B5A] transition-colors uppercase tracking-wide">

                {link.name}
              </button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => scrollToSection('#contact')}>

              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-800 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu">

            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-b border-slate-200 overflow-hidden shadow-lg">

            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) =>
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-left text-base font-medium text-slate-700 hover:text-[#C61B5A] py-2 border-b border-slate-100">

                  {link.name}
                </button>
            )}
              <Button
              variant="primary"
              className="w-full mt-4"
              onClick={() => scrollToSection('#contact')}>

                Contact Us
              </Button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}