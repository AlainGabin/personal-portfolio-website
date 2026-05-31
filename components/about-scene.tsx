"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { aboutText, metrics } from '@/lib/data'
import { GlassCard } from './glass-card'

export function AboutScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [50, -50])
  
  return (
    <section 
      ref={containerRef}
      id="about" 
      className="relative min-h-screen flex items-center py-32 px-6"
    >
      {/* Ambient background glow */}
      <motion.div 
        className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full opacity-20 -z-10"
        style={{ 
          y: parallaxY,
          background: 'radial-gradient(circle, rgba(0, 180, 216, 0.1) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
      />
      
      <div className="max-w-5xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">01</span>
          <span className="w-12 h-px bg-gradient-to-r from-cyan/40 to-transparent" />
          <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
            Identity
          </span>
        </motion.div>
        
        {/* Main content */}
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-12">
          {/* Text content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight"
            >
              About <span className="text-gradient">Me</span>
            </motion.h2>
            
            <div className="space-y-6">
              {aboutText.split('\n\n').map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  className="text-lg text-foreground/70 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
          
          {/* Metrics sidebar */}
          <div className="space-y-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <GlassCard 
                  className="p-6" 
                  glowOnHover
                  delay={0.3 + index * 0.1}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl md:text-4xl font-bold text-gradient">
                      {metric.value}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground/50 tracking-wider uppercase">
                      {metric.label}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
