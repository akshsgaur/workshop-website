import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Claude Code & Sonnet 4.5 Workshop | AWS Builder Loft SF',
  description: 'Comprehensive guide from the Claude Code and Sonnet 4.5 workshop at AWS Builder Loft, San Francisco. Learn about the world\'s best coding model, enterprise AI, and hands-on tutorials.',
  keywords: 'Claude Code, Sonnet 4.5, AWS Bedrock, AI Coding, Anthropic, Workshop, Enterprise AI, Agentic Coding',
  authors: [{ name: 'Anthropic' }],
  openGraph: {
    title: 'Claude Code & Sonnet 4.5 Workshop',
    description: 'Everything learned at the exclusive AWS Builder Loft workshop on Claude Code and Sonnet 4.5',
    type: 'website',
    locale: 'en_US',
    siteName: 'Claude Code Workshop',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Claude Code & Sonnet 4.5 Workshop',
    description: 'Comprehensive workshop guide for the world\'s best coding model',
    creator: '@anthropicai',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
