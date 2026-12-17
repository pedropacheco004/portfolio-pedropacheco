'use client';
import type { Visual } from '@/lib/projects';
import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';

/** Only projects with real screenshots get a visual; the others are presented with text only. */
export function ProjectVisual({ kind, large = false }: { kind: Visual; large?: boolean }) {
  const { language } = useLanguage();
  const t = uiText[language].visual;
  if (kind !== 'codeviso') return null;
  return (
    <div className={`cover ${large ? 'cover-large' : ''}`}>
      <Image src="/images/codeviso/codeviso-01-home.webp" width={1916} height={901} alt={t.codevisoAlt} sizes={large ? '(max-width: 1100px) 100vw, 1100px' : '(max-width: 760px) 100vw, 540px'}/>
    </div>
  );
}
