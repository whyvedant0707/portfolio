import { FloatingNav } from '@/components/v2/FloatingNav';
import { StudioHero } from '@/components/v2/StudioHero';
import { MissionStatement } from '@/components/v2/MissionStatement';
import { CapabilitiesSection } from '@/components/v2/CapabilitiesSection';
import { EditorialTimeline } from '@/components/v2/EditorialTimeline';
import { SelectedWork } from '@/components/v2/SelectedWork';
import { GithubHeatmap } from '@/components/v2/GithubHeatmap';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { BlogPosts } from '@/components/sections/Blog';
import { portfolio } from '@/data/portfolio';
import { getAllPosts } from '@/lib/blog';
import { getGitHubContributions, getLiveRepoStats } from '@/lib/github';

export const revalidate = 3600;

export default async function Home() {
  const repoTargets = portfolio.featuredProjects
    .filter((p): p is typeof p & { repoOwner: string; repoName: string } =>
      Boolean(p.repoOwner && p.repoName)
    )
    .map((p) => ({ owner: p.repoOwner, name: p.repoName }));

  const [posts, contributions, repoStats] = await Promise.all([
    getAllPosts(),
    getGitHubContributions(portfolio.profile.githubHandle),
    getLiveRepoStats(repoTargets),
  ]);

  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen bg-transparent">
        <StudioHero />
        <MissionStatement />
        <CapabilitiesSection />
        <EditorialTimeline />
        <SelectedWork
          projects={portfolio.featuredProjects}
          roadmapProjects={portfolio.roadmapProjects}
          repoStats={repoStats}
        />
        <GithubHeatmap data={contributions} />
        <BlogPosts posts={posts} />
      </main>
      <ContactFooter />
    </>
  );
}
