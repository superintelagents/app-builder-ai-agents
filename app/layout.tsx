import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'App Builder AI Agent Network | SuperIntelAgents.ai Case Study',
  description: 'Watch AI agents collaborate to build complete applications from natural language requirements. See code generation, testing, deployment, and iteration in action.',
  keywords: ['AI agents', 'app builder', 'code generation', 'multi-agent system', 'superintelagents'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-900 text-gray-100`}>
        {children}
      </body>
    </html>
  )
}