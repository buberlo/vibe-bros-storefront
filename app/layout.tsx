import type { ReactNode } from 'react'
import type { Metadata } from 'next'

import { CartProvider } from '../lib/cart'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Vibe Bros Supply Co. — Merch for people who ship first & debug later',
    template: '%s · Vibe Bros Supply Co.',
  },
  description:
    'A parody print-on-demand label for internet tech archetypes: vibe coders, AI founders, Kubernetes goblins, LinkedIn gurus, prompt archaeologists, crypto evangelists, and productivity monks. AI-generated, human-approved, doubtfully approved.',
  applicationName: 'Vibe Bros Supply Co.',
  keywords: [
    'vibe coder',
    'ai founder merch',
    'kubernetes merch',
    'prompt engineer shirt',
    'parody tech merch',
    'print on demand',
  ],
  openGraph: {
    title: 'Vibe Bros Supply Co.',
    description: 'Merch for people who ship first and debug later.',
    type: 'website',
  },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <a href="#main" className="skip-link">
            skip to content
          </a>
          <Header />
          <main id="main" className="site-main">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
