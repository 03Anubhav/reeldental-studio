"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, GripVertical, ImageIcon, Volume2, VolumeX } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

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
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  const resetModal = () => {
    setFormSubmitted(false)
    setIsModalOpen(false)
  }

  return (
    <main className="bg-background text-foreground">
      <HeroSection onOpenModal={openModal} />
      <WhoThisIsForSection />
      <ArchitectureSection />
      {/* <WhatIRefineSection /> */}
      <SelectedWorkSection />
      <LandingPageSamplesSection />
      <CaseStudySection />
      <FounderSection />
      <SocialCardsSection />
      <AuditSection onOpenModal={openModal} />
      <FinalCTASection onOpenModal={openModal} />
      
      {isModalOpen && (
        <IntakeFormModal onClose={closeModal} onSubmit={handleSubmit} isSubmitted={formSubmitted} onReset={resetModal} />
      )}
    </main>
  )
}

function HeroSection({ onOpenModal }: { onOpenModal: () => void }) {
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 flex-1">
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
            <button 
              onClick={onOpenModal}
              className="group inline-flex min-w-[15rem] justify-center items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-4 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
            >
              <span>Book a Private Presence Audit</span>
              <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
            </button>
          </motion.div>
        </div>
        
        {/* Right side - Editorial visual treatment */}
        <div className="flex lg:col-span-5 xl:col-span-6 items-center justify-center mt-16 lg:mt-0">
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
            className="w-full max-w-md aspect-[4/5] relative overflow-hidden border border-border/40 bg-[#171717]"
          >
            <Image
              src="/stocks/editorial_clinic_image.jpg"
              alt="Editorial clinic interior with dramatic natural light"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#2A2A28]/20 via-[#1C1C1B]/30 to-[#111111]/40" />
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
            <div className="mt-10 w-11/12 aspect-[9/16] relative overflow-hidden rounded-[4px] border border-black/5">
              <Image
                src="/stocks/number_image.jpg"
                alt="Number image"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ArchitectureSection() {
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
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-[#f9f8f4]">
      <div className="max-w-6xl mx-auto">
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
        
        {/* Editorial taxonomy list */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
          className="mt-16 border-y border-border/80"
        >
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
        </motion.div>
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

function Reel({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }

  return (
    <div className="relative w-full h-full cursor-pointer overflow-hidden group bg-secondary/20" onClick={toggleMute}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        {isMuted ? (
          <VolumeX className="w-3 h-3 text-white/80" />
        ) : (
          <Volume2 className="w-3 h-3 text-white/80" />
        )}
      </div>
    </div>
  )
}

function AutoCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [images.length])

  return (
    <div className="relative w-full h-full overflow-hidden bg-secondary/20">
      {images.map((src, index) => (
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, x: 20 }}
          animate={{ 
            opacity: index === currentIndex ? 1 : 0,
            x: index === currentIndex ? 0 : -20
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={src}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
          />
        </motion.div>
      ))}
    </div>
  )
}

function SelectedWorkSection() {
  const reelCovers = [1, 2, 3]
  const carouselCovers = [1, 2, 3]
  const carouselImages = ["/stocks/carousel1.png", "/stocks/carousel2.png"]

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase mb-8"
        >
          SELECTED WORK
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-foreground mb-16"
        >
          What refinement looks like.
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Left Column - Content Assets */}
          <div className="space-y-24">
            {/* Reels Slot */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-8">01 — Video Assets (Reels)</p>
              <div className="grid grid-cols-3 gap-4">
                {reelCovers.map((i) => (
                  <div key={i} className="aspect-[9/16] bg-background border border-border/50 rounded-[4px] overflow-hidden group">
                    <Reel src="/stocks/reel1.mp4" />
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Slot */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-8">02 — Educational Assets (Carousels)</p>
              <div className="grid grid-cols-3 gap-4">
                {carouselCovers.map((i) => (
                  <div key={i} className="aspect-square bg-background border border-border/50 rounded-[4px] overflow-hidden group">
                    <AutoCarousel images={carouselImages} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Proof of Work */}
          <div className="space-y-24">
            {/* GMB Before/After Slot */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-8">03 — Google Presence Refinement</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[9/16] bg-background border border-border/50 rounded-[4px] overflow-hidden group p-2">
                  <div className="relative h-full w-full bg-secondary/50 rounded-[2px] overflow-hidden">
                    <Image src="/stocks/after_insta_transform.jpg" alt="Before" fill className="object-cover grayscale" />
                  </div>
                </div>
                <div className="aspect-[9/16] bg-background border border-border/50 rounded-[4px] overflow-hidden group p-2">
                  <div className="relative h-full w-full bg-secondary/50 rounded-[2px] border border-[#01be63]/20 overflow-hidden">
                    <Image src="/stocks/after_insta_transform.jpg" alt="After" fill className="object-cover" />
                  </div>
                </div>
              </div>
              <p className="mt-4 font-sans text-[10px] uppercase tracking-widest text-muted-foreground/30 text-center">Search Results Comparison</p>
            </div>

            {/* Instagram Before/After Slot */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground/50 uppercase mb-8">04 — Aesthetic Cohesion (Instagram)</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[9/16] bg-background border border-border/50 rounded-[4px] overflow-hidden group p-2">
                  <div className="relative h-full w-full bg-secondary/50 rounded-[2px] overflow-hidden">
                    <Image src="/stocks/after_insta_transform.jpg" alt="Before" fill className="object-cover grayscale" />
                  </div>
                </div>
                <div className="aspect-[9/16] bg-background border border-border/50 rounded-[4px] overflow-hidden group p-2">
                  <div className="relative h-full w-full bg-secondary/50 rounded-[2px] border border-[#01be63]/20 overflow-hidden">
                    <Image src="/stocks/after_insta_transform.jpg" alt="After" fill className="object-cover" />
                  </div>
                </div>
              </div>
              <p className="mt-4 font-sans text-[10px] uppercase tracking-widest text-muted-foreground/30 text-center">Feed Perception Shift</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LandingPageSamplesSection() {
  const samples = [
    {
      title: "Calm Premium Clinic",
      description: "A warm, reassuring design that feels calm, modern, and deeply trustworthy.",
      href: "/landing-calm-premium",
      color: "#f8f7f3"
    },
    {
      title: "Clinical Authority",
      description: "Professional, authoritative design that emphasizes clinical excellence and trust.",
      href: "/landing-clinical-authority",
      color: "#ffffff"
    },
    {
      title: "Education + Patient Flow",
      description: "Educational, patient-focused design with clear flow and guidance.",
      href: "/landing-education-patient-flow",
      color: "#fff7ed"
    }
  ]

  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48 bg-[#171717] text-white">
      <div className="max-w-6xl mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase mb-8"
        >
          Landing Page Samples
        </motion.p>
        
        <motion.h2 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-16"
        >
          Three different voices for three different clinics.
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {samples.map((sample, index) => (
            <motion.div
              key={sample.title}
              {...stagger}
              transition={{ ...stagger.transition, delay: 0.2 + index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link href={sample.href}>
                <div 
                  className="aspect-[4/3] rounded-[4px] overflow-hidden border border-white/10 mb-4 relative"
                  style={{ backgroundColor: sample.color }}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <div className="text-center">
                      <p className="font-serif text-2xl opacity-30">Preview</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-white">{sample.title}</h3>
                  <p className="text-sm text-white/60">{sample.description}</p>
                  <p className="text-[10px] font-mono tracking-wider text-white/40 uppercase pt-1">View sample →</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudySection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-32 md:py-48">
      <div className="max-w-[800px] mx-auto">
        <motion.p 
          {...fadeInUp}
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase text-center mb-16"
        >
          Case Study — Presence Refinement
        </motion.p>
        
        <motion.div {...fadeInUp} className="max-w-[640px] mx-auto mb-24">
          <p className="font-serif text-[clamp(20px,2.5vw,26px)] leading-[1.4] text-foreground text-center">
            "One clinic I worked with had a well-reviewed practice and an invisible Google presence. 
            After presence refinement, the profile began reflecting the actual quality of care inside."
          </p>
        </motion.div>

        {/* GMB BEFORE/AFTER EVIDENCE */}
        <motion.div 
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="bg-secondary/20 p-8 md:p-12 border border-border/40 rounded-[4px]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-muted-foreground/60 mb-4">Before Refinement</span>
              <div className="relative aspect-video overflow-hidden rounded-[2px] border border-black/5">
                <Image 
                  src="/stocks/after_insta_transform.jpg" 
                  alt="Google presence before refinement" 
                  fill
                  className="object-cover grayscale opacity-60"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-muted-foreground/60 mb-4">After Refinement</span>
              <div className="relative aspect-video overflow-hidden rounded-[2px] border border-[#01be63]/20">
                <Image 
                  src="/stocks/after_insta_transform.jpg" 
                  alt="Google presence after refinement" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          
          <p className="mt-12 font-sans text-[12px] text-muted-foreground/70 tracking-[0.05em] text-center italic">
            Same clinic. Twelve weeks apart.
          </p>
        </motion.div>
      </div>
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
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="md:col-span-2"
          >
            <div className="w-full aspect-[3/4] relative overflow-hidden rounded-[4px] mx-auto max-w-[160px] md:max-w-[280px] mb-8 md:mb-0 border border-black/5">
              <Image 
                src="/stocks/founder.jpg" 
                alt="Founder of ReelDental" 
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="md:col-span-3"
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
        </div>
      </div>
    </section>
  )
}

function SocialCardsSection() {
  const socials = [
    {
      handle: "@reeldentalstudio",
      platform: "Instagram",
      description: "Patient education. Behind-the-scenes. Practice presence.",
      cta: "Follow on Instagram →",
      href: "https://www.instagram.com/reeldentalstudio/",
      image: "/stocks/insta_dp.webp"
    },
    {
      handle: "anubhavbarnwal",
      platform: "LinkedIn",
      description: "Professional updates. Presence strategy. Industry thinking.",
      cta: "Connect on LinkedIn →",
      href: "https://www.linkedin.com/in/anubhavbarnwal/",
      image: "/stocks/linkedin_dp.png"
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
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-secondary border border-border/50">
                  <Image
                    src={social.image}
                    alt={`${social.handle} profile photo`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-foreground">{social.handle}</p>
                  <p className="text-[12px] tracking-[0.05em] text-muted-foreground">{social.platform}</p>
                </div>
              </div>
              <div className="h-px bg-border my-4" />
              <p className="text-[13px] leading-[1.5] text-muted-foreground">{social.description}</p>
              <a
                href={social.href}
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

function AuditSection({ onOpenModal }: { onOpenModal: () => void }) {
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
          <button
            onClick={onOpenModal}
            className="group inline-flex min-w-[15rem] justify-center items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-4 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
          >
            <span>Book a Private Presence Audit</span>
            <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
          </button>
          <p className="mt-[14px] text-[13px] text-muted-foreground/70">
            A focused review. No obligation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function FinalCTASection({ onOpenModal }: { onOpenModal: () => void }) {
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
          <button 
            onClick={onOpenModal}
            className="group inline-flex items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-5 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
          >
            <span>Book a Private Presence Audit</span>
            <ArrowUpRight className="ml-3 w-4 h-4 transition-colors duration-200 stroke-[1.5]" />
          </button>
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

function IntakeFormModal({ onClose, onSubmit, isSubmitted, onReset }: { onClose: () => void; onSubmit: (e: React.FormEvent) => void; isSubmitted: boolean; onReset: () => void }) {
  const [formData, setFormData] = useState({
    clinicName: "",
    city: "",
    googleLink: "",
    prompt: "",
    contact: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="bg-background border border-border rounded-[4px] w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {isSubmitted ? (
          <div className="p-8 md:p-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="font-serif text-4xl md:text-5xl tracking-tight text-foreground mb-8">
                Received.
              </p>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-base">
                <p>
                  I will review what you have shared and reach out within 48 hours if I believe the audit will be useful for your clinic.
                </p>
                <p>
                  Not every clinic is the right fit — and that is intentional. If we are aligned, I will send a time directly to your WhatsApp or email.
                </p>
              </div>
              <div className="mt-12 pt-8 border-t border-border">
                <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/50 uppercase">
                  ReelDental Studio — Private Presence Audit
                </p>
              </div>
              <div className="mt-8">
                <button
                  onClick={onReset}
                  className="group inline-flex items-center text-sm font-medium tracking-wide text-[#01be63] hover:opacity-80 transition-opacity"
                >
                  <span>Close</span>
                </button>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="p-8 md:p-12">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="font-serif text-4xl md:text-5xl tracking-tight text-foreground mb-4">
                  Tell me about your clinic.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base">
                  This takes under three minutes. I review every submission personally before scheduling.
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={onSubmit} className="space-y-8">
              {/* Clinic Name */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">01</span>
                  <label className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    Your clinic's name
                  </label>
                </div>
                <input
                  type="text"
                  name="clinicName"
                  value={formData.clinicName}
                  onChange={handleChange}
                  placeholder="e.g. Sharma Dental Studio"
                  required
                  className="w-full bg-background border border-border rounded-[4px] px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-[#01be63] transition-colors"
                />
              </div>

              {/* City */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">02</span>
                  <label className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    Where is your clinic located?
                  </label>
                </div>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City, State"
                  required
                  className="w-full bg-background border border-border rounded-[4px] px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-[#01be63] transition-colors"
                />
              </div>

              {/* Google Presence Link */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">03</span>
                  <label className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    Your Google Business profile or website link
                  </label>
                </div>
                <input
                  type="url"
                  name="googleLink"
                  value={formData.googleLink}
                  onChange={handleChange}
                  placeholder="Paste link here"
                  className="w-full bg-background border border-border rounded-[4px] px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-[#01be63] transition-colors"
                />
                <p className="text-[11px] text-muted-foreground/60">
                  If you don't have one, leave blank — that tells me something too.
                </p>
              </div>

              {/* What prompted this? */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">04</span>
                  <label className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    What made you look for this?
                  </label>
                </div>
                <textarea
                  name="prompt"
                  value={formData.prompt}
                  onChange={handleChange}
                  placeholder="In one or two lines — your clinic, the gap you sense."
                  maxLength={200}
                  rows={2}
                  className="w-full bg-background border border-border rounded-[4px] px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-[#01be63] transition-colors resize-none"
                />
              </div>

              {/* Contact */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground/40 tabular-nums">05</span>
                  <label className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    Best way to reach you
                  </label>
                </div>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="WhatsApp number or email"
                  required
                  className="w-full bg-background border border-border rounded-[4px] px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-[#01be63] transition-colors"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="group inline-flex min-w-full justify-center items-center border border-[#01be63] bg-transparent text-[#01be63] px-10 py-4 text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#01be63] hover:text-white"
                >
                  <span>Submit for Review</span>
                </button>
                <p className="mt-4 text-[11px] text-muted-foreground/60 text-center">
                  I respond within 48 hours. Only clinics aligned with the audit process are scheduled.
                </p>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  )
}
