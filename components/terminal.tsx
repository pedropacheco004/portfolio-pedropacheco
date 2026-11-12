'use client';
import { ArrowRight, TerminalSquare } from 'lucide-react';
import { useState } from 'react';
import { projects } from '@/lib/projects';
import { useLanguage } from '@/components/language-provider';
import { categoryLabels, uiText } from '@/lib/ui-text';

type Entry = { command: string };

export function Terminal() {
  const { language } = useLanguage();
  const t = uiText[language].terminal;
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Entry[]>([{ command: 'help' }]);
  const commands: Record<string, string[]> = {
    help: [t.help, 'about · projects · skills · contact · cv · clear'],
    about: ['Pedro Pacheco — Developer', 'Full-stack web · Mobile · Multimedia'],
    projects: projects.map(p => `${p.number} ${p.title} / ${categoryLabels[language][p.category]}`),
    skills: ['PHP · Laravel · JavaScript · Kotlin · MySQL', t.skills, 'React · TypeScript · Git · GitHub'],
    contact: ['Email: a22411046@mail.islagaia.pt', 'GitHub: github.com/pedropacheco004', t.available],
    cv: [language === 'en' ? 'CV: /Pedro_Pacheco_CV.pdf (download from the website)' : 'CV: /Pedro_Pacheco_CV.pdf (descarrega no website)'],
  };
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') setHistory([]);
    else setHistory(prev => [...prev.slice(-5), { command }]);
    setInput('');
  }
  return <section className="terminal-section page-container reveal" aria-label={t.label}><div className="terminal-copy"><div className="eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div><h2>{t.title1}<br/><span>{t.title2}</span></h2><p>{t.desc}</p></div>
    <div className="terminal-frame"><div className="terminal-head"><span className="traffic-lights"><i/><i/><i/></span><span><TerminalSquare size={13}/> pedro@portfolio: ~</span><span className="terminal-shell">zsh</span></div><div className="terminal-body" aria-live="polite">{history.map((line, i) => <div className="terminal-command" key={`${i}-${line.command}`}><div className="term-prompt"><span>visitor@pedro</span>:~$ {line.command}</div>{(commands[line.command] ?? [`${t.unknown} ${line.command}`, t.try]).map((s, n) => <div className="term-output" key={n}>{s}</div>)}</div>)}<form onSubmit={submit} className="terminal-input"><label htmlFor="terminal-cmd"><span>visitor@pedro</span>:~$</label><input id="terminal-cmd" autoComplete="off" spellCheck="false" placeholder={t.placeholder} value={input} onChange={e => setInput(e.target.value)}/><button type="submit" aria-label={t.run}><ArrowRight size={16}/></button></form></div></div>
  </section>;
}
