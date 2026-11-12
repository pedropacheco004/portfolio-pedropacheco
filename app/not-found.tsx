'use client';
import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';
export default function NotFound() {
  const { language } = useLanguage();
  const t = uiText[language].notFound;
  return <main className="not-found page-container"><span>404 / NOT FOUND</span><h1>{t.title}<span>.</span></h1><Link href="/">{t.home} ↗</Link></main>;
}
