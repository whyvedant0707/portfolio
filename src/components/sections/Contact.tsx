'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  Download,
  Copy,
  Check,
} from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { profile } from '@/data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

function validateFields(data: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2 || data.name.trim().length > 100) {
    errors.name = 'Please enter your name (2–100 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (data.subject.trim().length < 2 || data.subject.trim().length > 120) {
    errors.subject = 'Please add a short subject (2–120 characters).';
  }
  if (data.message.trim().length < 10 || data.message.trim().length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }
  return errors;
}

export function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      toast.success('Email copied to clipboard', { description: profile.email });
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      toast.error('Could not copy automatically', { description: profile.email });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setFeedbackMessage('');

    const clientErrors = validateFields(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus('error');
      setFeedbackMessage('Please fix the highlighted fields and try again.');
      return;
    }

    setFieldErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success) {
        if (payload?.error?.details && typeof payload.error.details === 'object') {
          const nextErrors: FieldErrors = {};
          for (const [k, v] of Object.entries(payload.error.details)) {
            if (Array.isArray(v) && v.length > 0) {
              nextErrors[k as keyof FieldErrors] = String(v[0]);
            }
          }
          setFieldErrors(nextErrors);
        }
        throw new Error(payload?.error?.message || 'Unable to send message right now.');
      }

      setStatus('success');
      const okMsg =
        payload.message || "Thanks for reaching out! I'll get back to you within 24 hours.";
      setFeedbackMessage(okMsg);
      toast.success('Message submitted', { description: okMsg });
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (error) {
      setStatus('error');
      setFeedbackMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please email me directly instead.'
      );
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: `github.com/${profile.githubHandle}`,
      href: profile.githubUrl,
      external: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: profile.linkedinDisplay,
      href: profile.linkedinUrl,
      external: true,
    },
    {
      icon: XLogoIcon,
      label: 'X',
      value: profile.xHandle,
      href: profile.xUrl,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <p className="section-eyebrow">04 / Contact</p>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s build something meaningful
          </h2>
          <p className="section-subtitle mx-auto">
            Open to software engineering internships, full-time graduate roles, and interesting
            collaborations. Reach out via the form or connect directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Contact Details Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <SpotlightCard className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5">
                  Direct Channels
                </h3>
                <div className="space-y-2.5">
                  {contactItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3.5 rounded-xl border border-slate-200/70 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02] p-3.5 hover:border-primary-500/40 transition-colors group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <item.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ))}

                  <div className="flex items-center gap-3.5 rounded-xl border border-slate-200/70 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02] p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Location
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/[0.08]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Availability
                </h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {profile.availabilityItems.map((item) => (
                    <li key={item.label} className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          item.status === 'open' ? 'bg-emerald-500' : 'bg-amber-400'
                        }`}
                      />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>

            {/* Resume Card */}
            <SpotlightCard className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-500/25 bg-primary-500/10 text-primary-600 dark:text-primary-400">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    Resume / CV
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    PDF Download
                  </p>
                </div>
              </div>
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="btn-primary px-4 py-2 text-xs shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </SpotlightCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8 h-full">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Send a Message
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Typically replies within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-primary-500/40 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy email
                    </>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    label="Name"
                    placeholder="Alex Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    error={fieldErrors.name}
                    disabled={status === 'submitting'}
                    autoComplete="name"
                    required
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={fieldErrors.email}
                    disabled={status === 'submitting'}
                    autoComplete="email"
                    required
                  />
                </div>

                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  label="Subject"
                  placeholder="Software Engineer Internship / Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  error={fieldErrors.subject}
                  disabled={status === 'submitting'}
                  required
                />

                <Textarea
                  id="message"
                  name="message"
                  label="Message"
                  placeholder="Share details about the role, team, project, or timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  error={fieldErrors.message}
                  disabled={status === 'submitting'}
                  rows={5}
                  required
                />

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    loading={status === 'submitting'}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Your details are used solely to reply to your message.
                  </p>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
