'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/language-provider';
import { uiText } from '@/lib/ui-text';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = uiText[language].header;
  useEffect(() => { setOpen(false); }, [pathname]);
  const root = pathname === '/' ? '' : '/';
  const links = [[t.about, '#sobre'], [t.projects, '#projetos'], [t.stack, '#stack'], [t.contact, '#contacto']];
  return <header className="site-header"><div className="nav-wrap page-container">
    <Link className="brand" href="/" aria-label={t.home}><span className="brand-mark">P<span>/</span>P</span><span className="brand-text">PEDRO PACHECO <small>DEVELOPER PORTFOLIO</small></span></Link>
    <nav className={`desktop-nav ${open ? 'nav-open' : ''}`} aria-label={t.nav}>{links.map(([label, href]) => <Link key={href} href={`${root}${href}`} onClick={() => setOpen(false)}>{label}</Link>)}</nav>
    <div className="nav-actions">
      <div className="language-switch" role="group" aria-label={t.language}>
        <button type="button" lang="pt" aria-label="Português" aria-pressed={language === 'pt'} className={language === 'pt' ? 'active' : ''} onClick={() => setLanguage('pt')}>PT</button>
        <span aria-hidden="true">/</span>
        <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
      </div>
      <Link className="nav-cta" href={`${root}#contacto`}>{t.talk} <ArrowUpRight size={15}/></Link>
      <button className="mobile-menu" type="button" aria-label={open ? t.menuClose : t.menuOpen} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </div></header>;
}
