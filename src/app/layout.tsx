import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ultimatetecnologia.com.br'),
  title: {
    default: 'Ultimate Soluções e Tecnologia Ltda. | Plataformas Digitais & GovTech',
    template: '%s | Ultimate Soluções e Tecnologia Ltda.',
  },
  description: 'Desenvolvimento de plataformas inteligentes, sistemas web de missão crítica e soluções digitais especializadas na modernização da gestão pública e privada.',
  keywords: [
    'Ultimate Soluções e Tecnologia',
    'GovTech',
    'Gestão Pública Municipal',
    'Tramitação Eletrônica',
    'Diário Oficial Eletrônico',
    'Progressão Funcional RH',
    'Painel de Obras Públicas',
    'Fila de Creche Transparente',
    'Portal da Transparência',
    'Sistemas para prefeituras'
  ],
  authors: [{ name: 'Ultimate Soluções e Tecnologia Ltda.' }],
  creator: 'Ultimate Soluções e Tecnologia Ltda.',
  icons: {
    icon: '/brand/ultimate.png',
    apple: '/brand/ultimate.png',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://ultimatetecnologia.com.br',
    siteName: 'Ultimate Soluções e Tecnologia Ltda.',
    title: 'Ultimate Soluções e Tecnologia Ltda. | Plataformas Digitais & GovTech',
    description: 'Tecnologia que transforma ideias em soluções para modernização administrativa e pública.',
    images: [
      {
        url: '/brand/ultimate-hero.png',
        width: 1536,
        height: 1024,
        alt: 'Ultimate Soluções e Tecnologia',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('ultimate-theme')==='light'?'light':'dark'}catch{}" }} /></head>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
