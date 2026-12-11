import type { Metadata } from 'next'
import AboutContent from './AboutContent'

export const metadata: Metadata = {
  title: {
    absolute: 'About Us — FinFlow',
  },
  description: 'Learn how FinFlow helps you manage every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
  alternates: { canonical: 'https://app.sadabmunshi.me/about' },
  openGraph: {
    title: 'About Us — FinFlow',
    description: 'Learn how FinFlow helps you manage every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
    url: 'https://app.sadabmunshi.me/about',
    images: [
      {
        url: 'https://app.sadabmunshi.me/og-image.jpg?v=3',
        secureUrl: 'https://app.sadabmunshi.me/og-image.jpg?v=3',
        width: 1200,
        height: 630,
        alt: 'Your money, in your control. — FinFlow',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — FinFlow',
    description: 'Learn how FinFlow helps you manage every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
    images: ['https://app.sadabmunshi.me/og-image.jpg?v=3'],
  },
}

export default function AboutPage() {
  return <AboutContent />
}
