'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Code, Database, ShieldCheck, BookOpen } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import { ScrambleText } from '@/components/v2/ScrambleText';
import type { BlogPostMeta } from '@/lib/blog';
import { formatDate } from '@/lib/utils';

const categoryStyles = {
  Databases: 'warning',
  'AI & Tooling': 'primary',
  'Full-Stack': 'success',
} as const;

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Databases: Database,
  'AI & Tooling': ShieldCheck,
  'Full-Stack': Code,
};

export function BlogPosts({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section
      id="blog"
      className="section border-t border-slate-900/10 dark:border-white/10 bg-transparent"
      aria-labelledby="blog-heading"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <p className="section-eyebrow">
            <ScrambleText text="03 // Engineering Notes" />
          </p>
          <h2 id="blog-heading" className="section-title">
            Writing to sharpen thinking
          </h2>
          <p className="section-subtitle mx-auto">
            Technical deep dives from shipped projects—covering PostgreSQL query tuning,
            schema-validated AI accessibility tooling, and evidence-backed Next.js systems.
          </p>
        </motion.div>

        {posts.length === 0 ? (
          <SpotlightCard className="p-12 text-center max-w-lg mx-auto">
            <BookOpen className="h-8 w-8 text-primary-500 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400">
              Articles are on the way. Check back soon!
            </p>
          </SpotlightCard>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => {
              const Icon = categoryIcons[post.category] || BookOpen;
              const badgeVariant =
                categoryStyles[post.category as keyof typeof categoryStyles] || 'default';

              return (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.28, delay: index * 0.04 }}
                >
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-600 dark:text-primary-400">
                            <Icon className="h-4 w-4" />
                          </span>
                          <Badge variant={badgeVariant} size="sm">
                            {post.category}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2.5">
                        {post.title}
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {post.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-200/80 dark:border-white/[0.07] bg-slate-100/80 dark:bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(post.date)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-primary-600 dark:text-primary-400 group-hover:gap-2.5 transition-all">
                          Read article
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </SpotlightCard>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
