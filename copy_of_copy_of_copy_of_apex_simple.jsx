import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Calendar } from "lucide-react";

export default function ApexMedicalCareWebsite() {

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] text-slate-800 antialiased">
      {/* Navigation */}
      <header className="bg-white/80 backdrop-blur border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-3">
            <span className="text-lg md:text-xl font-semibold tracking-tight text-blue-950">
              Apex Medical Care
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-emerald-600">
              Services
            </a>
            <a href="#modalities" className="hover:text-emerald-600">Physical Therapy Modalities</a>            <a href="#contact" className="hover:text-emerald-600">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white py-28 px-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -top-24 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.10),rgba(255,255,255,0)_65%)]" />
        </div>
        <motion.div {...fadeUp} className="max-w-6xl mx-auto relative">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-6">
            Move Better. Recover Stronger. Return Confidently.
            <br className="hidden md:block" />
            <span className="text-2xl md:text-3xl font-semibold">
              Physician-Led Rehabilitation in Philadelphia
            </span>
          </h1>
          <p className="text-lg max-w-3xl">
            Apex Medical Care is a physician-led rehabilitation clinic specializing in advanced musculoskeletal
            care and structured clinical progression. We restore movement quality, rebuild strength, and deliver
            measurable outcomes through disciplined physician oversight and refined rehabilitation strategy.
          </p>
          <div className="mt-10 flex flex-col md:flex-row items-start md:items-center gap-6 text-sm opacity-95">
            <div className="flex items-center gap-2">
              <MapPin size={18} /> 637 South 52nd Street, Philadelphia, PA 19143
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} /> 1335 West Tabor Road, Suite 305, Philadelphia, PA 19141
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} /> 215-472-3500
            </div>
          </div>
        </motion.div>
      </section>

      {/* Our Care Philosophy */}
      <section className="relative py-28 px-6 bg-gradient-to-b from-[#fafaf8] to-white border-t border-slate-200/50">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -top-24 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_left,rgba(198,168,91,0.22),rgba(198,168,91,0)_65%)]" />
        </div>
        <motion.div {...fadeUp} className="max-w-5xl mx-auto relative">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-8 text-blue-900">
            Our Approach to Patient-Centered Care
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c6a85b] to-transparent opacity-70 mx-auto mt-6 mb-12" />

          <div className="bg-slate-100 border-l-4 border-emerald-600 rounded-xl p-6 mb-10 shadow-sm">
            <p className="text-slate-800 font-medium">
              We believe recovery should be structured, measurable, and built around your goals. From your first
              visit through discharge, your care is coordinated, clearly explained, and adapted as you improve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 text-slate-700">
            <div>
              <h3 className="text-xl font-semibold mb-3">Comprehensive Evaluation</h3>
              <p>
                Every patient begins with a detailed physician assessment focused on identifying the root causes
                of pain and movement limitation — not just symptoms.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Structured Rehabilitation</h3>
              <p>
                Therapy progresses through clearly defined phases designed to restore mobility, strength,
                endurance, and functional independence.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Objective Progress Tracking</h3>
              <p>
                We use functional benchmarks and validated outcome measures when appropriate so improvement is
                visible and measurable over time.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Coordinated Team Care</h3>
              <p>
                Physicians and therapists collaborate closely to minimize delays, adjust plans promptly, and
                ensure continuity throughout your recovery.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SEO Services Section */}
      <section id="services" className="relative py-28 px-6 bg-gradient-to-b from-white to-slate-50 border-t border-slate-200/50">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -top-24 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.10),rgba(255,255,255,0)_65%)]" />
        </div>
        <motion.div {...fadeUp} className="max-w-6xl mx-auto relative">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-12">
            Comprehensive Musculoskeletal Rehabilitation Services in Philadelphia
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c6a85b] to-transparent opacity-70 mx-auto mt-6 mb-12" />

          <div className="max-w-5xl mx-auto text-slate-700 text-center mb-12 space-y-6">
            <p className="text-lg leading-relaxed">
              We provide physician-directed evaluation and rehabilitation for traumatic and work-related injuries,
              delivering structured treatment plans designed to restore mobility, rebuild strength, and improve
              measurable functional performance.
            </p>
            <p className="text-lg leading-relaxed">
              Every care pathway is medically supervised and strategically sequenced to ensure progressive
              advancement through clearly defined clinical benchmarks, supporting safe return to work,
              daily activity, and long-term musculoskeletal resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mt-4">
            <div>
              <h3 className="text-2xl font-medium tracking-wide text-blue-900 mb-4">Comprehensive Physician Evaluation</h3>
              <p className="leading-relaxed text-[15px]">
                Our physicians perform comprehensive musculoskeletal evaluations to identify the source of
                injury, movement dysfunction, and structural imbalance. Each care plan is medically directed and
                strategically designed to restore biomechanics, improve strength, and accelerate safe functional
                recovery.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-medium tracking-wide text-blue-900 mb-4">Physical Therapy</h3>
              <p className="leading-relaxed text-[15px]">
                Our physician-directed physical therapy in Philadelphia is structured around progressive,
                evidence-informed rehabilitation designed to restore mobility, rebuild strength, and
                accelerate safe return to work and daily activity. Each program follows clearly defined
                clinical phases with objective benchmarks to ensure measurable improvement, coordinated
                oversight, and consistent functional advancement.
              </p>
              <div className="mt-6">
                <a href="#modalities" className="inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors">
                  View Detailed Modalities →
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-medium tracking-wide text-blue-900 mb-4">Care Coordination & Clinical Documentation</h3>
              <p className="leading-relaxed text-[15px]">
                We maintain organized clinical records, visit summaries, and coordinated care plans to ensure
                clarity, consistency, and seamless communication across your healthcare team.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      
      {/* Physical Therapy Modalities */}
      <section id="modalities" className="relative py-32 px-6 bg-gradient-to-b from-white to-slate-100 border-t border-slate-200/50">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -top-24 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.10),rgba(255,255,255,0)_65%)]" />
        </div>
        <motion.div {...fadeUp} className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-blue-900">
              Physical Therapy Modalities
            </h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c6a85b] to-transparent opacity-70 mx-auto mt-6 mb-12" />
            <p className="max-w-4xl mx-auto text-slate-700">
              Our physician-directed rehabilitation programs incorporate advanced therapeutic modalities
              designed to reduce pain, restore mobility, rebuild strength, and support safe functional
              progression. Each treatment is integrated into a structured plan tailored to your
              diagnosis and recovery goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Manual Therapy</h3>
                <p className="text-sm text-slate-700">
                  Hands-on joint mobilization, soft tissue mobilization, and myofascial techniques
                  to reduce pain, improve joint mechanics, and restore functional movement patterns.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Therapeutic Exercise</h3>
                <p className="text-sm text-slate-700">
                  Progressive strength, flexibility, and stabilization programs designed to
                  rebuild muscular balance and optimize biomechanical performance.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Neuromuscular Re-education</h3>
                <p className="text-sm text-slate-700">
                  Movement retraining techniques focused on improving proprioception,
                  coordination, and muscle activation patterns disrupted by injury.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Gait Training</h3>
                <p className="text-sm text-slate-700">
                  Targeted rehabilitation to restore normal walking mechanics,
                  weight-bearing tolerance, and lower extremity control.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Electrical Stimulation (NMES/TENS)</h3>
                <p className="text-sm text-slate-700">
                  Therapeutic electrical modalities to support pain control,
                  circulation enhancement, and muscle activation when appropriate.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Therapeutic Activities</h3>
                <p className="text-sm text-slate-700">
                  Functional, task-specific movement training designed to improve lifting,
                  carrying, reaching, transitional movements, and real-world performance.
                  These activities bridge the gap between clinical strength gains and
                  safe return to daily and occupational demands.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-blue-900/30 shadow-[0_14px_40px_rgba(2,6,23,0.08)] relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-90">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Functional Capacity Evaluation (FCE)</h3>
                <p className="text-sm text-slate-700">
                  Comprehensive assessment of strength, endurance, positional tolerance,
                  and functional work capacity to support safe return-to-work planning
                  and objective clinical documentation when required.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Hot & Cold Therapy</h3>
                <p className="text-sm text-slate-700">
                  Cryotherapy for inflammation control and thermotherapy to improve
                  circulation and tissue extensibility during recovery phases.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-[0_20px_45px_rgba(2,6,23,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#c6a85b] before:to-transparent before:opacity-70">
              <CardContent className="p-6">
                <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Therapeutic Ultrasound</h3>
                <p className="text-sm text-slate-700">
                  Deep tissue heating modality used to promote cellular repair,
                  improve soft tissue flexibility, and assist in ligament and tendon healing.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Providers and Leadership */}
      <section id="providers" className="relative py-28 px-6 bg-gradient-to-b from-slate-100 to-white border-t border-slate-200/50">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -top-24 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.10),rgba(255,255,255,0)_65%)]" />
        </div>
        <motion.div {...fadeUp} className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-blue-900">
              Providers & Executive Leadership
            </h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c6a85b] to-transparent opacity-70 mx-auto mt-6 mb-8" />
            <p className="max-w-3xl mx-auto text-slate-700">
              Our interdisciplinary team integrates physician oversight, advanced rehabilitation science,
              and operational leadership to deliver structured, evidence-informed care. Each provider
              contributes distinct clinical expertise within a coordinated, physician-directed model
              designed to ensure consistency, accountability, and measurable patient outcomes.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-12">

            <div className="pb-14 border-b border-slate-200 last:border-none pl-6 relative before:absolute before:left-0 before:top-2 before:bottom-6 before:w-px before:bg-slate-300/70">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-blue-950 font-serif">
                Courtney Waters, MD
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mt-2 mb-5">
                Medical Director · Musculoskeletal Medicine
              </p>
              <p className="text-[14px] text-slate-600 leading-[1.75] mb-5">
                Dr. Waters provides comprehensive musculoskeletal evaluation and directs
                individualized rehabilitation plans from initial diagnosis through functional
                recovery. Her oversight ensures medical necessity, continuity of care, and
                structured progression aligned with objective clinical benchmarks.
              </p>
              <ul className="text-[13px] text-slate-700 space-y-2">
                <li>• Diagnostic evaluation & treatment planning</li>
                <li>• Non-surgical musculoskeletal care planning</li>
                <li>• Physician-directed rehabilitation oversight</li>
              </ul>
            </div>

            <div className="pb-14 border-b border-slate-200 last:border-none pl-6 relative before:absolute before:left-0 before:top-2 before:bottom-6 before:w-px before:bg-slate-300/70">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-blue-950 font-serif">
                Aaron Myers, MSPT
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mt-2 mb-5">
                Senior Physical Therapist
              </p>
              <p className="text-[14px] text-slate-600 leading-[1.75] mb-5">
                Mr. Myers specializes in structured rehabilitation programming focused on
                measurable strength restoration, mobility optimization, and functional
                performance advancement following traumatic and occupational injuries.
              </p>
              <ul className="text-[13px] text-slate-700 space-y-2">
                <li>• Manual therapy & biomechanical correction</li>
                <li>• Progressive strength & conditioning</li>
                <li>• Functional capacity development</li>
              </ul>
            </div>

            <div className="pb-14 border-b border-slate-200 last:border-none pl-6 relative before:absolute before:left-0 before:top-2 before:bottom-6 before:w-px before:bg-slate-300/70">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-blue-950 font-serif">
                Joseph Donly, MPT
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mt-2 mb-5">
                Physical Therapist
              </p>
              <p className="text-[14px] text-slate-600 leading-[1.75] mb-5">
                Mr. Donly focuses on neuromuscular retraining and advanced movement restoration,
                guiding patients through evidence-informed rehabilitation phases to ensure safe
                progression toward full functional reintegration.
              </p>
              <ul className="text-[13px] text-slate-700 space-y-2">
                <li>• Neuromuscular re-education</li>
                <li>• Gait & mobility restoration</li>
                <li>• Functional reintegration training</li>
              </ul>
            </div>

            <div className="pb-14 border-b border-slate-200 last:border-none pl-6 relative before:absolute before:left-0 before:top-2 before:bottom-6 before:w-px before:bg-slate-300/70">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-blue-950 font-serif">
                James Barker, PTA
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mt-2 mb-5">
                Physical Therapy Assistant
              </p>
              <p className="text-[14px] text-slate-600 leading-[1.75] mb-5">
                Mr. Barker supports the implementation of therapist-directed treatment plans,
                ensuring precise execution of exercise progression and patient safety within
                established clinical parameters.
              </p>
              <ul className="text-[13px] text-slate-700 space-y-2">
                <li>• Treatment plan implementation</li>
                <li>• Monitored therapeutic exercise progression</li>
                <li>• Functional recovery support</li>
              </ul>
            </div>

            <div className="pb-14 border-b border-slate-200 last:border-none pl-6 relative before:absolute before:left-0 before:top-2 before:bottom-6 before:w-px before:bg-slate-300/70">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-blue-950 font-serif">
                Shawn Maguire, MHA
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-600 mt-2 mb-5">
                Director of Clinical Operations
              </p>
              <p className="text-[14px] text-slate-600 leading-[1.75] mb-5">
                Mr. Maguire oversees clinical operations, compliance systems, and interdisciplinary
                coordination to maintain a structured, physician-led model of care delivery. His
                leadership ensures documentation integrity, operational efficiency, and alignment
                with measurable quality standards.
              </p>
              <ul className="text-[13px] text-slate-700 space-y-2">
                <li>• Clinical governance & regulatory compliance</li>
                <li>• Documentation systems & quality assurance</li>
                <li>• Strategic development & operational leadership</li>
              </ul>
            </div>

          </div>
        </motion.div>
      </section>

            {/* Contact */}
      <section
        id="contact"
        className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white py-24 px-6 text-center"
      >
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Begin Your Recovery Today</h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c6a85b] to-transparent opacity-70 mx-auto mt-6 mb-12" />
          <p className="mb-6">
            Visit one of our Philadelphia locations or call 215-472-3500 to schedule a comprehensive evaluation.
            Our team will guide you through a clear, personalized path toward improved movement and lasting
            relief.
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-950 hover:bg-slate-100 shadow-[0_10px_25px_rgba(0,0,0,0.12)]"
          >
            <Phone className="mr-2" /> 215-472-3500
          </Button>
        </motion.div>
      </section>

      <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-gray-300 py-10 text-center text-sm">
        <div>637 South 52nd Street, Philadelphia, PA 19143</div>
        <div>1335 West Tabor Road, Suite 305, Philadelphia, PA 19141</div>
        <div>Phone: 215-472-3500</div>
        <div className="mt-2">© {new Date().getFullYear()} Apex Medical Care. All rights reserved.</div>
      </footer>
    </div>
  );
}
