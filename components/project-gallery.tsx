'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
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
  return <section className="container gallery" aria-labelledby="gallery-heading">
    <div className="case-row"><h2 id="gallery-heading">{t.title}</h2><p>{t.desc}</p></div>
    {groups.map(group => <div className="gallery-group" key={group}>
      <h3 className="sub">{group}</h3>
      <div className="gallery-grid">{gallery.map((item, index) => item.group === group ? <button type="button" className="gallery-item" key={item.src} onClick={() => openImage(index)} aria-label={`${t.enlarge} ${item.title}`}>
        <Image src={item.src} alt={item.title} width={1917} height={920} sizes="(max-width: 760px) 100vw, 540px"/>
        <span>{item.title}</span>
      </button> : null)}</div>
    </div>)}
    <dialog className="gallery-dialog" ref={dialogRef} onClick={e => { if (e.target === dialogRef.current) dialogRef.current?.close(); }} aria-label={t.expanded}>
      <div className="gallery-dialog-head"><span>{gallery[selected].title}</span><button onClick={() => dialogRef.current?.close()} type="button" aria-label={t.close}><X size={20}/></button></div>
      <Image src={gallery[selected].src} alt={gallery[selected].title} width={1917} height={920} sizes="96vw"/>
    </dialog>
  </section>;
}
