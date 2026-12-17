'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole } from 'lucide-react';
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

  const link = project.external
    ? <a className="btn btn-primary" href={project.external} rel="noopener noreferrer" target="_blank">{t.visit} <ArrowUpRight size={16}/></a>
    : project.repository
      ? <a className="btn btn-primary" href={project.repository} rel="noopener noreferrer" target="_blank">{t.github} <ArrowUpRight size={16}/></a>
      : project.slug === 'sige-deall' ? <span className="private"><LockKeyhole size={15}/> {t.private}</span> : null;

  return <main className="case">
    <section className="container case-head">
      <Link href="/#projetos" className="back"><ArrowLeft size={16}/> {t.back}</Link>
      <h1>{project.title}</h1>
      <p className="case-intro">{project.intro}</p>
      <dl className="case-meta">
        <div><dt>{t.type}</dt><dd>{categoryLabels[language][project.category]}</dd></div>
        <div><dt>{t.responsibility}</dt><dd>{project.role}</dd></div>
        <div><dt>{t.year}</dt><dd>{project.year}</dd></div>
      </dl>
      {link && <div className="case-link">{link}</div>}
    </section>

    {project.visual === 'codeviso' && <section className="container">
      <figure className="case-figure">
        <ProjectVisual kind={project.visual} large/>
        <figcaption>{t.actualShot}</figcaption>
      </figure>
    </section>}

    <section className="container case-body">
      <div className="case-row"><h2>{t.context}</h2><p>{project.problem}</p></div>
      <div className="case-row"><h2>{t.approach}</h2><p>{project.approach}</p></div>
      <div className="case-row"><h2>{t.features}</h2><ul className="feature-list">{project.modules.map(m => <li key={m}>{m}</li>)}</ul></div>
      <div className="case-row"><h2>{t.technologies}</h2><div><ul className="tags">{project.stack.map(s => <li key={s}>{s}</li>)}</ul>{project.note && <p className="note">{project.note}</p>}</div></div>
    </section>

    {project.gallery && <ProjectGallery gallery={project.gallery}/>}

    <section className="container">
      <Link href={`/projetos/${next.slug}`} className="next-link"><span>{t.next}</span><strong>{next.title} <ArrowRight size={20}/></strong></Link>
    </section>

    <footer className="site-footer container"><span>© {new Date().getFullYear()} Pedro Pacheco</span><Link href="/">{t.home}</Link></footer>
  </main>;
}
