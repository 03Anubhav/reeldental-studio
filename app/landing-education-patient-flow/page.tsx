'use client'

import { ArrowLeft, Check, Plus, Minus, HelpCircle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
}

export default function EducationPatientFlowPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#4A443F] font-sans selection:bg-[#C5A267]/20">
      {/* Navigation */}
      <nav className="border-b border-[#E8E2D9] sticky top-0 bg-[#FAF9F6]/90 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[#8C8379] hover:text-[#4A443F] transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Back to Portfolio</span>
          </Link>
          <div className="font-serif text-xl tracking-wide text-[#4A443F]">Studio Longevity.</div>
          <button className="bg-[#C5A267] text-white px-7 py-2.5 text-sm font-medium hover:bg-[#B38F56] transition-colors rounded-full shadow-sm">
            Book Checkup
          </button>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp} className="space-y-8">
              <span className="inline-block px-4 py-1.5 bg-[#E8E2D9] rounded-full text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8379]">Preventive Excellence</span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-[#2D2926]">
                Smart care for your <span className="italic">future smile.</span>
              </h1>
              <p className="text-xl text-[#6B635B] leading-relaxed max-w-xl">
                We believe the best dental treatment is the one you never need. Our prevention-first approach is designed to save you from complex procedures, unnecessary pain, and high costs later.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button className="bg-[#4A443F] text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-[#2D2926] transition-all shadow-lg shadow-[#4A443F]/10">
                  Book a first checkup
                </button>
                <button className="bg-transparent border border-[#E8E2D9] text-[#4A443F] px-10 py-5 rounded-full text-lg font-medium hover:bg-[#E8E2D9]/50 transition-all">
                  Our Philosophy
                </button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] bg-[#E8E2D9] rounded-3xl relative overflow-hidden shadow-inner"
            >
              <Image
                src="/stocks/patient_smile.png"
                alt="Patient with a healthy, relaxed smile"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Comparison Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 {...fadeInUp} className="font-serif text-4xl md:text-5xl text-[#2D2926]">Early action is smarter than waiting.</motion.h2>
            <motion.p {...fadeInUp} transition={{ delay: 0.1 }} className="mt-6 text-[#6B635B] text-lg">Compare the path of preventive care versus reactive treatment.</motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Early Care */}
            <motion.div {...fadeInUp} className="bg-[#FAF9F6] p-10 rounded-3xl border border-[#E8E2D9]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-[#C5A267] rounded-full flex items-center justify-center">
                  <Plus className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-2xl">The Preventive Path</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Early detection of micro-cavities.",
                  "Painless, routine maintenance.",
                  "Predictable, low annual costs.",
                  "Complete peace of mind."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-[#6B635B]">
                    <Check className="w-5 h-5 text-[#C5A267] flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Delayed Care */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-white p-10 rounded-3xl border border-[#E8E2D9] border-dashed">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-[#8C8379] rounded-full flex items-center justify-center">
                  <Minus className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-2xl text-[#8C8379]">The Reactive Path</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Larger fillings or root canals later.",
                  "Potential for unexpected pain.",
                  "Significant, unplanned dental bills.",
                  "Constant underlying worry."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-[#8C8379]">
                    <Minus className="w-5 h-5 text-[#8C8379] flex-shrink-0 mt-1 opacity-50" />
                    <span className="opacity-70">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <motion.div {...fadeInUp} className="mt-16 aspect-[21/9] bg-[#FAF9F6] rounded-3xl border border-[#E8E2D9] relative overflow-hidden flex">
            <div className="relative flex-1 min-w-0">
              <Image
                src="/stocks/dental_chair.png"
                alt="Modern dental treatment chair in the clinic"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <div className="relative flex-1 min-w-0 border-l border-[#E8E2D9]">
              <Image
                src="/stocks/dental_mirror.png"
                alt="Dental mirror used during preventive examination"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Benefits of Preventive Visits */}
      <section className="py-24 md:py-32 bg-[#F2EFE9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp} className="order-2 lg:order-1">
              <div className="aspect-[4/3] bg-white rounded-3xl relative overflow-hidden shadow-sm">
                <Image
                  src="/stocks/dentist_treat_patient_2.png"
                  alt="Gentle in-chair dental care during a checkup"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="order-1 lg:order-2 space-y-10">
              <h2 className="font-serif text-4xl md:text-5xl leading-tight text-[#2D2926]">Why regular visits are your best investment.</h2>
              <div className="space-y-8">
                {[
                  { title: "Longevity", desc: "Keeping your natural teeth healthy and functional for a lifetime." },
                  { title: "Confidence", desc: "A clean, healthy smile that you never have to worry about." },
                  { title: "Efficiency", desc: "Faster, simpler appointments that respect your busy schedule." }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <h3 className="font-serif text-2xl text-[#2D2926]">{item.title}</h3>
                    <p className="text-[#6B635B] leading-relaxed text-lg">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. What a first checkup includes */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-serif text-4xl md:text-5xl text-[#2D2926]">What to expect.</h2>
            <p className="mt-6 text-[#6B635B] text-lg">Your first preventive visit is designed to be thorough yet comfortable.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: "Digital Scan", desc: "High-resolution imaging to see what's happening beneath the surface." },
              { title: "Gentle Clean", desc: "Professional removal of plaque and tartar for optimal gum health." },
              { title: "Oral Health Audit", desc: "A comprehensive check of your teeth, gums, and soft tissues." },
              { title: "Custom Plan", desc: "A simple, practical guide for your home care and future visits." }
            ].map((item, i) => (
              <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="space-y-4">
                <div className="w-12 h-12 bg-[#FAF9F6] rounded-xl flex items-center justify-center border border-[#E8E2D9]">
                  <span className="font-serif text-lg text-[#C5A267]">{i + 1}</span>
                </div>
                <h3 className="font-serif text-xl text-[#2D2926]">{item.title}</h3>
                <p className="text-[#8C8379] leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Doctor / Clinic Trust */}
      <section className="py-24 md:py-40 bg-[#FAF9F6] border-y border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp} className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl text-[#2D2926]">Thoughtful care, personally guided.</h2>
              <div className="space-y-6 text-[#6B635B] text-lg leading-relaxed">
                <p>We've built this clinic around the belief that dental care should be practical, premium, and centered on long-term health.</p>
                <p>Our team focuses on building relationships, not just filling teeth. We take the time to explain our findings and ensure you feel heard.</p>
              </div>
              <div className="flex gap-12 pt-6">
                <div>
                  <p className="text-4xl font-serif text-[#C5A267]">15+</p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] mt-2 text-[#8C8379]">Years Experience</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-[#C5A267]">98%</p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] mt-2 text-[#8C8379]">Patient Loyalty</p>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <div className="aspect-square bg-white rounded-full relative overflow-hidden border border-[#E8E2D9] p-4 shadow-sm">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image
                    src="/stocks/healthy_tooth.png"
                    alt="Healthy tooth — preventive care focus"
                    fill
                    className="object-contain p-6 bg-[#FAF9F6]"
                    sizes="(max-width: 1024px) 80vw, 400px"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Patient Reassurance */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp} className="space-y-12">
            <h2 className="font-serif text-4xl md:text-5xl text-[#2D2926]">A softer approach to dentistry.</h2>
            <p className="text-2xl font-serif italic text-[#6B635B] leading-[1.6]">
              "I used to wait until I felt pain before booking an appointment. Now, I look forward to my checkups. It's calmer, cheaper, and my teeth have never felt better."
            </p>
            <div className="flex flex-col items-center">
              <div className="w-12 h-px bg-[#E8E2D9] mb-4" />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8379]">Sarah L., Patient since 2021</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-24 md:py-32 bg-[#FAF9F6] border-t border-[#E8E2D9]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#2D2926]">Smarter questions.</h2>
          </div>
          <div className="space-y-4">
            {[
              "Why do I need a checkup if nothing hurts?",
              "How much can preventive care really save me?",
              "Is the digital scan safe and comfortable?",
              "What happens if you find a problem?"
            ].map((q, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp}
                className="bg-white border border-[#E8E2D9] p-6 rounded-2xl flex justify-between items-center group cursor-pointer hover:shadow-md hover:shadow-[#C5A267]/5 transition-all"
              >
                <span className="text-[#4A443F] font-medium">{q}</span>
                <HelpCircle className="w-5 h-5 text-[#E8E2D9] group-hover:text-[#C5A267] transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Single CTA */}
      <section className="py-24 md:py-40 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-5xl md:text-7xl text-[#2D2926] leading-tight tracking-tight">Invest in your <br /><span className="italic">future health.</span></h2>
            <p className="mt-8 text-xl text-[#6B635B] max-w-xl mx-auto leading-relaxed">
              Join Studio Longevity today and take the first step toward a dental experience that is calm, cost-smart, and practical.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <button className="bg-[#4A443F] text-white px-12 py-6 rounded-full text-xl font-medium hover:bg-[#2D2926] transition-all shadow-xl shadow-[#4A443F]/20">
              Book a first checkup
            </button>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8379]">
              Studio Longevity — Thoughtful Prevention.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[#8C8379]">
          <div className="font-serif text-lg tracking-wide">Studio Longevity.</div>
          <div className="flex gap-10 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span>Privacy</span>
            <span>Terms</span>
            <span>© 2026 Studio Longevity</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
