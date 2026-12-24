import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { BlogPosts } from '@/components/sections/Blog';
import { Contact } from '@/components/sections/Contact';
import { getAllPosts } from '@/lib/blog';

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <>
      <Navbar />
      <main className="min-h-screen" id="main-content">
        <Hero />
        <About />
        <Projects />
        <BlogPosts posts={posts} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
