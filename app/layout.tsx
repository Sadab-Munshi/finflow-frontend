import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import dynamic from 'next/dynamic'
import { Toaster } from 'react-hot-toast'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import { UserProvider } from '@/context/UserContext'
import { SubscriptionGateProvider } from '@/context/SubscriptionGateContext'
import AuthListener from '@/components/auth/AuthListener'
import { WebsiteJsonLd, OrganizationJsonLd } from '@/components/JsonLd'
import './globals.css'

const PostHogProvider = dynamic(() => import('@/components/PostHogProvider'))
const InstallPrompt = dynamic(() => import('@/components/ui/InstallPrompt'))
const UpdateNotification = dynamic(() => import('@/components/UpdateNotification'))
const PlatformGate = dynamic(() => import('@/components/PlatformGate'))
const OnboardingModal = dynamic(() => import('@/components/auth/OnboardingModal'))

export const viewport: Viewport = {
  themeColor: '#0d9488',
}

const inter = Inter({ subsets: ['latin'], display: 'swap', preload: true })

export const metadata: Metadata = {
  title: {
    default: 'FinFlow — Simple Personal Finance Management',
    template: '%s | FinFlow',
  },
  description:
    'Log every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',

  metadataBase: new URL('https://app.sadabmunshi.me'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: 'website',
    siteName: 'FinFlow',
    title: 'FinFlow — Simple Personal Finance Management',
    description:
      'Log every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
    url: 'https://app.sadabmunshi.me',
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
    title: 'FinFlow — Simple Personal Finance Management',
    description:
      'Log every rupee effortlessly by voice, receipt scan, or text in English, हिन्दी, and বাংলা.',
    images: ['https://app.sadabmunshi.me/og-image.jpg?v=3'],
  },

  applicationName: 'FinFlow',
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FinFlow',
  },
  keywords: [
    'expense manager India',
    'personal finance app',
    'budget manager Hindi',
    'rupee manager',
    'voice expense logger',
    'WhatsApp expense bot',
    'FinFlow',
    'free finance app India',
    'monthly budget India',
    'Bengali expense manager',
  ],
  authors: [{ name: 'Sadab Munshi', url: 'https://app.sadabmunshi.me' }],
  creator: 'Sadab Munshi',
  publisher: 'FinFlow',

  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: [
      { url: '/icons/icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale()
  const messages = await getMessages()


  return (
    <html lang={locale}>
      <head>
        <WebsiteJsonLd />
        <OrganizationJsonLd />
        {/*
          Sidebar geometry bootstrap. Runs before the first paint so a stored
          "collapsed" preference (or a compact 900–1199px viewport) renders the
          rail immediately instead of flashing an expanded 272px panel. The
          logic is mirrored in components/layout/sidebar/useSidebarRail.ts.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var state = 'expanded';
                try {
                  var w = window.innerWidth;
                  if (w >= 900) {
                    var stored = window.localStorage.getItem('finflow:sidebar');
                    state = (w < 1200 || stored === 'collapsed') ? 'collapsed' : 'expanded';
                  }
                } catch (e) {}
                document.documentElement.setAttribute('data-ff-sidebar', state);
              })();
            `,
          }}
        />
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(reg) { console.log('SW registered:', reg.scope); })
                    .catch(function(err) { console.log('SW registration failed:', err); });
                });
              }
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <PostHogProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <UserProvider>
              <SubscriptionGateProvider>
                <AuthListener />
                <UpdateNotification />
                <PlatformGate />
                <InstallPrompt />
                <OnboardingModal />
                {children}
                <Toaster
                  position="top-right"
                  toastOptions={{
                    style: { background: '#111827', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' },
                    success: { iconTheme: { primary: '#10b981', secondary: '#0A0F1E' } },
                    error: { iconTheme: { primary: '#ef4444', secondary: '#0A0F1E' } },
                  }}
                />
              </SubscriptionGateProvider>
            </UserProvider>
          </NextIntlClientProvider>
        </PostHogProvider>
      </body>
    </html>
  )
}
