import type { Metadata } from 'next'
import HomeContent from './HomeContent'

export const metadata: Metadata = {
  title: {
    absolute: 'FinFlow — Simple Personal Finance Management',
  },
  description:
    'Log every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
  alternates: {
    canonical: 'https://app.sadabmunshi.me',
  },
}

export default function HomePage() {
  return <HomeContent />
}
