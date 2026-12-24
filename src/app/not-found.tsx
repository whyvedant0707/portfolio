import Link from 'next/link';
import { ArrowLeft, Terminal } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative min-h-[75vh] flex items-center justify-center px-4 pt-24 pb-16 overflow-hidden"
      >
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative z-10 max-w-md text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-mono text-primary-600 dark:text-primary-400 mb-6">
            <Terminal className="h-3.5 w-3.5" />
            <span>ERROR 404 · ROUTE NOT FOUND</span>
          </div>
          <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 tabular-nums">
            404
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            The page you requested does not exist or may have moved. Head back home to explore
            projects, skills, and engineering notes.
          </p>
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
