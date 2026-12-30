import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { MissionStatement } from '@/components/v2/MissionStatement';
import { EditorialTimeline } from '@/components/v2/EditorialTimeline';
import { CapabilitiesSection } from '@/components/v2/CapabilitiesSection';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { portfolio } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'About',
  description: `Engineering background, Newton School of Technology education, experience trajectory, and technical capabilities of ${portfolio.profile.name}.`,
};

export default function AboutPage() {
  return (
    <>
      <FloatingNav />
      <main id="main-content" className="min-h-screen pt-32">
        <section className="container-custom pb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-3">
              About
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white">
              Engineering with <span className="font-serif italic font-normal">intent.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-white/60 leading-relaxed">
              {portfolio.profile.name} is a {portfolio.profile.degreeDuration.toLowerCase()} student
              pursuing a {portfolio.profile.degree} at {portfolio.profile.university} in Sonipat,
              India—focused on full-stack web software, database performance, and verifiable AI
              developer tools.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-5 py-2.5 text-xs font-semibold text-white dark:text-[#050505] hover:opacity-90 transition-opacity"
              >
                <span>View Shipped Work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/notes"
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-slate-800 dark:text-white/85 hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
              >
                Read Engineering Notes
              </Link>
            </div>
          </div>
        </section>

        <MissionStatement />
        <EditorialTimeline />
        <CapabilitiesSection />

        <section className="py-20 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
          <div className="container-custom">
            <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-8">
              Engineering Principles
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {portfolio.profile.values.map((val) => (
                <div key={val.title} className="liquid-glass rounded-2xl p-6 space-y-2">
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-white/60 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
