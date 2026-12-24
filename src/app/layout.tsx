import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { JsonLd } from '@/components/ui/JsonLd';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { profile } from '@/data/profile';
import { themes } from '@/lib/themes';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — Software & Web Developer | ${profile.university}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.valueProposition,
  keywords: [
    'Vedant Asutkar',
    'Newton School of Technology',
    'software developer',
    'web developer',
    'BTech CS & AI',
    'Next.js',
    'React',
    'TypeScript',
    'Playwright',
    'Axe-core',
    'Tailwind CSS',
    'portfolio',
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  manifest: '/site.webmanifest',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: profile.siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} — Software & Web Developer`,
    description: profile.valueProposition,
  },
  twitter: {
    card: 'summary_large_image',
    creator: profile.xHandle,
    title: `${profile.name} — Software & Web Developer`,
    description: profile.valueProposition,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#07090f' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const themeMapPayload = JSON.stringify(
  Object.fromEntries(themes.map((t) => [t.name, { p: t.primary, a: t.accent }]))
);

const themeInitScript = `
(function(){
  try {
    var mode = localStorage.getItem('theme-mode') || 'dark';
    var isDark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    var saved = localStorage.getItem('theme-name');
    var map = ${themeMapPayload};
    if (saved && map[saved]) {
      var p = map[saved].p, a = map[saved].a;
      Object.keys(p).forEach(function(k){ document.documentElement.style.setProperty('--color-primary-' + k, p[k]); });
      Object.keys(a).forEach(function(k){ document.documentElement.style.setProperty('--color-accent-' + k, a[k]); });
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: 'Software & Web Developer',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: profile.university,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sonipat',
      addressCountry: 'IN',
    },
    sameAs: [profile.githubUrl, profile.linkedinUrl, profile.xUrl],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${profile.name} — Portfolio`,
    url: profile.siteUrl,
    description: profile.valueProposition,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 dark:bg-[#07090F] font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-xl focus:bg-primary-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-950 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={personJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Providers>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
