import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const runtime = 'edge';
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#07090F',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(14,165,233,0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(99,102,241,0.22), transparent 45%)',
          padding: '72px',
          color: '#F8FAFC',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: 22,
            color: '#38BDF8',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              border: '2px solid rgba(56,189,248,0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: '#F8FAFC',
              letterSpacing: '-0.02em',
            }}
          >
            VA
          </div>
          <span>{profile.university}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 78, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 32, color: '#94A3B8', maxWidth: 940, lineHeight: 1.35 }}>
            {profile.title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 21,
            color: '#CBD5E1',
          }}
        >
          {['TypeScript', 'Next.js', 'Playwright', 'Express', 'Tailwind CSS'].map((tech) => (
            <div
              key={tech}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
