"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, GripVertical, ImageIcon } from "lucide-react"
import Image from "next/image"
import { useCallback, useRef, useState } from "react"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] }
}

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
}

export default function ReelDentalPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroSection />
      <WhoThisIsForSection />
      <ArchitectureSection />
      <EditorialRhythmImageSection />
      <WhatIRefineSection />
      <TestimonialsSection />
      <FounderSection />
      <SocialCardsSection />
      <SelectedWorkSection />
      <BeforeAfterSliderSection />
      <AuditSection />
      <FinalCTASection />
    </main>
  )
}

function HeroSection() {
  return (
    <section className="min-h-[100vh] flex flex-col px-6 md:px-12 lg:px-24 pt-36 md:pt-44 pb-28 md:pb-36 relative">
      {/* Availability indicator - pulse */}
      <motion.div 
        {...fadeInUp}
        className="flex items-center gap-2 mb-16"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-muted-foreground/40 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-muted-foreground/60"></span>
        </span>
        <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
          Available for Q3 Audits
        </span>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 flex-1">
        {/* Left side - Content (offset from center) */}
        <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center">
          <motion.h1 
            {...fadeInUp}
            className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.03] text-foreground"
          >
            Your clinic is respected offline.
            <br />
            <span className="text-muted-foreground/70">Does it look that way online?</span>
          </motion.h1>
          
          <motion.p 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.15 }}
            className="mt-12 text-base md:text-lg font-normal text-muted-foreground leading-relaxed max-w-[65ch]"
          >
            I help dental clinics look trusted, premium, and easy to book online. Through Google presence, patient-facing content, and booking-ready digital assets.
          </motion.p>
          
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.3 }}
            className="mt-12"
          >
            <a 
              href="#audit" 
              className="group inline-flex min-w-[15rem] justify-center items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-4 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
            >
              <span>Book a Private Presence Audit</span>
              <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
            </a>
          </motion.div>
        </div>
        
        {/* Right side - Editorial visual treatment */}
        <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 items-center justify-center">
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
            className="w-full max-w-md aspect-[4/5] relative overflow-hidden border border-border/40 bg-[#171717]"
          >
            <Image
              src="/placeholder.svg"
              alt="Editorial clinic interior with dramatic natural light"
              fill
              className="object-cover opacity-50"
            />
            {/* Replace with a moody editorial clinic interior photo */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2A2A28] via-[#1C1C1B] to-[#111111]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.16),transparent_48%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.09)_50%,transparent_58%)]" />
            <div className="absolute inset-x-7 top-9 h-[1px] bg-white/20" />
            <div className="absolute right-8 top-12 bottom-12 w-[1px] bg-white/15" />
            <div className="absolute left-7 bottom-8">
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
                Editorial Clinic Interior
              </p>
              <p className="mt-2 font-serif text-white/90 text-lg leading-tight max-w-[15rem]">
                The room where precision lives.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Positioning strip */}
      <motion.div 
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.5 }}
        className="mt-auto pt-24"
      >
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/50 uppercase">
          Dental-focused <span className="mx-4 text-border">—</span> Premium-minded <span className="mx-4 text-border">—</span> Refined in scope
        </p>
      </motion.div>
    </section>
  )
}

function WhoThisIsForSection() {
  const outcomes = [
    "A sharper Google first impression.",
    "Better patient-facing content.",
    "A more premium and coherent online presence.",
    "A cleaner path for patients or family members to inquire or book."
  ]

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-start">
          <motion.div {...fadeInUp} className="space-y-10">
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground text-balance">
              For clinics that are already good, but do not yet look exceptional online.
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-[65ch]">
              Some clinics are clinically strong, respected locally, and trusted by patients offline, yet their digital presence still feels ordinary, outdated, or disconnected.
            </p>
            <ul className="mt-16 space-y-6">
              {outcomes.map((outcome, index) => (
                <motion.li 
                  key={index}
                  {...stagger}
                  transition={{ ...stagger.transition, delay: 0.25 + index * 0.1 }}
                  className="flex items-start gap-6"
                >
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-foreground leading-relaxed max-w-[65ch]">{outcome}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.15 }}
            className="lg:pl-6 border-l border-border/60"
          >
            <p className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-foreground">
              73%
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground/60">
            Of patients in Tier 1 and 2 cities now search for a doctor online before visiting or calling.
            </p>
            <p className="mt-8 text-lg md:text-xl leading-relaxed text-foreground/85 max-w-md">
              "Patients decide trust before they decide treatment. Your first impression is your waiting room now."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function BeforeAfterSliderSection() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }, [])

  const handleMouseDown = () => {
    isDragging.current = true
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-40 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase text-center mb-8"
        >
          The Transformation
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground text-center"
        >
          Before / After Perception Shift
          <span className="text-muted-foreground/30">.</span>
        </motion.h2>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.15 }}
          className="mt-8 text-muted-foreground text-center max-w-[65ch] mx-auto text-base md:text-lg"
        >
          Drag to reveal the transformation.
        </motion.p>
        
        {/* Before/After Slider */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-16"
        >
          <div 
            ref={containerRef}
            className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            onTouchMove={handleTouchMove}
          >
            {/* After image (background) */}
            <div className="absolute inset-0 bg-[#E0E0DC] flex items-center justify-center">
              <Image
                src="/placeholder.svg"
                alt="After refinement clinic shot"
                fill
                className="object-cover opacity-35"
              />
              <div className="text-center">
                <ImageIcon className="w-16 h-16 text-muted-foreground/20 stroke-[0.5] mx-auto" />
                <span className="mt-4 block text-muted-foreground/40 font-mono text-xs tracking-wide uppercase">
                  After Refinement
                </span>
              </div>
            </div>
            
            {/* Before image (foreground, clipped) */}
            <div 
              className="absolute inset-0 bg-[#D0D0CC] flex items-center justify-center"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="/icon.svg"
                alt="Before refinement clinic shot"
                fill
                className="object-cover opacity-25"
              />
              <div className="text-center">
                <ImageIcon className="w-16 h-16 text-muted-foreground/30 stroke-[0.5] mx-auto" />
                <span className="mt-4 block text-muted-foreground/50 font-mono text-xs tracking-wide uppercase">
                  Before
                </span>
              </div>
            </div>
            
            {/* Slider handle */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-lg"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              {/* Handle grip */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border/50">
                <GripVertical className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
            
            {/* Labels */}
            <div className="absolute bottom-6 left-6">
              <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/70 uppercase bg-background/80 px-3 py-1.5">
                Before
              </span>
            </div>
            <div className="absolute bottom-6 right-6">
              <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/70 uppercase bg-background/80 px-3 py-1.5">
                After
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ArchitectureSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-[#f9f8f4]">
      <div className="max-w-5xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase text-center mb-8"
        >
          Methodology
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground text-center text-balance"
        >
          The Architecture of Perception
        </motion.h2>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-12 text-muted-foreground leading-relaxed text-center text-base md:text-lg max-w-[65ch] mx-auto"
        >
          Great dentistry can still look ordinary online when presentation lacks structure. This framework aligns every layer patients see before they choose.
        </motion.p>
        
        {/* <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
          className="mt-24"
        >
        </motion.div> */}
        
        {/* Process diagram visual */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          className="mt-20 relative"
        >
          <div className="border border-[#d8d4cc] bg-[#f9f8f4] p-6 md:p-10">
            <div className="space-y-4">
              {[
                "01 — Google Presence",
                "02 — Patient-Facing Media",
                "03 — Booking Assets",
                "04 — Presence Refinement"
              ].map((layer, index) => (
                <div
                  key={layer}
                  className="grid grid-cols-12 items-center gap-4 border border-[#d8d4cc] bg-white/70 px-4 md:px-6 py-4"
                >
                  <span className="col-span-9 md:col-span-10 font-serif text-lg md:text-2xl text-foreground tracking-tight">
                    {layer}
                  </span>
                  <span
                    className="col-span-3 md:col-span-2 h-[2px] bg-border"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function EditorialRhythmImageSection() {
  return (
    <section className="py-10 md:py-16">
      <div className="w-full h-[34vh] min-h-[260px] max-h-[420px] relative overflow-hidden">
        <Image
          src="/placeholder.svg"
          alt="Editorial close crop of clinic surface and light"
          fill
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35" />
      </div>
    </section>
  )
}

function WhatIRefineSection() {
  const items = [
    {
      title: "Google Presence",
      description: "A clinic that cannot be found is a clinic that does not exist."
    },
    {
      title: "Patient-Facing Media",
      description: "Content that reflects the quality of your clinic before anyone walks in."
    },
    {
      title: "Booking Assets",
      description: "The page they land on before they call you."
    },
    {
      title: "Presence Refinement",
      description: "Every digital touchpoint, aligned."
    }
  ]

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48">
      <div className="max-w-6xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase text-center mb-8"
        >
          The Mastery
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground text-center mb-16"
        >
          What I Refine
        </motion.h2>
        
        {/* Editorial taxonomy list */}
        <div className="mt-8 border-y border-border/80">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              {...stagger}
              transition={{ ...stagger.transition, delay: 0.2 + index * 0.1 }}
              className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-border/70 last:border-b-0"
            >
              <span className="md:col-span-1 font-serif text-sm text-muted-foreground/40 tabular-nums">
                0{index + 1}
              </span>
              <h3 className="md:col-span-4 font-serif text-2xl md:text-4xl tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="md:col-span-7 text-muted-foreground leading-relaxed text-base md:text-lg md:pt-1 max-w-[65ch]">
                <span className="text-foreground/50 mr-3">——</span>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SelectedWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-secondary/50 overflow-hidden">
      <div className="px-6 md:px-12 lg:px-24 mb-16">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase mb-8"
        >
          Selected Work
        </motion.p>
        
        {/* <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl tracking-tight leading-[1.05] text-foreground max-w-[12ch]"
        >
          Visual Strategy for Premium Dental Clinics
        </motion.h2> */}
      </div>
      
      {/* Visual evidence panel */}
      <div className="px-6 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="aspect-[16/10] border border-border/60 relative overflow-hidden bg-black">
              <Image
                src="/placeholder.svg"
                alt="Dark editorial clinic interior with dramatic window light and architectural framing"
                fill
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.18),transparent_45%)]" />
              <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/20 to-black/60" />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-border/40" />
              <div className="absolute left-6 bottom-6">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/70">Visual Evidence</p>
                <p className="mt-2 font-serif text-white text-xl md:text-2xl">Editorial clinic environment, no stock cues.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col justify-center"
          >
            <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/60 uppercase mb-6">
              Visual Strategy
            </p>
            <h3 className="font-serif text-3xl md:text-5xl text-foreground mb-8 leading-[1.08]">
            The same clinic. Two very different first impressions.
            </h3>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8 max-w-[65ch]">
              Left is what patients usually see: generic and forgettable. Right is what premium looks like: controlled light, architectural framing, and clear trust cues.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="font-serif text-sm text-muted-foreground/40">01</span>
                <span className="text-sm text-foreground">Consistent color and tonal discipline</span>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-serif text-sm text-muted-foreground/40">02</span>
                <span className="text-sm text-foreground">Composition that feels architectural, not casual</span>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-serif text-sm text-muted-foreground/40">03</span>
                <span className="text-sm text-foreground">A visual language aligned with clinical precision</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function BeforeAfterSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48">
      <div className="max-w-5xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase text-center mb-8"
        >
          The Transformation
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.15] text-foreground text-center mb-8"
        >
          The Shift in Perception
        </motion.h2>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.15 }}
          className="text-muted-foreground text-center mb-24 max-w-xl mx-auto text-lg"
        >
          How refinement transforms the way clinics are perceived online.
        </motion.p>
        
        <div className="space-y-24">
          {/* Google Presence Before/After */}
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
          >
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-10 text-center">
              Google Presence
            </p>
            <div className="grid md:grid-cols-2 gap-6 md:gap-1">
              <div className="border border-border p-10 md:p-16">
                <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-10">Before</p>
                <div className="aspect-video bg-[#E8E8E4] flex items-center justify-center">
                  <span className="text-muted-foreground/30 text-sm font-mono">Preview</span>
                </div>
              </div>
              <div className="border border-border p-10 md:p-16 relative">
                <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-10">After</p>
                <div className="aspect-video bg-[#E8E8E4] flex items-center justify-center">
                  <span className="text-muted-foreground/30 text-sm font-mono">Preview</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Instagram Aesthetic Before/After */}
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.3 }}
          >
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-10 text-center">
              Instagram Aesthetic
            </p>
            <div className="grid md:grid-cols-2 gap-6 md:gap-1">
              <div className="border border-border p-10 md:p-16">
                <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-10">Before</p>
                <div className="aspect-video bg-[#E8E8E4] flex items-center justify-center">
                  <span className="text-muted-foreground/30 text-sm font-mono">Preview</span>
                </div>
              </div>
              <div className="border border-border p-10 md:p-16 relative">
                <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-10">After</p>
                <div className="aspect-video bg-[#E8E8E4] flex items-center justify-center">
                  <span className="text-muted-foreground/30 text-sm font-mono">Preview</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function DifferenceSection() {
  const points = [
    "Dental-focused, not broad-market.",
    "Presence-led, not platform-led.",
    "Structured and refined, not cluttered."
  ]

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          {...fadeInUp}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground text-center text-balance"
        >
          This is not content. This is perception management.
        </motion.h2>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="mt-12 text-muted-foreground leading-relaxed text-center max-w-[65ch] mx-auto text-base md:text-lg"
        >
          Most marketers begin with platforms and packages. I begin with perception. The question is not only whether your clinic is online, but whether it looks refined, current, and easy to choose.
        </motion.p>
        
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-20 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12"
        >
          {points.map((point, index) => (
            <span key={index} className="text-sm text-foreground whitespace-nowrap">
              {point}
              {index < points.length - 1 && <span className="hidden md:inline ml-12 text-border/50">—</span>}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48">
      <div className="max-w-[640px] mx-auto py-20 md:py-24">
        <motion.div {...fadeInUp}>
          <p className="font-serif text-[clamp(18px,2vw,22px)] leading-[1.5] text-foreground text-left">
            One clinic I worked with had a well-reviewed practice and an invisible Google presence.
          </p>
          <p className="mt-6 font-serif text-[clamp(18px,2vw,22px)] leading-[1.5] text-foreground text-left">
            After presence refinement, the profile began reflecting the actual quality of care inside.
          </p>
        </motion.div>
      </div>

      {/* FIX 1 — BEFORE/AFTER GOOGLE PRESENCE */}
      <motion.div 
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.2 }}
        className="max-w-[800px] mx-auto mt-[48px]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="flex flex-col">
            <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-2">
              Before
            </span>
            {/* TODO: Replace src path with actual filename provided by client */}
            <img 
              src="./images/google-before.jpg" 
              alt="Google presence before refinement" 
              width="100%" 
              style={{ display: 'block', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.08)' }} 
              loading="lazy"
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col">
            <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-2">
              After
            </span>
            {/* TODO: Replace src path with actual filename provided by client */}
            <img 
              src="./images/google-after.jpg" 
              alt="Google presence after refinement" 
              width="100%" 
              style={{ display: 'block', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.08)' }} 
              loading="lazy"
            />
          </div>
        </div>
        
        <p className="mt-4 font-sans text-[12px] text-muted-foreground tracking-[0.05em] text-center">
          Same clinic. Twelve weeks apart.
        </p>
      </motion.div>
    </section>
  )
}

function FounderSection() {
  return (
    <section id="founder" className="px-6 md:px-12 lg:px-24 pb-20">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="pt-20">
          <div className="w-10 h-px bg-[#01be63]/55 mx-auto" />
        </motion.div>
        <div className="mt-10 grid md:grid-cols-5 gap-10 md:gap-20 items-center">
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="md:col-span-3 order-2 md:order-1"
          >
            <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase mb-4">
              Behind ReelDental
            </p>
            <div className="max-w-[480px] space-y-6 border-l-2 border-[#01be63] pl-6">
              <p className="text-foreground leading-[1.7]">
                I work at the intersection of dental presentation, patient-facing content, and online first impression.
              </p>
              <p className="text-foreground leading-[1.7]">
                My focus is simple: helping private dental clinics present themselves online with more clarity, more polish, and more intent.
              </p>
              <p className="pt-2 font-serif italic text-[18px] text-[#01be63]">
                Not louder. Better.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="md:col-span-2 order-1 md:order-2"
          >
            {/* Replace this div with <img> when portrait photo is ready. Use same border-radius and border. */}
            <div 
              className="w-full aspect-[3/4] bg-secondary border border-black/5 rounded-[4px] mx-auto max-w-[160px] md:max-w-[280px] mb-8 md:mb-0 flex items-center justify-center"
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-black/25">
                Portrait
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function SocialCardsSection() {
  const socials = [
    {
      handle: "@reeldental",
      platform: "Instagram",
      description: "Patient education. Behind-the-scenes. Practice presence.",
      cta: "Follow on Instagram →"
    },
    {
      handle: "ReelDental",
      platform: "LinkedIn",
      description: "Professional updates. Presence strategy. Industry thinking.",
      cta: "Connect on LinkedIn →"
    }
  ]

  return (
    <section id="connect" className="px-6 md:px-12 lg:px-24 py-16 md:py-20 bg-secondary/40">
      <div className="max-w-[640px] mx-auto">
        <motion.div {...fadeInUp} className="grid md:grid-cols-2 gap-6">
          {socials.map((social, index) => (
            <motion.div
              key={social.platform}
              {...stagger}
              transition={{ ...stagger.transition, delay: 0.1 + index * 0.1 }}
              className="group bg-background border border-border/70 rounded-md p-6 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:border-[#01be63]/45 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)]"
            >
              <div className="flex items-center gap-4">
                <div
                  aria-label="Profile photo placeholder"
                  className="w-14 h-14 rounded-full bg-secondary"
                />
                <div>
                  <p className="text-[14px] font-medium text-foreground">{social.handle}</p>
                  <p className="text-[12px] tracking-[0.05em] text-muted-foreground">{social.platform}</p>
                </div>
              </div>
              <div className="h-px bg-border my-4" />
              <p className="text-[13px] leading-[1.5] text-muted-foreground">{social.description}</p>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[13px] text-foreground transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#01be63]"
              >
                {social.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function AuditSection() {
  const steps = [
    {
      number: "01",
      label: "Submit",
      description: "Share your clinic name and key digital touchpoints."
    },
    {
      number: "02",
      label: "Review",
      description: "I assess your Google presence, content, and booking path."
    },
    {
      number: "03",
      label: "Receive",
      description: "You get focused observations and priority areas — not a bloated report."
    },
    {
      number: "04",
      label: "Decide",
      description: "If aligned, we discuss what should be refined first."
    }
  ]

  return (
    <section id="presence-audit" className="px-6 md:px-12 lg:px-24 pb-[100px]">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div {...fadeInUp} className="pt-24 md:pt-24">
          <div className="w-10 h-px bg-[#01be63]/55 mx-auto" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="mt-10 font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground"
        >
          Start with a Private Presence Audit
        </motion.h2>

        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-5 text-muted-foreground leading-relaxed text-base max-w-[520px] mx-auto"
        >
          Before refining anything, I assess how your clinic currently appears online — and where that presentation weakens trust, polish, or ease of action.
        </motion.p>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
        >
          {steps.map((step, index) => (
            <div key={step.number} className="relative px-6 py-5 text-left md:min-h-[150px]">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-5 right-0 w-px h-[calc(100%-2.5rem)] bg-border" />
              )}
              <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                {step.number}
              </p>
              <p className="mt-3 font-serif text-xl text-foreground">{step.label}</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          className="mt-14"
        >
          <a
            href="#contact"
            className="group inline-flex min-w-[15rem] justify-center items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-4 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
          >
            <span>Book a Private Presence Audit</span>
            <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
          </a>
          <p className="mt-[14px] text-[13px] text-muted-foreground/70">
            A focused review. No obligation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function FinalCTASection() {
  return (
    <section id="contact" className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-[#000000] text-white">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2 
          {...fadeInUp}
          className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.15]"
        >
          Ready to refine how your clinic is perceived online?
        </motion.h2>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="mt-12 text-white/60 leading-relaxed text-lg"
        >
          Start with a Private Presence Audit. A focused review of how your clinic currently appears across Google, content, and booking touchpoints.
        </motion.p>
        
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-16"
        >
          <a 
            href="mailto:hello@reeldental.com" 
            className="group inline-flex items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-5 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
          >
            <span>Book a Private Presence Audit</span>
            <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
          </a>
        </motion.div>
        
        <motion.p 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
          className="mt-24 font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase"
        >
          ReelDental Studio — Premium Digital Presence for Dental Clinics
        </motion.p>
      </div>
    </section>
  )
}
