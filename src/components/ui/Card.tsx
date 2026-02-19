import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}
export function Card({
  children,
  className = '',
  hoverEffect = false,
  ...props
}: CardProps) {
  return (
    <motion.div
      className={`bg-white border border-slate-200 p-6 rounded-sm ${className}`}
      whileHover={
      hoverEffect ?
      {
        borderColor: '#C61B5A',
        y: -4,
        transition: {
          duration: 0.2
        }
      } :
      undefined
      }
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: 0.5
      }}
      {...props}>

      {children}
    </motion.div>);

}