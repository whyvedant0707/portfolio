import { FloatingNav } from '@/components/v2/FloatingNav';
import { StudioHero } from '@/components/v2/StudioHero';
import { SelectedWork } from '@/components/v2/SelectedWork';
import { CapabilitiesSection } from '@/components/v2/CapabilitiesSection';
import { GithubHeatmap } from '@/components/v2/GithubHeatmap';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { portfolio } from '@/data/portfolio';
import { getGitHubContributions, getLiveRepoStats } from '@/lib/github';

export const revalidate = 3600;

export default async function Home() {
  const repoTargets = portfolio.featuredProjects
    .filter((p): p is typeof p & { repoOwner: string; repoName: string } =>
      Boolean(p.repoOwner && p.repoName)
    )
    .map((p) => ({ owner: p.repoOwner, name: p.repoName }));

  const [contributions, repoStats] = await Promise.all([
    getGitHubContributions(portfolio.profile.githubHandle),
    getLiveRepoStats(repoTargets),
  ]);

  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen bg-transparent">
        <StudioHero />
        <SelectedWork
          projects={portfolio.featuredProjects}
          roadmapProjects={portfolio.roadmapProjects}
          repoStats={repoStats}
        />
        <CapabilitiesSection />
        <GithubHeatmap data={contributions} />
      </main>
      <ContactFooter />
    </>
  );
}
