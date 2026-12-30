import { permanentRedirect } from 'next/navigation';
import { allProjects, getProjectById } from '@/data/projects';

export async function generateStaticParams() {
  return allProjects.map((project) => ({ id: project.id }));
}

export default function LegacyProjectRedirect({ params }: { params: { id: string } }) {
  const project = getProjectById(params.id);
  permanentRedirect(project ? `/work/${project.slug}` : '/work');
}
