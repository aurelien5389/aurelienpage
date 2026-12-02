import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import MobileCta from '@/components/MobileCta'
import SourceTracker from '@/components/SourceTracker'
import Consentement from '@/components/Consentement'
import './globals.css'

// Polices auto-hébergées (licence SIL Open Font, fichiers dans app/fonts)
// Titres : une seule graisse (700), fichier statique léger
const titre = localFont({
  src: './fonts/BricolageGrotesque-latin-700.woff2',
  weight: '700',
  variable: '--font-titre',
  display: 'swap',
})

// Corps : display « optional » pour que le texte principal (élément LCP) s'affiche sans attendre la police
const corps = localFont({
  src: [
    { path: './fonts/AtkinsonHyperlegible-latin-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/AtkinsonHyperlegible-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/AtkinsonHyperlegible-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-corps',
  display: 'optional',
})

const siteUrl = 'https://aurelienpage.fr'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aurélien PAGE · Consultant SEO, GEO et SEA à Laval et Rennes',
  description:
    'Consultant SEO, GEO et SEA à Laval et Rennes : être trouvé sur Google et cité par ChatGPT, Perplexity et les AI Overviews. Audits, accompagnement, Google Ads, formations. Diagnostic offert.',
  authors: [{ name: 'Aurélien PAGE' }],
  creator: 'Aurélien PAGE',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: 'Aurélien PAGE',
    title: 'Aurélien PAGE · Consultant SEO, GEO et SEA à Laval et Rennes',
    description:
      "J'aide les entreprises à être trouvées sur Google et citées par les IA : audits SEO et GEO, accompagnement, Google Ads, formations. Laval, Rennes et à distance.",
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Aurélien PAGE, consultant SEO & Marketing Digital · Rennes',
      },
    ],
  },
  // Pas de twitter:title ni twitter:description globaux : X reprend og:title et og:description de chaque page
  twitter: {
    card: 'summary_large_image',
    images: ['/og-default.png'],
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
  alternates: {
    canonical: siteUrl,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${titre.variable} ${corps.variable}`}>
      <head>
        <meta name="linkavista" content="827c28e9c1345e8c219346980b36d6ff361aa478" />
        <meta name="verify" content="8hWJhvVS3AmROevU4ByjnfuHGkh0v5nF" />
        {/* File d'attente gtag seulement : aucune requête ni cookie tant que gtag.js n'est pas chargé.
            gtag.js n'est chargé qu'après consentement (components/Consentement.tsx). Placer js et config
            en tête de file garantit que les événements envoyés avant le chargement partent bien. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${'G-ZVYC2J060V'}');`,
          }}
        />
      </head>
      <body>
        {/* Google Analytics : chargé seulement après consentement (components/Consentement.tsx) */}
        {/* Données structurées : un seul graphe JSON-LD par page, rendu par chaque page (lib/schema.ts, pageGraph) */}
        {children}
        <SourceTracker />
        <Consentement />
        <MobileCta />
        <Script src="/chatbot.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
