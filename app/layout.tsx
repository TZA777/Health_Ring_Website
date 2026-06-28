import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AURA Ring 2 - Wellness Inspired by Nature',
  description:
    'A smart ring engineered with nano-precision sensors for sleep, stress and recovery. Worn so quietly you forget it is there.',
  keywords: ['smart ring', 'wellness', 'sleep tracking', 'HRV', 'recovery', 'AURA Ring'],
  openGraph: {
    title: 'AURA Ring 2',
    description: 'Wellness inspired by nature. A smart ring for sleep, stress and recovery.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURA Ring 2',
    description: 'Wellness inspired by nature.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink-900 text-dawn-50 antialiased">
        {children}
      </body>
    </html>
  )
}
