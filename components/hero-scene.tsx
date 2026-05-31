"use client"

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Linkedin, Github, Mail, Instagram, ArrowDown, MapPin, Sparkles } from 'lucide-react'
import { personalInfo, roleChips } from '@/lib/data'
import { MagneticButton } from './magnetic-button'
import { FloatingOrb } from './floating-orb'

// Character-by-character text reveal
function RevealText({ 
  text, 
  className = '', 
  delay = 0,
  staggerDelay = 0.02 
}: { 
  text: string
  className?: string
  delay?: number
  staggerDelay?: number
}) {
  return (
    <span className={className}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + i * staggerDelay,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          className="inline-block"
          style={{ 
            whiteSpace: char === ' ' ? 'pre' : 'normal',
            display: 'inline-block'
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

// Word-by-word reveal for longer text
function RevealWords({ 
  text, 
  className = '', 
  delay = 0,
  staggerDelay = 0.08 
}: { 
  text: string
  className?: string
  delay?: number
  staggerDelay?: number
}) {
  const words = text.split(' ')
  
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.5,
            delay: delay + i * staggerDelay,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.9])
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])
  
  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic letterbox bars for dramatic effect */}
      <AnimatePresence>
        {!isLoaded && (
          <>
            <motion.div
              className="fixed top-0 left-0 right-0 h-1/2 bg-background z-50"
              initial={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 h-1/2 bg-background z-50"
              initial={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            />
          </>
        )}
      </AnimatePresence>
      
      <motion.div 
        className="relative max-w-6xl w-full mx-auto px-6 text-center"
        style={{ 
          y, 
          opacity,
          scale,
        }}
      >
        {/* Scene indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-3 text-[10px] font-mono text-muted-foreground/60 tracking-[0.3em] uppercase">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-cyan/40" />
            Signal Active
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-cyan/40" />
          </span>
        </motion.div>
        
        {/* 3D Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0, 
            scale: isLoaded ? 1 : 0.5,
            y: isLoaded ? 0 : 50
          }}
          transition={{ 
            duration: 1.4, 
            delay: 0.8,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          className="mb-10 relative"
        >
          <FloatingOrb />
          
          {/* Orb glow reflection */}
          <div 
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-8 rounded-full opacity-30"
            style={{
              background: 'radial-gradient(ellipse, rgba(0, 180, 216, 0.3) 0%, transparent 70%)',
              filter: 'blur(10px)'
            }}
          />
        </motion.div>
        
        {/* Name with character reveal */}
        <div className="mb-6 overflow-hidden">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            {isLoaded && (
              <RevealText 
                text={personalInfo.name} 
                className="text-gradient glow-text"
                delay={1.2}
                staggerDelay={0.04}
              />
            )}
          </h1>
        </div>
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mb-8"
        >
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
            {personalInfo.title}
          </p>
        </motion.div>
        
        {/* Headline with word reveal */}
        <div className="mb-4 max-w-3xl mx-auto overflow-hidden">
          <p className="text-xl sm:text-2xl md:text-3xl text-foreground/90 leading-relaxed text-balance">
            {isLoaded && (
              <RevealWords 
                text={personalInfo.headline}
                delay={2}
                staggerDelay={0.06}
              />
            )}
          </p>
        </div>
        
        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 15 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-balance leading-relaxed"
        >
          {personalInfo.subheadline}
        </motion.p>
        
        {/* Role chips with staggered reveal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 2.8 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {roleChips.map((chip, index) => (
            <motion.span
              key={chip}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ 
                opacity: isLoaded ? 1 : 0, 
                scale: isLoaded ? 1 : 0.8,
                y: isLoaded ? 0 : 10
              }}
              transition={{ 
                duration: 0.5, 
                delay: 2.9 + index * 0.08,
                ease: [0.25, 0.1, 0.25, 1]
              }}
              className="px-4 py-1.5 text-sm rounded-full bg-white/[0.04] border border-white/[0.06] text-foreground/70 hover:border-cyan/30 hover:text-cyan transition-all duration-300"
            >
              {chip}
            </motion.span>
          ))}
        </motion.div>
        
        {/* Status indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 3.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <MapPin className="w-3.5 h-3.5 text-cyan/70" />
            <span className="text-sm text-foreground/60">Warsaw, Poland</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 border border-emerald/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald" />
            </span>
            <span className="text-sm text-emerald">Open to opportunities</span>
          </div>
        </motion.div>
        
        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 3.4 }}
          className="flex flex-wrap justify-center items-center gap-4 mb-14"
        >
          <MagneticButton 
            href="#projects" 
            variant="primary"
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </MagneticButton>
          <MagneticButton 
            href="#experience" 
            variant="secondary"
            onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Experience
          </MagneticButton>
        </motion.div>
        
        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 3.6 }}
          className="flex justify-center gap-2"
        >
          {[
            { Icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
            { Icon: Github, href: personalInfo.github, label: 'GitHub' },
            { Icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email', external: false },
            { Icon: Instagram, href: personalInfo.instagram, label: 'Instagram' },
          ].map(({ Icon, href, label, external = true }) => (
            <MagneticButton key={label} href={href} variant="icon" external={external}>
              <Icon className="w-4 h-4" />
              <span className="sr-only">{label}</span>
            </MagneticButton>
          ))}
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-mono text-muted-foreground/50 tracking-[0.2em]">
            SCROLL
          </span>
          <motion.div className="w-px h-12 bg-gradient-to-b from-cyan/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
