import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { ProjectDetail } from '@/components/sections/ProjectDetail';
import { allProjects, getProjectBySlug, getAdjacentProjects } from '@/data/projects';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return { title: 'Case Study Not Found' };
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

export default function WorkCaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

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
