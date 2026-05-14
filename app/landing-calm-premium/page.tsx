'use client'

import { ArrowLeft, CheckCircle2, Clock, MapPin, Phone, Shield, Star, Users } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CalmPremiumClinicPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium tracking-wide">Back to Portfolio</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg font-serif font-semibold">D</span>
            </div>
            <div>
              <div className="font-semibold text-slate-900 leading-tight">Dr. Singh's</div>
              <div className="text-xs text-slate-500 tracking-widest uppercase">Dental Studio</div>
            </div>
          </div>
          <a href="tel:+911234567890" className="hidden md:flex items-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-teal-700 transition-colors">
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 to-cyan-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-teal-100">
                <Star className="w-4 h-4 text-teal-500 fill-teal-500" />
                <span className="text-sm font-medium text-slate-700">Trusted by 500+ patients</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                A dental studio that feels calm, modern, and deeply trustworthy.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                At Dr. Singh's Dental Studio, every visit is designed to feel clear, comfortable, and carefully handled — from your first consultation to your final smile outcome.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-700 transition-all hover:shadow-lg hover:shadow-teal-200">
                  Book a consultation
                </button>
                <button className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-teal-600 hover:text-teal-600 transition-colors">
                  View treatments
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 to-slate-100 rounded-2xl overflow-hidden shadow-xl relative">
                <Image
                  src="/stocks/dentist_consult_patient.jpg"
                  alt="Dentist consulting a patient in a calm treatment setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Same-day</p>
                    <p className="text-sm text-slate-500">emergency appointments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: CheckCircle2, text: "Personalized treatment planning." },
              { icon: Shield, text: "Modern equipment and clean standards." },
              { icon: MapPin, text: "Clear guidance before any procedure." },
              { icon: Users, text: "Comfortable care for all ages." }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <item.icon className="w-6 h-6 text-teal-500 mt-0.5 flex-shrink-0" />
                <p className="text-slate-700 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl overflow-hidden relative">
                  <Image
                    src="/stocks/dentist1.png"
                    alt="Dentist in professional clinical attire"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-teal-600 text-white p-4 rounded-xl shadow-lg">
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-teal-100 text-sm">Years Experience</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm">About Our Studio</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Built for patients who want clarity before commitment.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Many patients do not hesitate because they dislike the clinic — they hesitate because they are unsure what will happen next. This approach removes that uncertainty by making the process simple, the tone reassuring, and the next step obvious.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="flex-1">
                  <p className="text-3xl font-bold text-teal-600">500+</p>
                  <p className="text-slate-500">Happy Patients</p>
                </div>
                <div className="flex-1">
                  <p className="text-3xl font-bold text-teal-600">4.9</p>
                  <p className="text-slate-500">Google Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-4">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Treatments presented with calm confidence.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Smile makeovers.", src: "/stocks/patient_smile.png", alt: "Patient with a confident smile after dental care" },
              { title: "Implants and replacement options.", src: "/stocks/dentist_treat_patient.png", alt: "Dentist performing restorative treatment" },
              { title: "Root canal and pain relief care.", src: "/stocks/dentist_look_xray.png", alt: "Dentist reviewing diagnostic imaging with a patient" },
              { title: "Braces and alignment.", src: "/stocks/crooked_tooth.png", alt: "Dental alignment and tooth positioning illustration" },
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:shadow-teal-100 hover:-translate-y-1 transition-all">
                <div className="aspect-video bg-slate-100 rounded-xl mb-4 overflow-hidden relative">
                  <Image src={service.src} alt={service.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-4">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why patients trust Dr. Singh's Dental Studio
            </h2>
          </div>
          <div className="space-y-4">
            {[
              "Clear diagnosis, explained in simple language.",
              "A calm environment that reduces dental anxiety.",
              "Treatment plans built around your actual needs.",
              "A premium experience without feeling cold or rushed."
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-4 bg-slate-50 p-6 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-teal-500 mt-0.5 flex-shrink-0" />
                <p className="text-slate-700 text-lg">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-700 text-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-teal-200 font-semibold tracking-wide uppercase text-sm mb-4">Your Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Your visit, simplified.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Tell us what is bothering you.",
              "We examine, explain, and recommend the right treatment.",
              "You leave with a clear next step and treatment path."
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold">{i + 1}</span>
                </div>
                <p className="text-lg text-teal-50">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-4">Patient Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Real care. Real confidence.
            </h2>
          </div>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-100">
            <div className="aspect-video rounded-xl overflow-hidden mb-4 relative flex gap-1 bg-slate-100">
              <div className="relative flex-1 min-w-0">
                <Image src="/stocks/crooked_tooth.png" alt="Alignment concern — illustrative" fill className="object-contain p-4" sizes="50vw" />
              </div>
              <div className="relative flex-1 min-w-0">
                <Image src="/stocks/healthy_tooth.png" alt="Healthy tooth — illustrative" fill className="object-contain p-4" sizes="50vw" />
              </div>
            </div>
            <p className="text-center text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-8">
              Illustrative smile-health visuals — individual results vary
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-4">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Common questions
            </h2>
          </div>
          <div className="space-y-4">
            {[
              "Do you offer same-day appointments for tooth pain?",
              "What should I bring to my first consultation?",
              "How do you explain treatment options and costs?",
              "Is sedation or anxiety-friendly care available?",
            ].map((q, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-6 bg-white">
                <p className="font-semibold text-slate-900">{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for a clearer dental experience?
          </h2>
          <p className="text-lg text-slate-300 mb-10">
            Book a consultation at Dr. Singh's Dental Studio and take the first step toward care that feels calm, professional, and thoughtfully guided.
          </p>
          <div className="aspect-video bg-slate-800 rounded-2xl overflow-hidden relative mb-10">
            <Image
              src="/stocks/dentist2.jpg"
              alt="Dentist in a modern clinical environment"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 896px) 100vw, 896px"
            />
            <div className="absolute inset-0 bg-slate-900/40" aria-hidden />
          </div>
          <button className="bg-teal-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-teal-400 transition-colors">
            Book a consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-serif font-semibold">D</span>
              </div>
              <div>
                <div className="font-semibold text-white leading-tight">Dr. Singh's</div>
                <div className="text-xs tracking-widest uppercase">Dental Studio</div>
              </div>
            </div>
            <p className="text-sm">© 2026 Dr. Singh's Dental Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}