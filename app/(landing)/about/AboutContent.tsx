'use client'

import Link from 'next/link'
import { Mic, ScanLine, Type, ShieldCheck, PieChart, Cpu, Cloud, Database, Smartphone } from 'lucide-react'

export default function AboutContent() {
  return (
    <div className="overflow-x-hidden bg-slate-50 text-slate-900 selection:bg-teal-600 selection:text-white">
      {/* ── HERO ── */}
      <section className="relative z-0 min-h-fit flex flex-col items-center justify-center pt-24 sm:pt-32 pb-16 text-center px-4 sm:px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 left-[12%] h-[340px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(153,246,228,0.5)_0%,transparent_70%)]" />
          <div className="absolute -top-16 right-[8%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(221,214,254,0.4)_0%,transparent_70%)]" />
        </div>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-[32px] sm:text-[46px] lg:text-[56px] font-medium leading-[1.15] tracking-[-0.025em] text-slate-900 mb-6">
            Built to put your money,<br />
            <span className="text-teal-700">back in your control.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            FinFlow was created to replace complex spreadsheets and rigid expense apps with effortless, everyday clarity.
          </p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 mb-6">Our Story</h2>
          <div className="space-y-6 text-slate-600 leading-relaxed sm:text-lg">
            <p>
              Managing daily expenses shouldn't feel like accounting homework or intrusive surveillance. We noticed that existing solutions were either too complicated, demanded manual data entry, or harvested personal data to sell financial products.
            </p>
            <p>
              Whether you speak in Hindi, Bengali, or English, snap a quick receipt photo, or type a note, FinFlow turns everyday spending into calm financial clarity. It's designed to adapt to your life, not the other way around.
            </p>
          </div>
        </div>
      </section>

      {/* ── CORE PRINCIPLES ── */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 mb-12 text-center">Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-3">Effortless by Design</h3>
              <p className="text-slate-600 leading-relaxed">
                Log any rupee in seconds by voice, receipt scan, or text in your natural language.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-3">Privacy &amp; Security First</h3>
              <p className="text-slate-600 leading-relaxed">
                Your financial records belong strictly to you—protected with modern encryption and transparent data practices.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-3">Calm Financial Clarity</h3>
              <p className="text-slate-600 leading-relaxed">
                No noisy charts or guilt-inducing alerts—just clear insights and smart budgets that help you plan ahead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACKNOWLEDGMENTS ── */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 mb-4 text-center">Technology &amp; Infrastructure</h2>
          <p className="text-center text-slate-600 max-w-2xl mx-auto mb-12">
            FinFlow is built on top of robust, world-class platforms ensuring security, speed, and reliability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="h-12 px-4 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4">
                <img src="/logos/google.svg" alt="Google" className="max-h-6 w-auto" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Google</h4>
              <p className="text-xs text-slate-500">Authentication, AI capabilities, and web platform technologies.</p>
            </div>
            
            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="h-12 px-4 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4">
                <img src="/logos/oracle.svg" alt="Oracle" className="max-h-5 w-auto" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Oracle</h4>
              <p className="text-xs text-slate-500">Cloud infrastructure and compute services powering backend reliability.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="h-12 px-4 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4">
                <img src="/logos/aws.svg" alt="Amazon Web Services" className="max-h-6 w-auto" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Amazon Web Services</h4>
              <p className="text-xs text-slate-500">Cloud infrastructure, storage, and delivery services.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="h-12 px-4 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4">
                <img src="/logos/xiaomi-mimo.svg" alt="Xiaomi MiMo" className="max-h-6 w-auto" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Xiaomi MiMo</h4>
              <p className="text-xs text-slate-500">AI model APIs, language intelligence, and developer token grant support powering FinFlow's AI development.</p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-8 text-center max-w-3xl mx-auto">
            All third-party names, logos, and trademarks belong to their respective owners. FinFlow is an independent platform and is not affiliated with, sponsored by, or endorsed by Google, Oracle, Xiaomi (MiMo), or Amazon Web Services.
          </p>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-20 sm:py-28 bg-slate-50 border-t border-slate-100 text-center px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 mb-8">
          Ready to manage your money with clarity?
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-[#050816] text-white font-medium hover:bg-slate-800 transition-colors"
          >
            Start Managing
          </Link>
          <Link
            href="/user-guide"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-white text-slate-700 font-medium border border-slate-200 hover:border-slate-300 hover:text-slate-900 transition-colors"
          >
            User Guide
          </Link>
        </div>
      </section>
    </div>
  )
}
