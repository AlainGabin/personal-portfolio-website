"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { skillGroups } from '@/lib/data'
import { GlassCard } from './glass-card'

// Skill tag with hover effect
function SkillTag({ skill, delay }: { skill: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ 
        scale: 1.05,
        backgroundColor: 'rgba(0, 180, 216, 0.1)',
        borderColor: 'rgba(0, 180, 216, 0.3)',
        color: 'rgba(0, 220, 255, 1)'
      }}
      className="px-4 py-2 text-sm rounded-xl bg-white/[0.03] border border-white/[0.06] text-foreground/60 transition-colors duration-200 cursor-default"
    >
      {skill}
    </motion.span>
  )
}

export function SkillsScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [80, -80])
  
  return (
    <section 
      ref={containerRef}
      id="skills" 
      className="relative min-h-screen py-32 px-6 overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div 
        className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full opacity-20 -z-10"
        style={{ 
          y: parallaxY,
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
      />
      
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">02</span>
          <span className="w-12 h-px bg-gradient-to-r from-cyan/40 to-transparent" />
          <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
            Systems
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 tracking-tight"
        >
          Tools I <span className="text-gradient">work with</span>
        </motion.h2>
        
        {/* Skills grid - asymmetric layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {skillGroups.map((group, groupIndex) => {
            // Create asymmetric grid spans
            const spans = [7, 5, 5, 7]
            const span = spans[groupIndex % 4]
            
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + groupIndex * 0.1 }}
                className={`lg:col-span-${span}`}
                style={{ gridColumn: `span ${span}` }}
              >
                <GlassCard 
                  className="p-8 h-full" 
                  glowOnHover
                  delay={0.2 + groupIndex * 0.1}
                >
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-2 rounded-full bg-cyan/50" />
                    <h3 className="text-sm font-mono text-muted-foreground/70 tracking-wider uppercase">
                      {group.title}
                    </h3>
                  </div>
                  
                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, skillIndex) => (
                      <SkillTag 
                        key={skill} 
                        skill={skill}
                        delay={0.3 + groupIndex * 0.1 + skillIndex * 0.03}
                      />
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
