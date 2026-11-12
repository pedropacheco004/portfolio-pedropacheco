'use client';
import type { Visual } from '@/lib/projects';
import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';
import { Activity, Bell, BarChart3, CheckCircle2, CirclePlay, Code2, Database, Film, FolderOpen, Headphones, Layers, LockKeyhole, Music2, ShieldCheck, TrendingUp } from 'lucide-react';

export function ProjectVisual({ kind, large = false }: { kind: Visual; large?: boolean }) {
  const { language } = useLanguage();
  const t = uiText[language].visual;
  if (kind === 'sige') return (
    <div className={`project-visual visual-sige visual-sige-concept ${large ? 'visual-large' : ''}`} aria-label={language === "pt" ? "Diagrama conceptual da arquitetura modular do SIGE DEALL — não representa a interface real" : "Conceptual diagram of the modular architecture of SIGE DEALL — not the actual interface"}>
      <div className="sige-architecture">
        <div className="sige-concept-top"><span><LockKeyhole size={14}/> {t.privateSystem}</span><span>{t.architecture}</span></div>
        <div className="sige-concept-title"><span>{t.projectArch}</span><strong>SIGE <em>DEALL</em></strong><small>MODULAR · ROLE-BASED · FULL-STACK</small></div>
        <div className="sige-nodes"><div><Layers size={17}/> {t.developments}</div><div><Database size={17}/> {t.finance}</div><div><ShieldCheck size={17}/> {t.permissions}</div><div><FolderOpen size={17}/> {t.documents}</div></div>
        <div className="sige-concept-bottom"><span>Laravel · Livewire · MySQL</span><span><LockKeyhole size={12}/> {t.noPrivate}</span></div>
      </div>
      <span className="visual-watermark">SIGE / 01</span>
    </div>
  );
  if (kind === 'codeviso') return (
    <div className={`project-visual visual-codeviso visual-codeviso-photo ${large ? 'visual-large' : ''}`}>
      <div className="codeviso-photo-frame"><Image src="/images/codeviso/codeviso-01-home.webp" width={1916} height={901} alt={t.codevisoAlt} sizes={large ? '90vw' : '(max-width: 850px) 100vw, 600px'} /></div>
      <span className="codeviso-photo-label"><span className="status-dot"/> {t.screenshot}</span>
    </div>
  );
  if (kind === 'fredemundus') return (
    <div className={`project-visual visual-fredemundus ${large ? 'visual-large' : ''}`} aria-label={t.fredemundusAlt}>
      <div className="frede-halo frede-halo-one"/><div className="frede-halo frede-halo-two"/>
      <div className="frede-mark">F<span>R</span></div>
      <div className="frede-lines"><i/><i/><i/><i/><i/></div>
      <div className="frede-title">FREDEMUNDUS <span>RESIDENCE</span></div>
      <div className="frede-subtitle">{t.resSubtitle}</div>
      <span className="frede-concept-label">{t.concept} · 2026</span>
    </div>
  );
  if (kind === 'bala') return (
    <div className={`project-visual visual-bala ${large ? 'visual-large' : ''}`}><div className="bala-noise"/><div className="bala-top"><span>CLASSIFIED / DOSSIER 001</span><span>REC <i/></span></div><div className="bala-content"><span>{t.shortFilm}</span><strong>BALA<br/>CERTEIRA<span>.</span></strong><span>{t.comedy} · 2026</span></div><div className="bala-bottom"><Film size={19}/><span>TAKE 01 / WRONG TARGET</span><span>00:02:28</span></div></div>
  );
  if (kind === 'anchor') return (
    <div className={`project-visual visual-anchor ${large ? 'visual-large' : ''}`}><div className="anchor-header"><div className="anchor-logo">A<span>.</span></div><span>{t.insurance}</span></div><div className="anchor-message"><span>{t.protection}</span><strong>{t.decisions1}<br/>{t.decisions2}<span>.</span></strong><i/></div><div className="anchor-panels"><div><ShieldCheck size={18}/> {t.insuranceLabel}</div><div><TrendingUp size={18}/> {t.creditLabel}</div><div><LockKeyhole size={18}/> {t.trust}</div></div></div>
  );
  if (kind === 'music') return (
    <div className={`project-visual visual-music ${large ? 'visual-large' : ''}`}><div className="music-glow"/><div className="phone-shell"><div className="phone-pill"/><div className="phone-top">NOW PLAYING <span>···</span></div><div className="record-art"><Music2 size={47}/></div><div className="record-title">Midnight Frequency</div><div className="record-artist">LOCAL LIBRARY · 01</div><div className="record-progress"><i/></div><div className="music-control">◀◀ <CirclePlay size={31} fill="#bbf7d0" color="#bbf7d0"/> ▶▶</div><div className="phone-nav"><Headphones size={13}/> LIBRARY&nbsp;&nbsp; / &nbsp;&nbsp;PLAYLISTS</div></div></div>
  );
  return (
    <div className={`project-visual visual-shift ${large ? 'visual-large' : ''}`}><div className="shift-bars"><span>{t.documentary} / 2026</span><span>4K · 25FPS</span></div><div className="shift-title">SHI<span>F</span>T<span className="shift-dot">.</span></div><div className="shift-line"><span>{t.freshLook}</span><i/></div><div className="shift-bottom"><CirclePlay size={36}/><span>{t.exploreDoc}</span></div></div>
  );
}
