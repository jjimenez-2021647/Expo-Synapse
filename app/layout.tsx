import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'SynapseCode',
  description:
    'SynapseCode es una plataforma web para programar, aprender y colaborar en tiempo real desde el navegador: editor colaborativo, IA integrada, ejecución de código, llamadas, control de versiones y herramientas para educación e instituciones.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/IconoSynapse.jpg', type: 'image/jpeg' }],
    shortcut: ['/IconoSynapse.jpg'],
    apple: [{ url: '/IconoSynapse.jpg', type: 'image/jpeg' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050812',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
