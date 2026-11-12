'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '@/lib/projects';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';

export function ProjectGallery({ gallery }: { gallery: ProjectScreenshot[] }) {
  const { language } = useLanguage();
  const t = uiText[language].gallery;
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const groups = [...new Set(gallery.map(item => item.group))];
  const openImage = (index: number) => { setSelected(index); dialogRef.current?.showModal(); };
  return <section className="case-gallery page-container" aria-labelledby="gallery-heading">
    <div className="section-header"><div className="eyebrow"><span className="eyebrow-line"/> PROJECT GALLERY / CODEVISO</div><span className="section-meta">{t.meta}</span></div>
    <div className="gallery-intro"><h2 id="gallery-heading">{t.title1}<br/><span>{t.title2}</span></h2><p>{t.desc}</p></div>
    {groups.map(group => <div className="gallery-group" key={group}>
      <div className="gallery-group-title"><span>{group}</span><span>{String(gallery.filter(item => item.group === group).length).padStart(2,'0')} {t.images}</span></div>
      <div className="gallery-grid">{gallery.map((item, index) => item.group === group ? <button type="button" className="gallery-card" key={item.src} onClick={() => openImage(index)} aria-label={`${t.enlarge} ${item.title}`}>
        <span className="gallery-image"><Image src={item.src} alt={item.title} width={1917} height={920} sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 550px"/></span>
        <span className="gallery-caption"><span>{item.title}</span><ArrowUpRight size={17}/></span>
      </button> : null)}</div>
    </div>)}
    <dialog className="gallery-dialog" ref={dialogRef} onClick={e => { if (e.target === dialogRef.current) dialogRef.current?.close(); }} aria-label={t.expanded}>
      <div className="gallery-dialog-content"><div className="gallery-dialog-head"><span>{gallery[selected].title}</span><button onClick={() => dialogRef.current?.close()} type="button" aria-label={t.close}><X size={21}/></button></div><Image src={gallery[selected].src} alt={gallery[selected].title} width={1917} height={920} sizes="96vw"/></div>
    </dialog>
  </section>;
}
