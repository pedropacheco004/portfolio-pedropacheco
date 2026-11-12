import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/lib/projects';
import { ProjectCaseStudy } from '@/components/project-case-study';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.description } : { title: 'Projeto não encontrado' };
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex(p => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  return <ProjectCaseStudy project={project} next={next}/>;
}
