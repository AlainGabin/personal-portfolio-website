"use client"

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const floatingStars = Array.from({ length: 82 }, (_, index) => {
  const column = index % 16
  const row = Math.floor(index / 16)
  const seed = index + 1

  return {
    id: index,
    left: column * 6.25 + ((seed * 17) % 5),
    top: row * 25 + ((seed * 29) % 18),
    size: 1.4 + (seed % 4) * 0.65,
    opacity: 0.32 + (seed % 5) * 0.08,
    duration: 18 + (seed % 9) * 3,
    delay: -(seed % 13) * 1.7,
    driftX: ((seed % 2 === 0 ? 1 : -1) * (24 + (seed % 7) * 8)),
    driftY: -32 - (seed % 6) * 10,
  }
})

function FloatingStars() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden>
      {floatingStars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute rounded-full bg-cyan"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            boxShadow: '0 0 12px rgba(0, 212, 255, 0.75), 0 0 22px rgba(255, 255, 255, 0.18)',
          }}
          animate={{
            x: [0, star.driftX * 0.001, star.driftX, 0],
            y: [0, star.driftY * 0.001, star.driftY, 0],
            opacity: [star.opacity * 0.55, star.opacity, star.opacity * 0.78, star.opacity * 0.55],
            scale: [0.9, 1.35, 1, 0.9],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// Custom cursor component
function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const cursorScale = useMotionValue(1)
  
  const springConfig = { damping: 25, stiffness: 400 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)
  const scaleSpring = useSpring(cursorScale, { damping: 20, stiffness: 300 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    
    const handleMouseDown = () => cursorScale.set(0.8)
    const handleMouseUp = () => cursorScale.set(1)
    
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"]')) {
        cursorScale.set(1.5)
      }
    }
    
    const handleMouseLeave = () => cursorScale.set(1)
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseEnter)
    document.addEventListener('mouseout', handleMouseLeave)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
    }
  }, [cursorX, cursorY, cursorScale])
  
  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-cyan pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: scaleSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan/40 pointer-events-none z-[9998]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: scaleSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />
    </>
  )
}

export function InteractiveLiquidField() {
  return (
    <>
      <div
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{ background: '#000000' }}
      />
      <FloatingStars />
      <CustomCursor />
    </>
  )
}
