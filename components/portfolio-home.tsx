'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { projects, type Category } from '@/lib/projects';
import { useLanguage } from '@/components/language-provider';
import { uiText, categoryLabels } from '@/lib/ui-text';
import { localizeProject } from '@/lib/project-translations';
import { AsciiComputer } from '@/components/ascii-computer';

type Filter = 'Todos' | Category;
const filters: Filter[] = ['Todos', 'Profissional', 'Académico', 'Criativo', 'Pessoal'];
const stack = [
  ['PHP', 'Laravel', 'REST APIs', 'auth'],
  ['JavaScript', 'TypeScript', 'React', 'HTML / CSS'],
  ['MySQL', 'MariaDB', 'Room', 'model'],
  ['Python', 'C#', 'C++', 'Kotlin'],
  ['Git', 'GitHub', 'Cloudflare', 'Android Studio'],
  ['Photoshop', 'Illustrator', 'CorelDRAW', 'DaVinci Resolve', '3ds Max'],
];
const EMAIL = 'a22411046@mail.islagaia.pt';
const LINKEDIN = 'https://www.linkedin.com/in/pedro-pacheco-232183252/';

export function PortfolioHome() {
  const { language } = useLanguage();
  const t = uiText[language].home;
  const [filter, setFilter] = useState<Filter>('Todos');
  useEffect(() => {
    document.title = 'Pedro Pacheco — Developer';
    const description = language === 'pt'
      ? 'Pedro Pacheco — portfólio de desenvolvimento de software, projetos full-stack em Laravel/PHP, aplicações Android em Kotlin e websites.'
      : 'Pedro Pacheco — software development portfolio, full-stack Laravel/PHP projects, Kotlin Android applications and websites.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [language]);
  const filtered = filter === 'Todos' ? projects : projects.filter(p => p.category === filter);
  const usedFilters = filters.filter(f => f === 'Todos' || projects.some(p => p.category === f));

  return <main id="inicio">
    <section className="hero">
      <AsciiComputer/>
      <div className="container hero-inner">
      <p className="availability"><span className="dot"/>{t.availability}</p>
      <h1>Pedro Pacheco</h1>
      <p className="hero-role">{t.role}</p>
      <p className="hero-desc">{t.heroDesc}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#projetos">{t.viewProjects} <ArrowRight size={16}/></a>
        <a className="btn btn-ghost" href="/Pedro_Pacheco_CV.pdf" download="Pedro_Pacheco_CV.pdf"><Download size={16}/> {t.downloadCV}</a>
        <a className="btn btn-ghost" href="https://github.com/pedropacheco004" target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub</a>
        <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/> LinkedIn</a>
      </div>
      </div>
    </section>

    <section id="projetos" className="section container">
      <div className="section-head">
        <h2>{t.projectsTitle}</h2>
        <div className="filters" role="group" aria-label={t.filterLabel}>
          {usedFilters.map(item => <button key={item} type="button" className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{t.filters[filters.indexOf(item)]}</button>)}
        </div>
      </div>
      <div className="project-list">
        {filtered.map(project => {
          const localized = localizeProject(project, language);
          return <Link href={`/projetos/${project.slug}`} className="project-row" key={project.slug}>
            <div className="project-meta"><span>{project.year}</span><span>{categoryLabels[language][project.category]}</span></div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{localized.description}</p>
              <ul className="tags">{project.stack.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <ArrowUpRight size={20} className="card-arrow"/>
          </Link>;
        })}
      </div>
    </section>

    <section id="sobre" className="section container">
      <div className="about">
        <div>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutP1}</p>
          <p>{t.aboutP2}</p>
        </div>
        <div>
          <h3 className="sub">{t.skillsTitle}</h3>
          <dl className="skills">
            {stack.map((items, i) => <div key={i}><dt>{t.stackGroups[i]}</dt><dd>{items.map(item => item === 'auth' ? t.auth : item === 'model' ? t.dataModel : item).join(', ')}</dd></div>)}
          </dl>
          <h3 className="sub">{t.experienceTitle}</h3>
          <ol className="timeline">
            <li><span>{t.timeline1Date}</span><div><strong>{t.timeline1Title}</strong><p>{t.timeline1Desc}</p></div></li>
            <li><span>{t.timeline2Date}</span><div><strong>{t.timeline2Title}</strong><p>{t.timeline2Desc}</p></div></li>
            <li><span>{t.timeline3Date}</span><div><strong>{t.timeline3Title}</strong><p>{t.timeline3Desc}</p></div></li>
            <li><span>{t.timeline4Date}</span><div><strong>{t.timeline4Title}</strong><p>{t.timeline4Desc}</p></div></li>
          </ol>
        </div>
      </div>
    </section>

    <section id="contacto" className="section container contact">
      <h2>{t.contactTitle}</h2>
      <p>{t.contactDesc}</p>
      <div className="contact-links">
        <a href={`mailto:${EMAIL}`}><Mail size={17}/> {EMAIL}</a>
        <a href="https://github.com/pedropacheco004" target="_blank" rel="noopener noreferrer"><Github size={17}/> github.com/pedropacheco004</a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn</a>
        <a href="/Pedro_Pacheco_CV.pdf" download="Pedro_Pacheco_CV.pdf"><Download size={17}/> {t.downloadCV}</a>
      </div>
    </section>

    <footer className="site-footer container"><span>© {new Date().getFullYear()} Pedro Pacheco</span><a href="#inicio">{t.backTop} ↑</a></footer>
  </main>;
}
