import type { Metadata } from 'next'
import './globals.css'
import AnnouncementBar from '../components/layout/AnnouncementBar'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Toaster } from 'sonner'
import FloatingCartButton from '../components/layout/FloatingCartButton'

export const metadata: Metadata = {
  title: 'CommerceFlow',
  description: 'Full Stack E-commerce Admin Dashboard built with Next.js and TypeScript.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <AnnouncementBar />
        <Navbar />
        <main>{children}</main>
        <Toaster richColors position="top-right" />
        <FloatingCartButton />
        <Footer />
      </body>
    </html>
  )
}