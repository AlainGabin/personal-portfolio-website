"use client"

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { navItems } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FloatingNav() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isVisible, setIsVisible] = useState(false)
  const { scrollYProgress } = useScroll()
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })
  
  useEffect(() => {
    // Delay nav appearance for cinematic effect
    const timer = setTimeout(() => setIsVisible(true), 3500)
    
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.replace('#', ''))
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 3) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timer)
    }
  }, [])
  
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
  
  return (
    <>
      {/* Progress bar - thin line at top */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-cyan via-cyan to-electric origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Floating nav */}
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            className="fixed top-6 left-1/2 -translate-x-1/2 z-40"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className={cn(
              "flex items-center gap-0.5 px-1.5 py-1.5 rounded-full",
              "bg-background/60 backdrop-blur-2xl",
              "border border-white/[0.06]",
              "shadow-[0_4px_30px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.03)]"
            )}>
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '')
                
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={cn(
                      "relative px-4 py-2 text-xs font-medium rounded-full transition-colors duration-300",
                      isActive 
                        ? "text-background" 
                        : "text-foreground/50 hover:text-foreground/80"
                    )}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBg"
                        className="absolute inset-0 bg-gradient-to-r from-cyan to-cyan/90 rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
