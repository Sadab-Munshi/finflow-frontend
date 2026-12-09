import Link from 'next/link'

export default function AuthLegalConsent() {
  return (
    <p className="text-center text-xs leading-5 text-slate-500">
      By continuing, I agree to FinFlow&apos;s{' '}
      <Link
        href="/terms"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-teal-700"
      >
        Terms
      </Link>
      {', '}
      <Link
        href="/privacy"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-teal-700"
      >
        Privacy Policy
      </Link>
      {', and '}
      <Link
        href="/cookies"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-teal-700"
      >
        Cookie Policy
      </Link>
      .
    </p>
  )
}
