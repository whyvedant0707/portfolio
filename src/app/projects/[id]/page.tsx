import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { ProjectDetail } from '@/components/sections/ProjectDetail';
import { allProjects, getProjectById, getAdjacentProjects } from '@/data/projects';

interface PageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectById(params.id);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.description,
      type: 'article',
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.id);

  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen">
        <ProjectDetail project={project} prevProject={prev} nextProject={next} />
      </main>
      <ContactFooter />
    </>
  );
}
