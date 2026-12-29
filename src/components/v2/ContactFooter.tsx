'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle2,
  ArrowUp,
  FileText,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { MagneticButton } from '@/components/v2/MagneticButton';
import { ScrambleText } from '@/components/v2/ScrambleText';
import { TelemetryPill } from '@/components/v2/TelemetryPill';
import { WebGLErrorBoundary } from '@/components/v2/WebGLErrorBoundary';
import { portfolio } from '@/data/portfolio';

const LocationGlobe = dynamic(() => import('@/components/v2/LocationGlobe'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="liquid-glass h-[306px] w-[292px] rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14),transparent_65%)]"
    />
  ),
});

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

function validate(data: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2) errors.name = 'Enter your name (2+ characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (data.subject.trim().length < 2) errors.subject = 'Add a short subject.';
  if (data.message.trim().length < 10) errors.message = 'Message must be 10+ characters.';
  return errors;
}

export function ContactFooter() {
  const { resolvedMode } = useTheme();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      toast.success('Email copied to clipboard', { description: portfolio.profile.email });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy automatically', { description: portfolio.profile.email });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in errors) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setFeedback('');

    const nextErrors = validate(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        throw new Error(payload?.error?.message || 'Unable to send message right now.');
      }
      setStatus('success');
      const msg = payload.message || "Message received — I'll reply soon.";
      setFeedback(msg);
      toast.success('Message submitted', { description: msg });
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error ? err.message : 'Something went wrong. Please email directly.'
      );
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative bg-transparent border-t border-slate-900/10 dark:border-white/10 pt-24 sm:pt-32 pb-10 overflow-hidden"
      role="contentinfo"
    >
      {/* Subtle bottom horizon spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[420px] w-[900px] rounded-full bg-sky-500/10 blur-[140px]"
      />

      <div className="container-custom relative z-10">
        {/* Top Availability Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <TelemetryPill />

          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-white/65 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <span>{portfolio.profile.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Oversized Editorial Headline + Draggable 3D Globe + Magnetic CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-20 border-b border-slate-900/10 dark:border-white/10">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40">
              <ScrambleText text="04 // Connect & Telemetry" />
            </p>
            <h2 className="text-[3.5rem] sm:text-[6rem] lg:text-[7rem] xl:text-[8.5rem] font-semibold tracking-[-0.045em] leading-[0.94] text-slate-950 dark:text-white">
              Let&apos;s <span className="font-serif italic font-normal">Talk.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 shrink-0">
            <WebGLErrorBoundary
              fallback={
                <div className="liquid-glass rounded-[1.75rem] p-6 w-full max-w-[292px] text-center font-mono text-xs text-slate-600 dark:text-white/70">
                  <p className="text-emerald-600 dark:text-emerald-300 font-semibold">
                    INDIA · OPEN TO REMOTE
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500 dark:text-white/50">
                    28.99° N, 77.01° E
                  </p>
                </div>
              }
            >
              <LocationGlobe isDark={resolvedMode === 'dark'} />
            </WebGLErrorBoundary>

            <MagneticButton strength={0.32} className="shrink-0">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group flex h-36 w-36 sm:h-44 sm:w-44 flex-col items-center justify-center rounded-full bg-slate-950 dark:bg-white text-white dark:text-[#050505] font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-2xl transition-transform duration-300 hover:scale-105"
              >
                <span>Get in</span>
                <span>Touch</span>
                <Send className="mt-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-white/55">
            <span>
              © {currentYear} {portfolio.profile.name} · {portfolio.profile.university}
            </span>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              Interactive Resume
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={portfolio.profile.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-white/70 hover:border-slate-900/30 dark:hover:border-white/40 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolio.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-white/70 hover:border-slate-900/30 dark:hover:border-white/40 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={portfolio.profile.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-white/70 hover:border-slate-900/30 dark:hover:border-white/40 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <XLogoIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolio.profile.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-white/70 hover:border-slate-900/30 dark:hover:border-white/40 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-white/70 hover:border-slate-900/30 dark:hover:border-white/40 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Contact Modal (shadcn/ui Dialog) */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">
              Start a <span className="font-serif italic font-normal">conversation.</span>
            </DialogTitle>
            <DialogDescription>
              Direct message or copy my email below—I typically respond within 24 hours.
            </DialogDescription>
          </DialogHeader>

          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 font-mono text-xs text-slate-700 dark:text-white/80 hover:border-sky-400/50 transition-colors"
          >
            <span>{portfolio.profile.email}</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </span>
          </button>

          {status === 'success' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="modal-website">Website</label>
              <input
                id="modal-website"
                name="website"
                type="text"
                tabIndex={-1}
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                id="modal-name"
                name="name"
                label="Name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                disabled={status === 'submitting'}
                required
              />
              <Input
                id="modal-email"
                name="email"
                type="email"
                label="Email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                disabled={status === 'submitting'}
                required
              />
            </div>

            <Input
              id="modal-subject"
              name="subject"
              label="Subject"
              placeholder="Internship / Role / Collaboration"
              value={formData.subject}
              onChange={handleChange}
              error={errors.subject}
              disabled={status === 'submitting'}
              required
            />

            <Textarea
              id="modal-message"
              name="message"
              label="Message"
              placeholder="Share details about the opportunity or project..."
              value={formData.message}
              onChange={handleChange}
              error={errors.message}
              disabled={status === 'submitting'}
              rows={4}
              required
            />

            <Button type="submit" loading={status === 'submitting'} className="w-full">
              {status === 'submitting' ? (
                'Sending...'
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
