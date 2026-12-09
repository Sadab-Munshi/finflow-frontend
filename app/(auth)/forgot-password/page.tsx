'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import Link from 'next/link'
import AuthShell from '@/components/auth/AuthShell'
import AuthField from '@/components/auth/AuthField'
import AuthPrimaryButton from '@/components/auth/AuthPrimaryButton'

const schema = z.object({
  email: z.string().email('Invalid email address'),
})
type FormData = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) {
        toast.error(error.message)
        return
      }
      setSentEmail(data.email)
      setSent(true)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell mode="forgot-password">
      {!sent ? (
        <div className="auth-fade-up space-y-5" style={{ animationDelay: '90ms' }}>
          {/* eslint-disable-next-line react-hooks/refs -- react-hook-form handleSubmit is safe as a form submit handler. */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <AuthField
              {...register('email')}
              label="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              icon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              reserveHelperSpace={false}
            />

            <AuthPrimaryButton
              type="submit"
              status={loading ? 'loading' : 'idle'}
              idleLabel="Send reset link"
              loadingLabel="Sending…"
            />
          </form>

          <p className="text-center text-sm text-slate-500">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-900 underline decoration-teal-300 underline-offset-4 hover:text-teal-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
          </p>
        </div>
      ) : (
        <div className="auth-fade-up space-y-5 text-center" style={{ animationDelay: '90ms' }}>
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-teal-100 bg-teal-50">
            <CheckCircle className="h-7 w-7 text-teal-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">Check your inbox</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              We&apos;ve sent a reset link to{' '}
              <span className="font-semibold text-slate-800">{sentEmail}</span>
            </p>
          </div>
          <button
            onClick={() => setSent(false)}
            className="text-sm font-semibold text-slate-900 underline decoration-teal-300 underline-offset-4 hover:text-teal-700"
          >
            Didn&apos;t receive it? Resend
          </button>
          <p className="text-center text-sm text-slate-500">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-900 underline decoration-teal-300 underline-offset-4 hover:text-teal-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
          </p>
        </div>
      )}
    </AuthShell>
  )
}
