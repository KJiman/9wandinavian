import '@/src/styles/globals.css'
import type { Metadata } from 'next'
import Footer from '@/src/app/components/footer'
import Header from '@/src/app/components/header'

const siteName = '9wandinavian'
const description = '9wandinavian personal blog'
const url = 'https://www.9wandinavian.com'
const ogImageUrl = '/og.png'
const ogAltImageUrl = '/og-alt.png'

export const metadata: Metadata = {
  // manifest: 'https://9wandinavian.com/manifest.json',
  title: {
    default: 'HOME | 9wandinavian',
    template: '%s | 9wandinavian',
  },
  description,
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: {
      default: siteName,
      template: '%s | 9wandinavian',
    },
    description,
    url,
    siteName,
    images: [
      {
        url: ogImageUrl,
        width: 800,
        height: 600,
      },
      {
        url: ogAltImageUrl,
        width: 1800,
        height: 1600,
        alt: 'ogp画像',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    images: [
      {
        url: ogImageUrl,
        width: 800,
        height: 600,
      },
      {
        url: ogAltImageUrl,
        width: 1800,
        height: 1600,
        alt: 'ogp画像',
      },
    ],
  },
  alternates: {
    canonical: url,
  },
  // verification: {
  //   google: 'サーチコンソール',
  // },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-800 font-mono text-gray-100">
        <Header />
        <main className="mx-auto min-h-[calc(100vh_-_168px)] px-5 md:max-w-7xl md:px-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
