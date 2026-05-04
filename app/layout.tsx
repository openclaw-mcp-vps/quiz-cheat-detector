import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Quiz Cheat Detector — Detect AI-Generated Answers',
  description: 'Analyze student responses for AI writing patterns. Flag suspicious submissions with confidence scores. Built for teachers and online course creators.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1c056a97-11fc-4d47-963e-fd49a9e757ab"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
