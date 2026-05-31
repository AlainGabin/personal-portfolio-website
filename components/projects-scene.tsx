"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Clock, Code2, ArrowUpRight } from 'lucide-react'
import { featuredProject, upcomingProjects } from '@/lib/data'
import { GlassCard } from './glass-card'
import { MagneticButton } from './magnetic-button'

export function ProjectsScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], [100, -100])
  
  return (
    <section 
      ref={containerRef}
      id="projects" 
      className="relative min-h-screen py-32 px-6 overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ y: backgroundY }}
      >
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0, 180, 216, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
        />
      </motion.div>
      
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">04</span>
            <span className="w-12 h-px bg-gradient-to-r from-cyan/40 to-transparent" />
            <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
              Build Log
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          >
            What I&apos;ve been <span className="text-gradient">building</span>
          </motion.h2>
        </div>
        
        {/* Featured project - immersive card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="glass-panel-elevated rounded-3xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="max-w-3xl">
                {/* Badges */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 text-[10px] font-mono tracking-wider rounded-full bg-cyan/10 text-cyan border border-cyan/20">
                    FEATURED
                  </span>
                  <span className="px-3 py-1 text-[10px] font-mono tracking-wider rounded-full bg-white/[0.04] text-foreground/50 border border-white/[0.06]">
                    {featuredProject.type.toUpperCase()}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 tracking-tight">
                  {featuredProject.name}
                </h3>
                
                <p className="text-foreground/60 mb-8 leading-relaxed text-lg">
                  {featuredProject.description}
                </p>
                
                {/* Highlights */}
                <ul className="space-y-3 mb-8">
                  {featuredProject.highlights.map((highlight, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-3 text-foreground/70"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan/60" />
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
                
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredProject.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-white/[0.03] text-foreground/40 border border-white/[0.04]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div>
                  <MagneticButton href={featuredProject.url} variant="primary" external>
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Upcoming projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-8">
            <Clock className="w-4 h-4 text-muted-foreground/50" />
            <span className="text-sm font-mono text-muted-foreground/50 tracking-wider">
              IN PROGRESS PERSONAL PROJECTS.
            </span>
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-4">
          {upcomingProjects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            >
              <GlassCard className="p-6 h-full group" glowOnHover delay={0.5 + index * 0.1}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                    {project.type === 'Coming Soon' ? (
                      <Clock className="w-4 h-4 text-muted-foreground/50" />
                    ) : (
                      <Code2 className="w-4 h-4 text-cyan/50" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground/50 tracking-wider uppercase">
                    {project.type}
                  </span>
                </div>
                
                <h4 className="text-lg font-semibold mb-3 text-foreground/90 group-hover:text-cyan transition-colors duration-300">
                  {project.name}
                </h4>
                
                <p className="text-sm text-foreground/50 leading-relaxed">
                  {project.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
