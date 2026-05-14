'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

export default function ClinicalAuthorityPage() {
  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#292524] font-sans selection:bg-[#0D9488]/10">
      {/* Navigation */}
      <nav className="border-b border-[#E7E5E4] sticky top-0 bg-[#FDFCFB]/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[#78716C] hover:text-[#292524] transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono text-xs uppercase tracking-widest">Back to Portfolio</span>
          </Link>
          <div className="font-serif italic text-xl tracking-tight">Clinical Authority.</div>
          <button className="hidden md:block bg-[#292524] text-[#FDFCFB] px-6 py-2.5 text-sm font-medium hover:bg-[#44403C] transition-colors">
            Request Consultation
          </button>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-[#E7E5E4]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10">
              <motion.div {...fadeInUp}>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#0D9488] font-bold">Specialist-Led Care</span>
                <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.1] tracking-tight">
                  Precision in diagnosis. <br />
                  <span className="text-[#78716C]">Clarity in care.</span>
                </h1>
                <p className="mt-8 text-xl text-[#57534E] leading-relaxed max-w-2xl">
                  A specialist-led dental consultation designed for patients who value clinical expertise over marketing promises. We solve complex dental concerns through a diagnosis-first approach.
                </p>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
                <button className="group flex items-center gap-4 bg-[#292524] text-[#FDFCFB] px-10 py-5 text-lg font-medium hover:bg-[#44403C] transition-all">
                  Request a clinical consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#0D9488]" />
                </button>
              </motion.div>
            </div>
            <div className="lg:col-span-5">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="aspect-[4/5] bg-[#F5F5F4] relative border border-[#E7E5E4] overflow-hidden"
              >
                <Image
                  src="/stocks/dentist_consult_patient_2.png"
                  alt="Dentist consulting a patient in a clinical setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Diagnostic Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-3xl">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">Identifying the root cause.</h2>
            <p className="mt-6 text-[#57534E] text-lg">We address common clinical indicators that require structured investigation before intervention.</p>
          </motion.div>

          <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E7E5E4] border border-[#E7E5E4]">
            {[
              { title: "Persistent Discomfort", desc: "Unresolved sensitivity or localized pain that hasn't responded to standard care." },
              { title: "Aesthetic Wear", desc: "Systemic wear patterns or misalignment impacting both function and appearance." },
              { title: "Structural Instability", desc: "Concerns regarding long-term durability, missing teeth, or failing previous work." },
              { title: "Unclear Diagnosis", desc: "Seeking a definitive second opinion on complex or multi-step treatment plans." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 space-y-6 hover:bg-[#FDFCFB] transition-colors"
              >
                <div className="w-10 h-10 bg-[#F5F5F4] flex items-center justify-center rounded-sm">
                  <span className="font-mono text-sm text-[#0D9488]">0{i + 1}</span>
                </div>
                <h3 className="font-serif text-2xl leading-tight">{item.title}</h3>
                <p className="text-[#78716C] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Patients Delay */}
      <section className="py-24 md:py-32 bg-[#F5F5F4] border-y border-[#E7E5E4]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp}>
              <div className="aspect-video bg-white border border-[#E7E5E4] relative overflow-hidden">
                <Image
                  src="/stocks/dentist_look_xray.png"
                  alt="Dentist reviewing X-ray imaging with a patient"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl leading-tight text-[#292524]">Why complex dental care is often delayed.</h2>
              <div className="space-y-6 text-lg text-[#57534E] leading-relaxed">
                <p>Most patients wait not because of cost or fear of the procedure, but because of <strong>uncertainty</strong>.</p>
                <p>A lack of clinical clarity leads to hesitation. When you don't fully understand the <em>why</em> behind a recommendation, it's natural to pause.</p>
                <p className="text-[#292524] font-medium italic border-l-2 border-[#0D9488] pl-6">
                  "Our goal is to replace hesitation with a clinical roadmap based on evidence, not sales."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. How the Consultation Works */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <motion.h2 {...fadeInUp} className="font-serif text-4xl md:text-5xl leading-tight">The path to clinical resolution.</motion.h2>
            <motion.p {...fadeInUp} transition={{ delay: 0.1 }} className="mt-6 text-[#78716C] text-lg">A structured three-step process to define your treatment path.</motion.p>
          </div>

          <div className="mt-20 grid lg:grid-cols-3 gap-12">
            {[
              { 
                step: "01", 
                title: "Diagnostic Review", 
                desc: "A thorough assessment of your clinical history, previous treatments, and current primary concerns." 
              },
              { 
                step: "02", 
                title: "Clinical Assessment", 
                desc: "Detailed examination using high-definition imaging and diagnostic tools to identify underlying issues." 
              },
              { 
                step: "03", 
                title: "Treatment Roadmap", 
                desc: "A comprehensive report outlining our findings and a step-by-step path to resolution with full cost transparency." 
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp}
                transition={{ delay: i * 0.15 }}
                className="relative p-10 border border-[#E7E5E4] space-y-6"
              >
                <span className="absolute top-0 left-10 -translate-y-1/2 bg-[#0D9488] text-[#FDFCFB] px-3 py-1 font-mono text-xs tracking-widest">{item.step}</span>
                <h3 className="font-serif text-2xl pt-4">{item.title}</h3>
                <p className="text-[#57534E] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Doctor Credibility */}
      <section className="py-24 md:py-40 bg-[#292524] text-[#FDFCFB] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div {...fadeInUp} className="space-y-10 order-2 lg:order-1">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#0D9488] font-bold">The Specialist</span>
              <h2 className="font-serif text-4xl md:text-6xl leading-tight">Led by clinical expertise.</h2>
              <div className="space-y-6 text-[#A8A29E] text-lg leading-relaxed">
                <p>The clinic is led by specialist clinicians with advanced training in restorative and surgical dentistry.</p>
                <p>Our focus is exclusively on cases that require a higher level of clinical oversight and technical precision.</p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-[#44403C]">
                <div>
                  <p className="text-3xl font-serif text-white">12+</p>
                  <p className="text-xs font-mono uppercase tracking-widest mt-2 text-[#78716C]">Years Practice</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-white">4,000+</p>
                  <p className="text-xs font-mono uppercase tracking-widest mt-2 text-[#78716C]">Successful Cases</p>
                </div>
              </div>
            </motion.div>
            <div className="order-1 lg:order-2">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-[4/5] bg-[#44403C] relative border border-[#57534E] overflow-hidden"
              >
                <Image
                  src="/stocks/dentist1.png"
                  alt="Lead clinician in the practice"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292524]/80 via-transparent to-transparent pointer-events-none" aria-hidden />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials / Trust */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h2 {...fadeInUp} className="font-serif text-4xl md:text-5xl leading-tight">Professional outcomes.</motion.h2>
          <div className="mt-20 grid gap-12 text-left">
            {[
              "After months of conflicting advice, I finally received a clear explanation and a path forward. The focus was entirely on the clinical reality of my situation.",
              "Precise, calm, and professional. The consultation gave me the confidence to proceed with a complex restoration that I had been delaying for years."
            ].map((quote, i) => (
              <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="border-l-2 border-[#E7E5E4] pl-10 py-4">
                <p className="text-2xl font-serif italic text-[#57534E] leading-relaxed">"{quote}"</p>
                <p className="mt-6 font-mono text-xs uppercase tracking-widest text-[#78716C]">Verified Patient Review</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-24 md:py-32 bg-[#F5F5F4] border-y border-[#E7E5E4]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-16">Clinical FAQ</h2>
          <div className="space-y-6">
            {[
              "What is included in the initial diagnostic session?",
              "Do I need to bring previous X-rays or records?",
              "How long does the consultation take?",
              "What happens if my case is not suitable for this clinic?"
            ].map((q, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp}
                className="bg-white border border-[#E7E5E4] p-6 flex justify-between items-center cursor-pointer hover:border-[#0D9488]/30 transition-colors"
              >
                <span className="font-medium text-lg">{q}</span>
                <ChevronDown className="w-5 h-5 text-[#A8A29E]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Single CTA */}
      <section className="py-24 md:py-40 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight">Your clinical roadmap <br />starts here.</h2>
            <p className="mt-8 text-xl text-[#57534E] max-w-2xl mx-auto leading-relaxed">
              Book a diagnostic session to receive an expert assessment of your clinical needs and a clear path to resolution.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <button className="bg-[#292524] text-[#FDFCFB] px-12 py-6 text-xl font-medium hover:bg-[#44403C] transition-all hover:shadow-2xl hover:shadow-[#292524]/10">
              Book your diagnostic session
            </button>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A29E]">
              Clinical Authority Dental Studio — Limited availability for new cases.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-[#E7E5E4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif italic text-lg tracking-tight">Clinical Authority.</div>
          <div className="flex gap-10 font-mono text-[10px] uppercase tracking-widest text-[#A8A29E]">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>© 2026 Clinical Authority</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
