import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Uprokritoo Digital - Premium Tech Agency',
  description: 'We build premium Websites, ERPs, and Digital Showrooms for Arats & Shops.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
