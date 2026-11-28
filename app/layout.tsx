import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './personal-site.css'
import { site } from '@/data/site'

const siteUrl = 'https://www.asadfrost.in'
const displayFont = Cormorant_Garamond({ variable: '--font-display', weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], subsets: ['latin'], display: 'swap' })
const uiFont = Inter({ variable: '--font-ui', subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.metadata.title,
  description: site.metadata.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: site.brand.name,
    title: site.metadata.title,
    description: site.metadata.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.metadata.title,
    description: site.metadata.description,
  },
  generator: 'Next.js',
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  viewportFit: 'cover',
  themeColor: '#ffb8a8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${uiFont.variable} antialiased`}>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: site.brand.name, description: site.metadata.description, inLanguage: 'en', publisher: { '@id': `${siteUrl}/#person` }, about: { '@id': `${siteUrl}/#person` } },
            { '@type': 'Person', '@id': `${siteUrl}/#person`, name: site.brand.name, jobTitle: 'Dental student and writer', url: siteUrl },
          ],
        }) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
