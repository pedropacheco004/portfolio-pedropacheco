'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, ChevronRight, Code2, Cpu, Database, Github, Layers3, Mail, ShieldCheck, Sparkles, Workflow, Download } from 'lucide-react';
import { projects, type Category } from '@/lib/projects';
import { useLanguage } from '@/components/language-provider';
import { uiText, categoryLabels } from '@/lib/ui-text';
import { localizeProject } from '@/lib/project-translations';
import { ProjectVisual } from '@/components/project-visual';
import { Terminal } from '@/components/terminal';

type Filter = 'Todos' | Category;
const filters: Filter[] = ['Todos', 'Profissional', 'Académico', 'Criativo', 'Pessoal'];
const stack = [
  { title: 'Back-end', items: ['PHP', 'Laravel', 'REST APIs', 'Autenticação'], icon: Database },
  { title: 'Front-end', items: ['JavaScript', 'TypeScript', 'React', 'HTML / CSS'], icon: Code2 },
  { title: 'Bases de dados', items: ['MySQL', 'MariaDB', 'Room', 'Modelação'], icon: Layers3 },
  { title: 'Outras linguagens', items: ['Python', 'C#', 'C++', 'Kotlin'], icon: Code2 },
  { title: 'Ferramentas', items: ['Git', 'GitHub', 'Cloudflare', 'Android Studio'], icon: Cpu },
];

export function PortfolioHome() {
  const { language } = useLanguage();
  const t = uiText[language].home;
  const [filter, setFilter] = useState<Filter>('Todos');
  useEffect(() => {
    document.title = 'Pedro Pacheco — Developer Portfolio';
    const description = language === 'pt'
      ? 'Pedro Pacheco — portfólio de desenvolvimento de software, projetos full-stack em Laravel/PHP, aplicações Android em Kotlin e websites.'
      : 'Pedro Pacheco — software development portfolio, full-stack Laravel/PHP projects, Kotlin Android applications and websites.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [language]);
  const filtered = filter === 'Todos' ? projects : projects.filter(p => p.category === filter);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-enter', { opacity: 0, y: 23 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.13, ease: 'power3.out' });
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 91%', once: true } });
      });
    });
    return () => ctx.revert();
  }, []);
  return <main>
    <section className="hero page-container" id="inicio">
      <div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/><div className="hero-grid"/>
      <div className="hero-main"><div className="hero-content"><div className="hero-availability hero-enter"><span className="pulse-dot"/> {t.availability} <span className="availability-arrow">↗</span></div>
        <div className="hero-kicker hero-enter"><span>01</span> / HELLO WORLD <span className="kicker-line"/></div>
        <h1 className="hero-title hero-enter">{t.heroLine1}<br/><span className="text-shine">{t.heroAccent}</span><br/>{t.heroLine3} <i>{t.heroAccent2}</i></h1>
        <p className="hero-description hero-enter">{t.heroLead} <strong>Pedro Pacheco</strong>. {t.heroDesc}</p>
        <div className="hero-actions hero-enter"><a className="btn-primary" href="#projetos">{t.exploreProjects} <ArrowUpRight size={18}/></a><a className="btn-secondary" href="#sobre">{t.knowMe} <ArrowRight size={17}/></a><a className="btn-cv" href="/Pedro_Pacheco_CV.pdf" download="Pedro_Pacheco_CV.pdf"><Download size={17}/>{t.downloadCV}</a></div>
        <div className="hero-bottom-note hero-enter"><span>WEB DEVELOPMENT</span><span className="note-sep">✳</span><span>FULL-STACK</span><span className="note-sep">✳</span><span>{t.multimedia}</span></div>
      </div>
      <div className="hero-graphic hero-enter" aria-label={t.graphicLabel}><div className="graphic-corner graphic-corner-top">FIG 01 / DEVELOPER ENVIRONMENT</div><div className="float-chip chip-one"><span className="chip-icon"><Braces size={15}/></span><span>clean architecture<small>modular & scalable</small></span><Check size={15}/></div><div className="hero-editor"><div className="editor-top"><span className="traffic-lights"><i/><i/><i/></span><span>portfolio.tsx</span><div className="editor-actions"><span>TSX</span><Code2 size={13}/></div></div><div className="editor-code"><div><span className="line-number">01</span> <span className="code-purple">const</span> <span className="code-white">developer</span> = {'{'}</div><div><span className="line-number">02</span> &nbsp;&nbsp;name: <span className="code-green">'Pedro Pacheco'</span>,</div><div><span className="line-number">03</span> &nbsp;&nbsp;focus: [</div><div><span className="line-number">04</span> &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Full-Stack'</span>,</div><div><span className="line-number">05</span> &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Creative Web'</span></div><div><span className="line-number">06</span> &nbsp;&nbsp;],</div><div><span className="line-number">07</span> &nbsp;&nbsp;mindset: <span className="code-green">'always building'</span>,</div><div><span className="line-number">08</span> &nbsp;&nbsp;available: <span className="code-orange">true</span></div><div><span className="line-number">09</span> {'}'}</div><div><span className="line-number">10</span></div><div><span className="line-number">11</span> <span className="code-purple">export default</span> developer<span className="cursor-line">▍</span></div></div><div className="editor-status"><span><span className="dot-live"/> Ready to build</span><span>UTF-8 <span>⌘</span> TypeScript</span></div></div><div className="float-chip chip-two"><span className="status-graph"><i/><i/><i/><i/></span><span>BUILD STATUS<small>All systems operational</small></span><span className="chip-success">●</span></div><div className="graphic-corner graphic-corner-bottom">NEXT.JS / TYPESCRIPT / GSAP</div></div>
      </div>
      <a className="scroll-cue" href="#sobre"><ArrowDown size={15}/><span>{t.scroll}</span><i/></a><div className="hero-index">PORTFOLIO  /  2026</div>
    </section>

    <div className="marquee-border"><div className="marquee-inner"><span>DEVELOPMENT <i>✳</i> UI ENGINEERING <i>✳</i> WEB APPLICATIONS <i>✳</i> CREATIVE CODING <i>✳</i> SYSTEM DESIGN <i>✳</i> DEVELOPMENT <i>✳</i> UI ENGINEERING <i>✳</i> WEB APPLICATIONS <i>✳</i></span></div></div>

    <section id="sobre" className="about-section page-container section-padding"><div className="section-header reveal"><div className="eyebrow"><span className="eyebrow-line"/> {t.aboutEye}</div><span className="section-meta">{t.aboutMeta}</span></div><div className="about-grid"><div className="about-heading reveal"><h2>{t.aboutTitle1}<br/><span>{t.aboutTitle2}</span></h2><div className="about-symbol"><div className="symbol-cross">✳</div><span>ALWAYS<br/>BUILDING.</span></div></div><div className="about-details reveal"><p>{t.aboutP1a} <strong>{language === "en" ? "Multimedia at ISLA Gaia" : "Multimédia no ISLA Gaia"}</strong>{t.aboutP1b} <strong>Python, C# {language === "en" ? "and" : "e"} C++</strong>{t.aboutP1c}</p><p>{t.aboutP2a} <strong>{t.aboutP2b}</strong>.</p><div className="about-pills"><span><Workflow size={15}/> {t.structured}</span><span><Sparkles size={15}/> {t.creative}</span><span><ShieldCheck size={15}/> {t.practices}</span></div><a href="#contacto" className="inline-link">{t.together} <ArrowUpRight size={16}/></a></div></div></section>

    <section id="projetos" className="projects-section section-padding"><div className="page-container"><div className="section-header reveal"><div className="eyebrow"><span className="eyebrow-line"/> 02 / PORTFOLIO</div><span className="section-meta">SELECTED WORKS · 2026</span></div><div className="projects-intro reveal"><h2>{t.projectsTitle1}<br/><span>{t.projectsTitle2}</span></h2><p>{t.projectsDesc}</p></div><div className="project-filters reveal" role="group" aria-label={t.filterLabel}>{filters.map(item => <button key={item} className={`filter-button ${filter === item ? 'active' : ''}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{t.filters[filters.indexOf(item)]} {item === 'Todos' && <span>{String(projects.length).padStart(2,'0')}</span>}</button>)}</div>
      <div className="projects-grid">{filtered.map((project) => { const localized = localizeProject(project, language); return <Link href={`/projetos/${project.slug}`} className={`project-card ${project.featured ? 'project-card-featured' : ''}`} key={project.slug}><div className="project-cover"><ProjectVisual kind={project.visual}/><span className="project-cover-arrow"><ArrowUpRight size={21}/></span>{project.featured && <span className="featured-label"><span className="status-dot"/> {t.featured}</span>}</div><div className="project-info"><div><div className="project-numeral">{project.number} / {project.eyebrow}</div><h3>{project.title} <ArrowUpRight size={21}/></h3><p>{localized.description}</p></div><div className="project-card-bottom"><div className="tag-list">{project.stack.slice(0, project.featured ? 5 : 3).map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-category">{categoryLabels[language][project.category]} / {project.year}</span></div></div></Link>; })}</div>
      <div className="projects-footnote reveal"><span>↗</span> {t.projectHint}</div></div></section>

    <section id="stack" className="stack-section page-container section-padding"><div className="section-header reveal"><div className="eyebrow"><span className="eyebrow-line"/> 03 / TECH STACK</div><span className="section-meta">{t.stackMeta}</span></div><div className="stack-heading reveal"><h2>{t.stackTitle1}<br/><span>{t.stackTitle2}</span></h2><p>{t.stackDesc}</p></div><div className="stack-grid">{stack.map((group, i) => <div key={group.title} className="stack-card reveal"><div className="stack-top"><group.icon size={24}/><span>0{i + 1}</span></div><h3>{t.stackGroups[i]}</h3><div className="stack-tags">{group.items.map(item => <span key={item}>{item === "Autenticação" ? t.auth : item === "Modelação" ? t.dataModel : item}</span>)}</div><ChevronRight className="stack-arrow" size={21}/></div>)}</div></section>

    <Terminal/>

    <section className="experience-section page-container section-padding"><div className="section-header reveal"><div className="eyebrow"><span className="eyebrow-line"/> {t.journeyEye}</div><span className="section-meta">{t.journeyMeta}</span></div><div className="experience-layout"><h2 className="reveal">{t.journeyTitle[0]}<br/><span>{t.journeyTitle[1]}</span><br/>{t.journeyTitle[2]}</h2><div className="timeline reveal"><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-year">{t.timeline1Date}</div><h3>{t.timeline1Title}</h3><p>{t.timeline1Desc}</p></div><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-year">{t.timeline2Date}</div><h3>{t.timeline2Title}</h3><p>{t.timeline2Desc}</p></div><div className="timeline-item"><div className="timeline-dot"/><div className="timeline-year">{t.timeline3Date}</div><h3>{t.timeline3Title}</h3><p>{t.timeline3Desc}</p></div></div></div></section>

    <section id="contacto" className="contact-section"><div className="page-container contact-inner"><div className="contact-orbit contact-orbit-one"/><div className="contact-orbit contact-orbit-two"/><div className="eyebrow reveal"><span className="eyebrow-line"/> {t.contactEye}</div><div className="contact-top reveal"><div><div className="contact-label"><span className="pulse-dot"/> {t.contactAvail}</div><h2>{t.contactTitle1}<br/><span>{t.contactTitle2}</span></h2></div><div className="contact-big-arrow" aria-hidden="true"><ArrowUpRight size={47}/></div></div><div className="contact-bottom reveal"><p>{t.contactDesc}</p><div className="contact-actions"><a className="contact-link" href="mailto:a22411046@mail.islagaia.pt"><Mail size={16}/> a22411046@mail.islagaia.pt <ArrowUpRight size={14}/></a><a className="contact-link" href="https://github.com/pedropacheco004" target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub / pedropacheco004 <ArrowUpRight size={14}/></a><a className="contact-link" href="/Pedro_Pacheco_CV.pdf" download="Pedro_Pacheco_CV.pdf"><Download size={16}/>{t.downloadCV} <ArrowUpRight size={14}/></a></div></div></div></section>
    <footer className="site-footer page-container"><span>© {new Date().getFullYear()} PEDRO PACHECO</span><span>{t.footerCreated} <span className="footer-star">✳</span></span><a href="#inicio">{t.backTop}</a></footer>
  </main>;
}
