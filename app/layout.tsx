import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Subscription Health Checker — Detect Churn Early',
  description: 'Monitor Stripe webhooks for payment failure patterns and dunning signals to predict subscription churn 7-14 days early.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8bce6536-65f8-4ec2-9243-bdffe6ff5161"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
