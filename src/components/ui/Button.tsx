import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}
export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 disabled:pointer-events-none rounded-sm tracking-wide';
  const variants = {
    primary: 'bg-[#C61B5A] text-white hover:bg-[#A3164A] focus:ring-[#C61B5A]',
    secondary:
    'bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-200',
    outline:
    'border border-[#C61B5A] text-[#C61B5A] hover:bg-[#C61B5A]/10 focus:ring-[#C61B5A]',
    ghost:
    'text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:ring-slate-200'
  };
  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg'
  };
  return (
    <motion.button
      whileHover={{
        scale: 1.02
      }}
      whileTap={{
        scale: 0.98
      }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>

      {children}
    </motion.button>);

}