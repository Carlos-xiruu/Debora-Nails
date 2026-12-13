import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Bodoni_Moda } from 'next/font/google';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1b100d',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://deboranails.com.br'),
  title: 'Debora Nails | Unhas e Maquiagem em Jaraguá do Sul',
  description: 'Unhas, maquiagem e cuidado em cada detalhe para você se sentir bem em Jaraguá do Sul.',
  manifest: '/manifest-landing.json',
  alternates: { canonical: 'https://deboranails.com.br' },
  robots: { index: true, follow: true },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Debora Nails',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Debora Nails | Unhas e Maquiagem',
    description: 'Unhas, maquiagem e cuidado em cada detalhe. Agende seu horário.',
    url: 'https://deboranails.com.br',
    images: [
      {
        url: '/og-debora.jpg',
        width: 1200,
        height: 630,
        alt: 'Debora Silva, nail designer, segurando três esmaltes em gel no estúdio',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Debora Nails | Unhas e Maquiagem',
    description: 'Unhas, maquiagem e cuidado em cada detalhe.',
    images: ['/og-debora.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${instrumentSans.variable} ${bodoni.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
