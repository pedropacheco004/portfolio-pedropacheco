import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { LanguageProvider } from '@/components/language-provider';

export const metadata: Metadata = {
  title: { default: 'Pedro Pacheco — Developer Portfolio', template: '%s | Pedro Pacheco' },
  description: 'Pedro Pacheco — portfólio de desenvolvimento de software, projetos full-stack em Laravel/PHP, aplicações Android em Kotlin e websites.',
  keywords: ['Pedro Pacheco', 'software developer', 'portfólio', 'Laravel', 'PHP', 'Kotlin', 'Python', 'C#', 'C++'],
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body><LanguageProvider><SiteHeader/>{children}</LanguageProvider></body></html>;
}
