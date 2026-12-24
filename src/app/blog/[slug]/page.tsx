import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Linkedin, List } from 'lucide-react';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { Badge } from '@/components/ui/Badge';
import { JsonLd } from '@/components/ui/JsonLd';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { getAllPosts, getPostBySlug, extractHeadings } from '@/lib/blog';
import { profile } from '@/data/profile';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [profile.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const headings = extractHeadings(post.content);
  const articleUrl = `${profile.siteUrl}/blog/${post.slug}`;

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: articleUrl,
    keywords: post.tags.join(', '),
    author: {
      '@type': 'Person',
      name: profile.name,
      url: profile.siteUrl,
    },
  };

  return (
    <>
      <JsonLd data={jsonLdData} />
      <FloatingNav />

      <main id="main-content" className="relative pt-28 pb-20 min-h-screen">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-primary-500/12 blur-[130px]"
        />

        <div className="container-custom relative z-10 max-w-5xl">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Articles
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 min-w-0">
              <header className="mb-10 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="primary">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} read
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] text-balance">
                  {post.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-600 dark:text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </header>

              <MarkdownRenderer content={post.content} />

              {/* Share bar */}
              <div className="mt-14 pt-6 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Found this helpful? Share it with your network.
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <XLogoIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
              {headings.length > 0 && (
                <div className="rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 backdrop-blur-sm p-5">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-3.5">
                    <List className="h-3.5 w-3.5" />
                    On This Page
                  </h2>
                  <ul className="space-y-2 text-sm">
                    {headings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                        <a
                          href={`#${h.id}`}
                          className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors leading-snug block"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {related.length > 0 && (
                <div className="rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 backdrop-blur-sm p-5">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3.5">
                    More Articles
                  </h2>
                  <div className="space-y-3">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/blog/${item.slug}`}
                        className="group block rounded-xl border border-slate-200/60 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02] p-3 hover:border-primary-500/40 transition-colors"
                      >
                        <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 mt-1">
                          {item.readTime} · {item.category}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <ContactFooter />
    </>
  );
}
