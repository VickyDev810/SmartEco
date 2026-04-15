import './globals.css'
import type { Metadata, Viewport } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'SmartEco – AI‑powered multilingual trade platform for Indian vendors',
  description: 'Voice‑first marketplace that lets Indian local vendors and buyers trade in 22+ languages with AI‑driven price discovery and negotiation.',
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#059669',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="keywords" content="multilingual trade platform, voice commerce, AI pricing, Indian local vendors, smart marketplace" />
        <meta property="og:title" content="SmartEco – AI multilingual trade platform" />
        <meta property="og:description" content="Voice‑first marketplace for Indian vendors, supporting 22+ languages and AI‑driven negotiations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://smarteco.example.com" />
        <meta property="og:image" content="/og-image.png" />
      </head>
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
