import type { Metadata } from 'next';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { BlogPosts } from '@/components/sections/Blog';
import { getAllPosts } from '@/lib/blog';
import { portfolio } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Engineering Notes',
  description: `Technical deep dives from shipped projects by ${portfolio.profile.name}—PostgreSQL optimization, Playwright + Zod AI tooling, and Supabase evidence pipelines.`,
};

export default async function NotesPage() {
  const posts = await getAllPosts();

  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen pt-20">
        <BlogPosts posts={posts} />
      </main>
      <ContactFooter />
    </>
  );
}
