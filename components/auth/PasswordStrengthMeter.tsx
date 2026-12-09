import { cn } from '@/lib/utils'

interface PasswordStrengthMeterProps {
  password: string
}

function getStrength(password: string) {
  if (!password) return { score: 0, label: '', color: 'bg-slate-200', text: 'text-slate-500' }

  const lengthMet = password.length >= 8
  const numbersMet = /[0-9]/.test(password)
  const symbolsMet = /[^A-Za-z0-9]/.test(password)
  const mixedCaseMet = /[a-z]/.test(password) && /[A-Z]/.test(password)

  let score = 0
  if (password.length > 0) score = 1
  if (lengthMet && (numbersMet || symbolsMet || mixedCaseMet)) score = 2
  if (lengthMet && numbersMet && mixedCaseMet) score = 3
  if (lengthMet && numbersMet && symbolsMet && mixedCaseMet && password.length >= 10) score = 4

  if (score <= 1) return { score, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-600' }
  if (score === 2) return { score, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-600' }
  if (score === 3) return { score, label: 'Good', color: 'bg-teal-500', text: 'text-teal-600' }
  return { score, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-700' }
}

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  if (!password) return null

  const strength = getStrength(password)

  return (
    <div className="mt-2 space-y-1.5 px-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-500">
          {strength.score < 3 ? '8+ chars, 1 number & 1 symbol' : 'Password strength'}
        </span>
        <span className={cn('font-semibold', strength.text)}>
          {strength.label}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={cn(
              'h-1 rounded-full transition-colors duration-300',
              segment <= strength.score ? strength.color : 'bg-slate-200'
            )}
          />
        ))}
      </div>
    </div>
  )
}

