'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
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
  const links = [[t.projects, '#projetos'], [t.about, '#sobre'], [t.contact, '#contacto']];
  return <header className="site-header"><div className="nav container">
    <Link className="brand" href="/" aria-label={t.home}>Pedro Pacheco</Link>
    <nav className={`nav-links ${open ? 'open' : ''}`} aria-label={t.nav}>
      {links.map(([label, href]) => <Link key={href} href={`${root}${href}`} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <div className="nav-actions">
      <div className="lang" role="group" aria-label={t.language}>
        <button type="button" lang="pt" aria-label="Português" aria-pressed={language === 'pt'} className={language === 'pt' ? 'active' : ''} onClick={() => setLanguage('pt')}>PT</button>
        <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
      </div>
      <button className="menu-toggle" type="button" aria-label={open ? t.menuClose : t.menuOpen} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
  </div></header>;
}
