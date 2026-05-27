import type { Metadata } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const archivo = Archivo({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '700', '800', '900'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const BASE_URL = 'https://rasya-portfolio-gilt.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Naufal Qathafa Rasya Hidayat — Software Engineer & ML Enthusiast',
    template: '%s | Rasya Hidayat',
  },
  description:
    'Portfolio of Naufal Qathafa Rasya Hidayat (Rasya Hidayat) — Software Engineer & ML Enthusiast from Purwokerto, Indonesia. Fullstack web, mobile, and AI-powered apps.',
  keywords: [
    'Naufal Qathafa Rasya Hidayat',
    'Rasya Hidayat',
    'Naufal Rasya',
    'Rasya',
    'rasya hidayat',
    'naufal qathafa rasya hidayat',
    'software engineer purwokerto',
    'fullstack developer indonesia',
    'flutter developer',
    'next.js developer',
    'AI ML engineer',
    'SMK Telkom Purwokerto',
    'Telkom University Bandung',
    'IntechCode',
    'LKS Web Technologies',
  ],
  authors: [{ name: 'Naufal Qathafa Rasya Hidayat', url: BASE_URL }],
  creator: 'Naufal Qathafa Rasya Hidayat',
  publisher: 'Naufal Qathafa Rasya Hidayat',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Rasya Hidayat Portfolio',
    title: 'Naufal Qathafa Rasya Hidayat — Software Engineer & ML Enthusiast',
    description:
      'Portfolio of Naufal Qathafa Rasya Hidayat — Fullstack web, mobile, and AI-powered apps. Based in Purwokerto, Indonesia.',
    images: [
      {
        url: '/rasya-hidayat.png',
        width: 1200,
        height: 630,
        alt: 'Naufal Qathafa Rasya Hidayat — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Naufal Qathafa Rasya Hidayat — Software Engineer & ML Enthusiast',
    description:
      'Fullstack web, mobile, and AI-powered apps. Based in Purwokerto, Indonesia.',
    images: ['/rasya-hidayat.png'],
    creator: '@rasyyao',
  },
  alternates: {
    canonical: BASE_URL,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Naufal Qathafa Rasya Hidayat',
  alternateName: ['Rasya Hidayat', 'Rasya', 'Naufal Rasya'],
  url: BASE_URL,
  image: `${BASE_URL}/rasya-hidayat.png`,
  jobTitle: 'Software Engineer',
  description:
    'Software Engineer & ML Enthusiast from Purwokerto, Indonesia. Builds fullstack web apps, mobile systems, and AI-powered tools.',
  email: 'naufalrasya21907@gmail.com',
  sameAs: [
    'https://github.com/Rasyyao',
    'https://linkedin.com/in/rasyahidayat',
    'https://instagram.com/rasyyao',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Purwokerto',
    addressCountry: 'ID',
  },
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'SMK Telkom Purwokerto',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Telkom University Bandung',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
