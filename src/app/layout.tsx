import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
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
    'Chapadão do Céu'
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#090b0e] text-slate-200 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
