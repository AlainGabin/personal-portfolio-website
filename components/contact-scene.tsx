"use client"

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Mail, Linkedin, Github, Instagram, Send, ArrowUpRight } from 'lucide-react'
import { personalInfo } from '@/lib/data'
import { GlassCard } from './glass-card'
import { MagneticButton } from './magnetic-button'

export function ContactScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [50, -50])
  
  const socialLinks = [
    { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: Github, href: personalInfo.github, label: 'GitHub' },
    { icon: Instagram, href: personalInfo.instagram, label: 'Instagram' },
  ]
  
  return (
    <section 
      ref={containerRef}
      id="contact" 
      className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-30 -z-10"
        style={{ 
          y: parallaxY,
          background: 'radial-gradient(ellipse, rgba(0, 180, 216, 0.1) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
      />
      
      <div className="max-w-4xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-cyan/40" />
          <span className="text-[10px] font-mono text-cyan/60 tracking-[0.3em]">06</span>
          <span className="text-[10px] font-mono text-muted-foreground/60 tracking-[0.2em] uppercase">
            Contact
          </span>
          <span className="w-12 h-px bg-gradient-to-l from-transparent to-cyan/40" />
        </motion.div>
        
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-balance">
            Let&apos;s build something <br />
            <span className="text-gradient">remarkable together</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Open to cybersecurity, automation, cloud support, and computer engineering opportunities.
          </p>
        </motion.div>
        
        {/* Contact card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <GlassCard className="p-10 md:p-14 text-center" variant="elevated" glowOnHover>
            {/* Email link */}
            <motion.a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-3 text-xl md:text-2xl lg:text-3xl font-medium text-foreground hover:text-cyan transition-colors duration-300 group mb-10"
              whileHover={{ scale: 1.02 }}
            >
              <Mail className="w-6 h-6 md:w-7 md:h-7 group-hover:text-cyan transition-colors" />
              <span className="border-b-2 border-foreground/10 group-hover:border-cyan/40 transition-colors pb-1">
                {personalInfo.email}
              </span>
            </motion.a>
            
            {/* CTA Button */}
            <div className="mb-12">
              <MagneticButton href={`mailto:${personalInfo.email}`} variant="primary">
                <Send className="w-4 h-4" />
                Send a Message
              </MagneticButton>
            </div>
            
            {/* Divider */}
            <div className="flex items-center gap-6 mb-12">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
              <span className="text-[10px] font-mono text-muted-foreground/40 tracking-[0.2em]">
                OR CONNECT
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            </div>
            
            {/* Social links */}
            <div className="flex justify-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                >
                  <MagneticButton href={social.href} variant="secondary" external>
                    <social.icon className="w-4 h-4" />
                    <span className="text-sm">{social.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </MagneticButton>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
        
        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/[0.1]" />
            <span className="text-xs font-mono text-muted-foreground/30">
              {new Date().getFullYear()}
            </span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/[0.1]" />
          </div>
          
          <p className="text-sm text-muted-foreground/40">
            Thanks for visiting my portfolio! Feel free to say Hi :) 
          </p>
        </motion.footer>
      </div>
    </section>
  )
}
