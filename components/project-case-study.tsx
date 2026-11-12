'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, Layers3, LockKeyhole, TerminalSquare } from 'lucide-react';
import { ProjectVisual } from '@/components/project-visual';
import { ProjectGallery } from '@/components/project-gallery';
import { useLanguage } from '@/components/language-provider';
import { categoryLabels, uiText } from '@/lib/ui-text';
import { localizeProject } from '@/lib/project-translations';
import type { Project } from '@/lib/projects';

export function ProjectCaseStudy({ project: original, next }: { project: Project; next: Project }) {
  const { language } = useLanguage();
  const t = uiText[language].case;
  const project = localizeProject(original, language);
  useEffect(() => {
    document.title = `${project.title} | Pedro Pacheco`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', project.description);
  }, [language, project.title, project.description]);
  return <main className="case-page">
    <section className="case-hero page-container">
      <Link href="/#projetos" className="case-back"><ArrowLeft size={16}/>{t.back}</Link>
      <div className="case-kicker"><span>CASE STUDY / {project.number}</span><span>{t.development} · {project.year}</span></div>
      <div className="case-heading"><div><div className="case-category"><span className="status-dot"/>{project.eyebrow}</div><h1>{project.title}<span className="case-dot">.</span></h1><p>{project.intro}</p></div><div className="case-heading-icon"><Layers3 size={39}/></div></div>
      <div className="case-metadata"><div><span>{t.type}</span><strong>{categoryLabels[language][project.category]}</strong></div><div><span>{t.responsibility}</span><strong>{project.role}</strong></div><div><span>{t.year}</span><strong>{project.year}</strong></div>
        <div>{project.external ? <a className="case-external" href={project.external} rel="noopener noreferrer" target="_blank">{project.externalLabel || t.visit} <ArrowUpRight size={18}/></a> : project.repository ? <a className="case-external" href={project.repository} rel="noopener noreferrer" target="_blank">{t.github} <ArrowUpRight size={18}/></a> : <span className="case-private"><LockKeyhole size={15}/>{project.slug === 'sige-deall' ? t.private : t.caseStudy}</span>}</div>
      </div>
    </section>
    <section className="case-visual page-container"><ProjectVisual kind={project.visual} large/><span>{project.slug === 'codeviso' ? t.actualShot : t.conceptual}</span></section>
    {project.gallery && <ProjectGallery gallery={project.gallery}/>}
    <section className="case-content page-container">
      <div className="case-content-grid"><div className="case-side-label">{t.context}</div><div><div className="eyebrow"><span className="eyebrow-line"/>{t.challenge}</div><h2>{t.problemTitle1}<br/><span>{t.problemTitle2}</span></h2><p>{project.problem}</p><div className="case-divider"/><div className="eyebrow"><span className="eyebrow-line"/>{t.approach}</div><h2>{t.approachTitle1}<br/><span>{t.approachTitle2}</span></h2><p>{project.approach}</p></div></div>
      <div className="case-content-grid case-second-grid"><div className="case-side-label">{t.developmentSection}</div><div><div className="eyebrow"><span className="eyebrow-line"/>{t.features}</div><h2>{t.featuresTitle1}<br/><span>{t.featuresTitle2}</span></h2><div className="case-modules">{project.modules.map((module, i) => <div key={module}><span>{String(i + 1).padStart(2,'0')}</span><strong>{module}</strong><Check size={17}/></div>)}</div></div></div>
      <div className="case-content-grid case-second-grid"><div className="case-side-label">{t.techSection}</div><div><div className="eyebrow"><span className="eyebrow-line"/> TECH STACK</div><h2>{t.technologiesTitle1}<br/><span>{t.technologiesTitle2}</span></h2><div className="case-stack">{project.stack.map(s => <span key={s}><TerminalSquare size={15}/>{s}</span>)}</div>{project.note && <div className="case-note"><LockKeyhole size={20}/><p>{project.note}</p></div>}</div></div>
    </section>
    <section className="case-next"><div className="page-container"><div className="eyebrow"><span className="eyebrow-line"/>{t.continue}</div><Link href={`/projetos/${next.slug}`} className="case-next-link"><div><span>{t.next} / {next.number}</span><h2>{next.title}</h2></div><ArrowUpRight size={42}/></Link><Link className="case-home" href="/#projetos"><ArrowLeft size={16}/>{t.all}</Link></div></section>
    <footer className="site-footer page-container"><span>© {new Date().getFullYear()} PEDRO PACHECO</span><span>{t.built} ✳</span><Link href="/">{t.home} <ChevronRight size={14}/></Link></footer>
  </main>;
}
