"use client"

import { InteractiveLiquidField } from '@/components/interactive-liquid-field'
import { FloatingNav } from '@/components/floating-nav'
import { HeroScene } from '@/components/hero-scene'
import { AboutScene } from '@/components/about-scene'
import { SkillsScene } from '@/components/skills-scene'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { ProjectsScene } from '@/components/projects-scene'
import { CredentialsScene } from '@/components/credentials-scene'
import { ContactScene } from '@/components/contact-scene'

export default function HomePage() {
  return (
    <main className="relative z-10 min-h-screen">
      {/* Interactive background */}
      <InteractiveLiquidField />
      
      {/* Floating navigation */}
      <FloatingNav />
      
      {/* Scene sections */}
      <HeroScene />
      <AboutScene />
      <SkillsScene />
      <ExperienceTimeline />
      <ProjectsScene />
      <CredentialsScene />
      <ContactScene />
    </main>
  )
}
