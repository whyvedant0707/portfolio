import type { Metadata } from 'next';
import { FloatingNav } from '@/components/v2/FloatingNav';
import { ResumeSheet } from '@/components/v2/ResumeSheet';
import { ContactFooter } from '@/components/v2/ContactFooter';
import { portfolio } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Resume & Specification Sheet',
  description: `Curriculum vitae and engineering specification sheet for ${portfolio.profile.name}, ${portfolio.profile.university}.`,
};

export default function ResumePage() {
  return (
    <>
      <FloatingNav />
      <main id="main-content">
        <ResumeSheet />
      </main>
      <div className="print:hidden">
        <ContactFooter />
      </div>
    </>
  );
}
