import type { Metadata } from 'next';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { WorkIndexClient } from '@/components/v2/WorkIndexClient';
import { portfolio } from '@/data/portfolio';
import { getLiveRepoStats } from '@/lib/github';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Work & Engineering Index',
  description: `All shipped web applications, AI tooling, PostgreSQL benchmarks, and roadmap architecture specs by ${portfolio.profile.name}.`,
};

export default async function WorkPage() {
  const repoTargets = portfolio.featuredProjects
    .filter((p): p is typeof p & { repoOwner: string; repoName: string } =>
      Boolean(p.repoOwner && p.repoName)
    )
    .map((p) => ({ owner: p.repoOwner, name: p.repoName }));

  const repoStats = await getLiveRepoStats(repoTargets);

  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen pt-32 pb-24">
        <div className="container-custom">
          <header className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-3">
              Engineering Index
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white">
              All <span className="font-serif italic font-normal">work.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-white/60 leading-relaxed">
              Filter by stack across 5 verified shipped projects and upcoming architectural
              concepts—each linked to full problem statements, system diagrams, and benchmarks.
            </p>
          </header>

          <WorkIndexClient
            shippedProjects={portfolio.featuredProjects}
            roadmapProjects={portfolio.roadmapProjects}
            repoStats={repoStats}
          />
        </div>
      </main>
      <ContactFooter />
    </>
  );
}
