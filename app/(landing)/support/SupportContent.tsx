'use client'

import { Button } from '@/components/ui/button'
import { Mail, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import BackButton from '@/components/landing/BackButton'

interface FAQItemProps {
  question: string
  answer: React.ReactNode
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-neutral-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-50 transition-colors"
      >
        <span className="font-medium text-neutral-900">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-neutral-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-neutral-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-5 pb-5 text-neutral-700 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  )
}

export default function SupportPage() {
  const handleContactSupport = () => {
    window.location.href = 'mailto:contact@sadabmunshi.me'
  }

  return (
    <>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">

      {/* ── back button ── */}
      <BackButton />

      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
          Support
        </h1>
        <p className="text-lg text-neutral-600 max-w-xl mx-auto">
          Need help with FinFlow? We are here to assist you.
        </p>
      </div>

      {/* Quick Help Cards */}
      <section className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href="/user-guide" className="group rounded-2xl bg-white border border-neutral-200 p-6 shadow-sm hover:border-teal-300 hover:shadow-md transition-all flex flex-col items-start text-left">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-1">User Guide</h3>
          <p className="text-sm text-neutral-600 mb-4">Learn how to use FinFlow's features effectively.</p>
          <span className="text-sm font-medium text-teal-700 group-hover:text-teal-800 flex items-center gap-1 mt-auto">Read Guide &rarr;</span>
        </a>
        <a href="https://status.app.sadabmunshi.me" target="_blank" rel="noreferrer" className="group rounded-2xl bg-white border border-neutral-200 p-6 shadow-sm hover:border-teal-300 hover:shadow-md transition-all flex flex-col items-start text-left">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-1">System Status</h3>
          <p className="text-sm text-neutral-600 mb-4">Check for any ongoing incidents or maintenance.</p>
          <span className="text-sm font-medium text-teal-700 group-hover:text-teal-800 flex items-center gap-1 mt-auto">View Status &rarr;</span>
        </a>
      </section>

      {/* Contact Section */}
      <section className="mb-16">
        <div className="bg-neutral-50 rounded-2xl p-8 sm:p-12 text-center">
          <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-3">
            Contact Support
          </h2>
          <p className="text-neutral-600 mb-8 max-w-md mx-auto">
            Cannot find what you are looking for? Reach out to our support team 
            and we will get back to you as soon as possible.
          </p>
          <Button size="lg" onClick={handleContactSupport}>
            Contact Support
          </Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section>
        <h2 className="text-2xl font-semibold text-neutral-900 mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <FAQItem
            question="Is my financial data safe?"
            answer={
              <>
                <p className="mb-3">
                  Yes. All your financial data is encrypted both in transit (TLS/SSL) and 
                  at rest on our secure cloud infrastructure. Your sensitive information is 
                  protected by industry-standard security measures at all times.
                </p>
                <p>
                  Your data is never sold, shared, or monetised. You can request full 
                  deletion of your data from Settings at any time.
                </p>
              </>
            }
          />
          <FAQItem
            question="Can I export my data?"
            answer={
              <>
                <p className="mb-3">
                  Absolutely. FinFlow allows you to export your data at any time. You can 
                  download your transactions, budgets, and reports in standard formats like 
                  CSV and JSON.
                </p>
                <p>
                  To export your data, go to Settings and select the Export option. This 
                  ensures you always have a backup of your financial records and can easily 
                  migrate your data if needed.
                </p>
              </>
            }
          />
          <FAQItem
            question="What languages does voice input support?"
            answer={
              <>
                <p className="mb-3">
                  FinFlow supports voice input in English, Hindi, and Bengali. Simply speak 
                  naturally in your preferred language, and FinFlow will transcribe and 
                  process your transaction automatically.
                </p>
                <p>
                  Accuracy may vary depending on accent, background noise, and clarity of 
                  speech. For best results, speak in a quiet environment.
                </p>
              </>
            }
          />
          <FAQItem
            question="How do I delete my account?"
            answer={
              <>
                <p className="mb-3">
                  You can delete your account at any time from within the app. Go to Settings, 
                  scroll to the bottom, and select Delete Account.
                </p>
                <p className="mb-3">
                  When you delete your account:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>All your data is permanently removed from our systems</li>
                  <li>This action cannot be undone</li>
                </ul>
                <p className="mt-3">
                  We recommend exporting your data before deletion if you want to keep any records.
                </p>
              </>
            }
          />
        </div>
      </section>

      <div className="mt-16 pt-8 border-t border-neutral-100">
        <BackButton />
      </div>
    </div>
    </>
  )
}
