import type { Language } from '@/components/language-provider';
import type { Project } from '@/lib/projects';

type ProjectCopy = {
  description: string;
  intro: string;
  role: string;
  problem: string;
  approach: string;
  modules: string[];
  note?: string;
};

const english: Record<string, ProjectCopy> = {
  'sige-deall': {
    description: 'Integrated real estate project management platform, bringing operational modules, permissions and business workflows together in one system.',
    intro: 'The largest project I have developed: a private web platform for managing real estate developments, teams, tasks and day-to-day operations in one place.',
    role: 'Architecture and full-stack development',
    problem: 'Bringing together information about developments, tasks, documents, suppliers and financial operations in a single system with role-specific access.',
    approach: 'Built a modular Laravel application using Eloquent, Livewire interfaces, authentication, role-based permissions, operational views, reports and dashboards tailored to different user roles.',
    modules: ['Real estate developments and monitoring', 'Tasks, schedules and construction progress', 'Suppliers, budgets, contract awards and purchasing', 'Documents and legal processes', 'Commercial management and property units', 'Finance, progress certifications and payments', 'Risks, meetings and decisions', 'Reports, notifications and executive dashboard', 'Authentication and role-based access control'],
    note: 'Private project. No internal screenshots, data, source code or private interfaces are disclosed.',
  },
  codeviso: {
    description: 'Website and management platform with an admin dashboard, content publishing, messaging and a dedicated client portal.',
    intro: 'A personal and professional project where I built both a digital presence and a management application for clients, content and project tracking.',
    role: 'Concept, interface design and full-stack development',
    problem: 'Building one solution to showcase services, receive enquiries and let clients follow project progress and access shared resources.',
    approach: 'Developed a custom API backed by a relational database, alongside separate interfaces for visitors, administrators and clients, including authentication and session management.',
    modules: ['Responsive public website', 'Authentication and user sessions', 'Administration dashboard', 'Portfolio and news publishing', 'Incoming messages management', 'Client and project stage management', 'Private client portal', 'File and link sharing', 'Project approval workflow'],
    note: 'Real CodeViso screenshots. Identifying information belonging to third parties has been obscured for public presentation.',
  },
  'fredemundus-residence': {
    description: 'Real estate landing page with polished branding and an emphasis on presenting the development visually.',
    intro: 'A website introducing Fredemundus Residence, designed to communicate the development’s concept and brand identity.',
    role: 'Web development and visual implementation',
    problem: 'Presenting a residential development in a clear, compelling way consistent with the brand’s positioning.',
    approach: 'Created a streamlined landing page with attention to typography, information hierarchy, mobile devices and visual identity.',
    modules: ['Property presentation landing page', 'Prominent brand identity', 'Responsive layout', 'Content structure and hierarchy'],
  },
  anchorpartners: {
    description: 'Corporate website for insurance and credit services, featuring a responsive layout, contact details and a partner carousel.',
    intro: 'A redesign of a professional web presence with understated visuals and service-focused navigation.',
    role: 'Web design and front-end development',
    problem: 'Presenting services and business partners in an organised, accessible way consistent with the company’s identity.',
    approach: 'Designed responsive sections and reusable interface elements, using a navy-blue palette, service sections, contact information and embedded maps.',
    modules: ['Responsive layout', 'Partner carousel', 'Contacts and maps', 'Navigation and service sections'],
  },
  'bala-certeira': {
    description: 'Cinematic website for a short film, showcasing the project and its production documentation.',
    intro: 'A web experience that reflects the identity of the short film and organises pre-production and production materials.',
    role: 'Collaborative web and multimedia development',
    problem: 'Bringing the short film, its presentation and supporting documentation into one coherent digital experience.',
    approach: 'Developed a cinema-inspired editorial identity and navigation connecting the different project materials.',
    modules: ['Project landing page', 'Synopsis and visual concept', 'Video section', 'Production report', 'Storyboard', 'Technical screenplay', 'Technical credits'],
  },
  'music-player': {
    description: 'Android application built in Kotlin, with a local library, playlists, playback queue and media controls.',
    intro: 'An academic Android project focused on structured application architecture and background audio playback.',
    role: 'Android / Kotlin development',
    problem: 'Managing audio and persistent data across screens, component lifecycles and background playback.',
    approach: 'Separated responsibilities using ViewModels, a Repository, Room and a playback service, with a Fragment-based interface.',
    modules: ['Music library and playlists', 'Importing local tracks', 'Room database persistence', 'Playback queue', 'Background audio playback', 'Notifications with media controls'],
  },
  shift: {
    description: 'Web documentary combining audiovisual content, embedded video, production documentation and online publishing.',
    intro: 'A digital experience that combines audiovisual storytelling with web development and publication.',
    role: 'Web development and multimedia production',
    problem: 'Publishing audiovisual content and production materials in a structured web experience.',
    approach: 'Created the website, embedded videos, built document pages and configured the domain and DNS records.',
    modules: ['Video content', 'Documentation pages', 'Social sharing metadata', 'Domain and DNS setup', 'Responsive layout'],
  },
  'em-campo': {
    description: 'Multimedia coverage of ISLA Gaia sports events, with a web platform of photo galleries organised by event and match.',
    intro: 'An academic project from the Multimedia degree at ISLA Gaia covering the institution\'s sports competitions through photography and video.',
    role: 'Multimedia production and web development',
    problem: 'Promoting university sport by capturing the key moments of football and volleyball competitions.',
    approach: 'Produced photo and video content, backed by a web platform with a gallery organised by event and match and an admin dashboard for the team to manage and publish content.',
    modules: ['Football and volleyball photo coverage', 'Video production', 'Gallery organised by event and match', 'Admin dashboard', 'Content management and publishing', 'Graphic design'],
  },
};

const galleryEnglish: Record<string, { title: string; group: string }> = {
  'codeviso-01-home.webp': { title: 'CodeViso homepage', group: 'Public website' },
  'codeviso-02-sobre.webp': { title: 'About section', group: 'Public website' },
  'codeviso-03-contacto.webp': { title: 'Contact page', group: 'Public website' },
  'codeviso-04-portfolio.webp': { title: 'Public portfolio', group: 'Public website' },
  'codeviso-05-novidades.webp': { title: 'News management', group: 'Administration' },
  'codeviso-06-projetos.webp': { title: 'Portfolio management', group: 'Administration' },
  'codeviso-07-mensagens.webp': { title: 'Incoming messages', group: 'Administration' },
  'codeviso-08-clientes.webp': { title: 'Clients and project stages', group: 'Administration' },
  'codeviso-09-portal.webp': { title: 'Client portal', group: 'Client portal' },
  'codeviso-10-documentos.webp': { title: 'Shared documents', group: 'Client portal' },
};

export function localizeProject(project: Project, language: Language) {
  if (language === 'pt') return project;
  const copy = english[project.slug];
  if (!copy) return project;
  return {
    ...project,
    ...copy,
    externalLabel: project.externalLabel ? 'Visit website' : undefined,
    gallery: project.gallery?.map((item) => ({ ...item, ...galleryEnglish[item.src.split('/').pop() ?? ''] })),
  };
}
