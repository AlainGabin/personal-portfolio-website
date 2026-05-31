"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Award, BadgeCheck, Globe } from 'lucide-react'
import { education, certifications, awards, languages } from '@/lib/data'
import { GlassCard } from './glass-card'

export function CredentialsScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60])
  
  return (
    <section 
      ref={containerRef}
      id="credentials" 
      className="relative min-h-screen py-32 px-6 overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div 
        className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-15 -z-10"
        style={{ 
          y: parallaxY,
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 60%)',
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
          <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">05</span>
          <span className="w-12 h-px bg-gradient-to-r from-cyan/40 to-transparent" />
          <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
            Credentials
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 tracking-tight"
        >
          Education & <span className="text-gradient">Certifications</span>
        </motion.h2>
        
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Education - takes more space */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-cyan" />
              </div>
              <span className="text-sm font-mono text-muted-foreground/60 tracking-wider uppercase">
                Education
              </span>
            </motion.div>
            
            {education.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <GlassCard className="p-6" glowOnHover delay={0.3 + index * 0.1}>
                  <h4 className="text-lg font-semibold text-foreground mb-2 tracking-tight">
                    {edu.institution}
                  </h4>
                  <p className="text-sm text-cyan/80 mb-3">
                    {edu.degree || edu.program}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs font-mono text-muted-foreground/50 mb-4">
                    <span>{edu.date}</span>
                    {edu.location && (
                      <>
                        <span className="text-white/10">|</span>
                        <span>{edu.location}</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {edu.details}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          
          {/* Right column - Certifications, Awards, Languages */}
          <div className="lg:col-span-2 space-y-8">
            {/* Certifications */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald/10 border border-emerald/20 flex items-center justify-center">
                  <BadgeCheck className="w-4 h-4 text-emerald" />
                </div>
                <span className="text-sm font-mono text-muted-foreground/60 tracking-wider uppercase">
                  Certifications
                </span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <GlassCard className="p-5" glowOnHover delay={0.5}>
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <motion.div
                        key={cert}
                        initial={{ opacity: 0, x: -15 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <span className="w-1 h-1 rounded-full bg-emerald/60 mt-2 shrink-0" />
                        <span className="text-sm text-foreground/60">{cert}</span>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>
            
            {/* Awards */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-8 rounded-lg bg-warm/10 border border-warm/20 flex items-center justify-center">
                  <Award className="w-4 h-4 text-warm" />
                </div>
                <span className="text-sm font-mono text-muted-foreground/60 tracking-wider uppercase">
                  Awards
                </span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <GlassCard className="p-5" glowOnHover delay={0.8}>
                  {awards.map((award, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-warm/10 flex items-center justify-center text-xs">
                        1
                      </span>
                      <span className="text-sm text-foreground/60">{award}</span>
                    </div>
                  ))}
                </GlassCard>
              </motion.div>
            </div>
            
            {/* Languages */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-cyan" />
                </div>
                <span className="text-sm font-mono text-muted-foreground/60 tracking-wider uppercase">
                  Languages
                </span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
                className="grid grid-cols-2 gap-3"
              >
                {languages.map((lang, index) => (
                  <GlassCard 
                    key={lang.language} 
                    className="p-4 text-center" 
                    variant="subtle"
                    delay={1 + index * 0.1}
                  >
                    <div className="text-sm font-medium text-foreground/80 mb-1">
                      {lang.language}
                    </div>
                    <div className="text-[10px] font-mono text-cyan/60 uppercase tracking-wider">
                      {lang.level}
                    </div>
                  </GlassCard>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
