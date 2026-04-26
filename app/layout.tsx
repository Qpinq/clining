import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ConditionalLayout } from '@/components/layout'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: {
    default: 'CleanPro — Профессиональный клининг в Москве',
    template: '%s | CleanPro',
  },
  description: 'Калькулятор стоимости уборки онлайн. Квартиры, дома, офисы. Работаем без выходных.',
  keywords: ['клининг', 'уборка', 'Москва', 'квартиры', 'офисы', 'химчистка', 'генеральная уборка'],
  authors: [{ name: 'CleanPro' }],
  creator: 'CleanPro',
  publisher: 'CleanPro',
  metadataBase: new URL('https://cleanpro.ru'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://cleanpro.ru',
    title: 'CleanPro — Профессиональный клининг в Москве',
    description: 'Калькулятор стоимости уборки онлайн. Квартиры, дома, офисы. Работаем без выходных.',
    siteName: 'CleanPro',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CleanPro — Профессиональный клининг в Москве',
    description: 'Калькулятор стоимости уборки онлайн. Квартиры, дома, офисы. Работаем без выходных.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={inter.className}>
      <body className="min-h-screen flex flex-col">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
