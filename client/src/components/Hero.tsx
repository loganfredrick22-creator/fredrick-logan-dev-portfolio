import { useState, useEffect } from 'react';
import { ArrowDown, Download, MapPin, Clock, ExternalLink } from 'lucide-react';

const ROLES = [
  'Full-Stack Developer',
  'AI/ML Engineer (In Progress)',
  'M-Pesa Integration Specialist',
  'MERN \u00B7 PERN \u00B7 NestJS',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex(c => c + 1), 80);
    } else if (!deleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(c => c - 1), 40);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex(i => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col-reverse items-center gap-12 px-6 md:flex-row md:gap-0">
        <div className="flex-1 md:pr-8">
          <span
            className="inline-block mb-4 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase"
            style={{
              backgroundColor: 'rgba(0, 230, 118, 0.1)',
              color: 'var(--accent-green)',
              border: '1px solid rgba(0, 230, 118, 0.2)',
            }}
          >
            Available for Hire
          </span>

          <h1
            className="glitch-text relative text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            <span className="relative inline-block">
              Fredrick Logan
              <span
                className="pointer-events-none absolute left-0 top-0 opacity-70"
                style={{
                  color: 'var(--accent-green)',
                  clipPath: 'inset(40% 0 60% 0)',
                  animation: 'glitch-1 2s ease-in-out 1',
                  animationPlayState: 'paused',
                }}
                aria-hidden="true"
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.animationPlayState = 'running';
                  setTimeout(() => { el.style.animationPlayState = 'paused'; }, 2000);
                }}
              >
                Fredrick Logan
              </span>
              <span
                className="pointer-events-none absolute left-0 top-0 opacity-70"
                style={{
                  color: 'var(--accent-purple)',
                  clipPath: 'inset(60% 0 40% 0)',
                  animation: 'glitch-2 2s ease-in-out 1',
                  animationPlayState: 'paused',
                }}
                aria-hidden="true"
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.animationPlayState = 'running';
                  setTimeout(() => { el.style.animationPlayState = 'paused'; }, 2000);
                }}
              >
                Fredrick Logan
              </span>
            </span>
          </h1>

          <div className="mt-4 h-8">
            <span className="text-xl text-[var(--text-secondary)] md:text-2xl" style={{ fontFamily: 'var(--font-mono)' }}>
              {ROLES[roleIndex].slice(0, charIndex)}
              <span
                className="inline-block w-[2px] h-6 ml-0.5 align-middle"
                style={{
                  backgroundColor: 'var(--accent-green)',
                  animation: 'blink 1s step-end infinite',
                }}
              />
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} /> Nairobi, Kenya &middot; UTC+3
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> Remote &middot; On-site &middot; Hybrid
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => handleScroll('projects')}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-6 py-3 font-medium transition-all duration-300"
              style={{
                backgroundColor: 'var(--accent-green)',
                color: 'var(--bg-primary)',
                boxShadow: '0 0 20px rgba(0, 230, 118, 0.2)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 230, 118, 0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 230, 118, 0.2)'; }}
            >
              View Projects <ArrowDown size={16} />
            </button>
            <a
              href="/Fredrick_Logan_CV.pdf"
              download
              className="flex items-center gap-2 rounded-lg border px-6 py-3 font-medium transition-all duration-300"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent-green)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 230, 118, 0.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Download size={16} /> Download CV
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-6 border-t pt-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {[
              { label: '3+ Years', value: 'Experience' },
              { label: '5+ Projects', value: 'Delivered' },
              { label: 'Open to', value: 'Remote & On-site' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-sm font-semibold" style={{ color: 'var(--accent-green)' }}>
                  {stat.label}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0 md:pl-8">
          <div
            className="relative h-[280px] w-[280px] sm:h-[320px] sm:w-[320px]"
            style={{
              borderRadius: '50%',
              border: '2px solid var(--accent-green)',
              boxShadow: '0 0 30px rgba(0, 230, 118, 0.3)',
              animation: 'rotate-border 4s linear infinite',
            }}
          >
            <div
              className="absolute inset-[-4px] rounded-full"
              style={{
                border: '1px solid transparent',
                borderTopColor: 'var(--accent-green)',
                borderRightColor: 'var(--accent-purple)',
                animation: 'rotate-border 4s linear infinite',
              }}
            />
            <img
              src="/assets/profile.jpeg"
              alt="Fredrick Logan"
              className="h-full w-full object-cover"
              style={{ borderRadius: '50%' }}
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
