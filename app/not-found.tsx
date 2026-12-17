'use client';
import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';
export default function NotFound() {
  const { language } = useLanguage();
  const t = uiText[language].notFound;
  return <main className="not-found container"><span>404</span><h1>{t.title}</h1><Link className="btn btn-ghost" href="/">{t.home}</Link></main>;
}
