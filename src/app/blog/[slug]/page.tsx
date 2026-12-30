import { permanentRedirect } from 'next/navigation';
import { getAllPosts } from '@/lib/blog';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default function LegacyBlogRedirect({ params }: { params: { slug: string } }) {
  permanentRedirect(`/notes/${params.slug}`);
}
