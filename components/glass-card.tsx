"use client"

import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowOnHover?: boolean
  variant?: 'default' | 'elevated' | 'subtle'
  delay?: number
}

export function GlassCard({ 
  children, 
  className, 
  glowOnHover = false,
  variant = 'default',
  delay = 0
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { 
    stiffness: 400, 
    damping: 30 
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { 
    stiffness: 400, 
    damping: 30 
  })
  
  // Spotlight position for liquid glass effect
  const spotlightX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 20
  })
  const spotlightY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 20
  })
  
  useEffect(() => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      setDimensions({ width: rect.width, height: rect.height })
    }
  }, [])
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    
    mouseX.set(x)
    mouseY.set(y)
  }
  
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }
  
  const variantStyles = {
    default: 'glass-panel',
    elevated: 'glass-panel-elevated',
    subtle: 'bg-white/[0.03] backdrop-blur-sm border border-white/[0.05]'
  }
  
  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "relative overflow-hidden rounded-2xl",
        variantStyles[variant],
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1200,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Liquid glass distortion layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `
            radial-gradient(
              600px circle at ${spotlightX.get()}% ${spotlightY.get()}%,
              rgba(0, 180, 216, 0.08) 0%,
              rgba(0, 180, 216, 0.03) 30%,
              transparent 60%
            )
          `,
        }}
      />
      
      {/* Refraction highlight */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: isHovered ? 0.8 : 0,
          background: `
            linear-gradient(
              ${105 + (mouseX.get() * 30)}deg,
              transparent 0%,
              rgba(255, 255, 255, 0.03) 45%,
              rgba(255, 255, 255, 0.06) 50%,
              rgba(255, 255, 255, 0.03) 55%,
              transparent 100%
            )
          `,
          transition: 'opacity 0.5s ease'
        }}
      />
      
      {/* Edge glow on hover */}
      <AnimatePresence>
        {glowOnHover && isHovered && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              boxShadow: '0 0 40px rgba(0, 180, 216, 0.15), inset 0 0 0 1px rgba(0, 180, 216, 0.2)',
            }}
          />
        )}
      </AnimatePresence>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}
