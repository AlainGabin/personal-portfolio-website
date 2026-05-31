"use client"

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon'
  external?: boolean
}

export function MagneticButton({ 
  children, 
  className, 
  href, 
  onClick,
  variant = 'primary',
  external = false
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { stiffness: 300, damping: 15, mass: 0.1 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)
  
  // Glow intensity based on position
  const glowOpacity = useTransform(
    [springX, springY],
    ([latestX, latestY]: number[]) => {
      const distance = Math.sqrt(latestX * latestX + latestY * latestY)
      return Math.min(0.6, distance / 20)
    }
  )
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return
    
    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    
    // Stronger magnetic pull
    x.set(distanceX * 0.35)
    y.set(distanceY * 0.35)
  }
  
  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }
  
  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-2",
    "font-medium transition-all duration-300",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    {
      'px-7 py-3.5 rounded-full text-sm': variant !== 'icon',
      'p-3 rounded-full': variant === 'icon',
      'bg-gradient-to-r from-cyan to-cyan/90 text-background font-semibold shadow-[0_0_20px_rgba(0,180,216,0.3)] hover:shadow-[0_0_30px_rgba(0,180,216,0.5)]': variant === 'primary',
      'bg-white/[0.04] text-foreground/90 border border-white/[0.08] hover:bg-white/[0.08] hover:border-cyan/30 hover:text-cyan': variant === 'secondary',
      'text-foreground/60 hover:text-foreground hover:bg-white/[0.04]': variant === 'ghost',
      'bg-white/[0.04] text-foreground/60 border border-white/[0.06] hover:bg-cyan/10 hover:border-cyan/30 hover:text-cyan': variant === 'icon',
    },
    className
  )
  
  const MotionComponent = href ? motion.a : motion.button
  const props = href ? { 
    href, 
    target: external ? '_blank' : undefined,
    rel: external ? 'noopener noreferrer' : undefined,
    onClick,
  } : { onClick }
  
  return (
    <MotionComponent
      ref={buttonRef as React.RefObject<HTMLButtonElement & HTMLAnchorElement>}
      className={baseStyles}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {/* Magnetic glow trail */}
      <motion.span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: variant === 'primary' 
            ? 'radial-gradient(circle at center, rgba(0, 220, 255, 0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle at center, rgba(0, 180, 216, 0.15) 0%, transparent 70%)',
          opacity: isHovered ? glowOpacity : 0,
          filter: 'blur(15px)',
        }}
      />
      
      {/* Hover shimmer */}
      <motion.span
        className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
        initial={false}
        animate={{
          opacity: isHovered ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.span
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
          }}
          animate={isHovered ? {
            x: ['-100%', '200%']
          } : {}}
          transition={{
            duration: 0.8,
            ease: 'easeInOut'
          }}
        />
      </motion.span>
      
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </MotionComponent>
  )
}
