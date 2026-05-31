import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Alain Shimwa — Computer Engineering, Cybersecurity & Automation',
  description: 'Interactive personal portfolio of Alain Shimwa, a Warsaw-based computer engineering and cybersecurity student focused on automation, cloud support, IAM, and secure digital operations.',
  keywords: ['Alain Shimwa', 'cybersecurity', 'automation', 'cloud support', 'computer engineering', 'Azure', 'IAM', 'Warsaw', 'portfolio'],
  authors: [{ name: 'Alain Shimwa' }],
  creator: 'Alain Shimwa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Alain Shimwa — Computer Engineering, Cybersecurity & Automation',
    description: 'Interactive personal portfolio of Alain Shimwa, a Warsaw-based computer engineering and cybersecurity student focused on automation, cloud support, IAM, and secure digital operations.',
    siteName: 'Alain Shimwa Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alain Shimwa — Computer Engineering, Cybersecurity & Automation',
    description: 'Interactive personal portfolio of Alain Shimwa, a Warsaw-based computer engineering and cybersecurity student focused on automation, cloud support, IAM, and secure digital operations.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background dark">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
