"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { MapPin, Calendar, Briefcase, ArrowRight } from 'lucide-react'
import { experiences } from '@/lib/data'
import { GlassCard } from './glass-card'

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"])
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60])
  
  return (
    <section 
      ref={containerRef}
      id="experience" 
      className="relative min-h-screen py-32 px-6 overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div 
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-20 -z-10"
        style={{ 
          y: parallaxY,
          background: 'radial-gradient(circle, rgba(0, 180, 216, 0.08) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
      />
      
      <div className="max-w-4xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">03</span>
          <span className="w-12 h-px bg-gradient-to-r from-cyan/40 to-transparent" />
          <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
            Timeline
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 tracking-tight"
        >
          Professional <span className="text-gradient">Journey</span>
        </motion.h2>
        
        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-3 md:left-6 top-0 bottom-0 w-px bg-white/[0.06]">
            <motion.div 
              className="w-full bg-gradient-to-b from-cyan via-electric to-cyan/50 origin-top"
              style={{ height: lineHeight }}
            />
          </div>
          
          {/* Timeline items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline node */}
                <div className="absolute left-0 md:left-3 top-8">
                  <div className="w-6 h-6 rounded-full bg-background border border-cyan/40 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_10px_rgba(0,180,216,0.6)]" />
                  </div>
                </div>
                
                <GlassCard className="p-6 md:p-8" glowOnHover delay={0.2 + index * 0.15}>
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 tracking-tight">
                        {exp.company}
                      </h3>
                      <div className="flex items-center gap-2 text-cyan/80">
                        <ArrowRight className="w-3 h-3" />
                        <span className="text-sm font-medium">{exp.role}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-xs font-mono text-muted-foreground/60">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bullets */}
                  <ul className="space-y-3">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <motion.li
                        key={bulletIndex}
                        initial={{ opacity: 0, x: -15 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.15 + bulletIndex * 0.08 }}
                        className="flex items-start gap-3 text-foreground/60"
                      >
                        <span className="w-1 h-1 rounded-full bg-cyan/50 mt-2.5 shrink-0" />
                        <span className="leading-relaxed">{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
