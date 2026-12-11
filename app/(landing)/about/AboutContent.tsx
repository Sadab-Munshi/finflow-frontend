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
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 text-slate-700">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Google</h4>
              <p className="text-xs text-slate-500">Authentication, AI capabilities, and web platform technologies.</p>
            </div>
            
            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 text-slate-700">
                <Database className="w-6 h-6" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Oracle</h4>
              <p className="text-xs text-slate-500">Cloud infrastructure and compute services powering backend reliability.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 text-slate-700">
                <Cloud className="w-6 h-6" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Amazon Web Services</h4>
              <p className="text-xs text-slate-500">Cloud infrastructure, storage, and delivery services.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 text-slate-700">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="font-medium text-slate-900 mb-1">Xiaomi</h4>
              <p className="text-xs text-slate-500">Device ecosystem and mobile web compatibility support.</p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-8 text-center max-w-3xl mx-auto">
            All third-party names, logos, and trademarks belong to their respective owners. FinFlow is an independent platform and is not affiliated with, sponsored by, or endorsed by Google, Oracle, Xiaomi, or Amazon Web Services.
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
