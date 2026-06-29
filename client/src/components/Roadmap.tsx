import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const LINES = [
  {
    cmd: 'whoami',
    output: 'Full-stack developer · Kenyan market specialist',
    speed: 7,
  },
  {
    cmd: 'cat /bio/market',
    output: 'M-Pesa · Kiswahili-English UX · County-level data models',
    speed: 6,
  },
  {
    cmd: 'cat /bio/sectors',
    output: 'Fintech · Agri-tech · Healthcare · NGO · Government',
    speed: 6,
  },
  {
    cmd: 'cat /bio/status',
    output: '9-month AI/ML roadmap (Month 1) · Target: Mid-level AI/ML Engineer by late 2026',
    speed: 5,
  },
  {
    cmd: 'cat /bio/availability',
    output: 'Immediate · Nairobi & Remote · English + Kiswahili',
    speed: 7,
  },
  {
    cmd: 'skills --list',
    output: '',
    speed: 8,
    isSkills: true,
  },
];

const SKILL_GROUPS = [
  { label: 'Languages', items: ['Python', 'JavaScript/TypeScript', 'SQL', 'PowerShell', 'Bash'] },
  { label: 'Frontend', items: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'Responsive Design'] },
  { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'FastAPI', 'REST APIs', 'WebSockets'] },
  { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Mongoose', 'MySQL'] },
  { label: 'Payments', items: ['M-Pesa Daraja (STK Push · C2B · B2C)', "Africa's Talking (USSD/SMS)"] },
  { label: 'AI/ML', items: ['scikit-learn', 'XGBoost', 'LangChain', 'RAG', 'Pinecone', 'OpenAI API'] },
  { label: 'DevOps', items: ['Docker', 'GitHub Actions', 'AWS (EC2/S3/ECS)', 'Vercel', 'Render'] },
  { label: 'Tools', items: ['Git', 'Postman', 'Jupyter Lab', 'ServiceNow', 'Active Directory'] },
];

export default function Roadmap() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [typedChars, setTypedChars] = useState<Record<number, string>>({});
  const [showSkills, setShowSkills] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) setHasStarted(true);
      },
      { threshold: 0.3 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let lineIdx = 0;
    let charIdx = 0;
    let currentCmd = LINES[0].cmd;
    let isTyping = true;
    let timer: ReturnType<typeof setTimeout>;

    const run = () => {
      if (lineIdx >= LINES.length) return;

      if (isTyping) {
        if (charIdx < currentCmd.length) {
          charIdx++;
          setTypedChars(prev => ({ ...prev, [lineIdx]: currentCmd.slice(0, charIdx) }));
          const speed = LINES[lineIdx].speed || 5;
          timer = setTimeout(run, 80 - speed * 8);
        } else {
          isTyping = false;
          if (LINES[lineIdx].isSkills) {
            timer = setTimeout(() => {
              setShowSkills(true);
              setVisibleLines(prev => [...prev, lineIdx]);
              timer = setTimeout(run, 400);
            }, 300);
          } else {
            timer = setTimeout(run, 300);
          }
        }
      } else {
        setVisibleLines(prev => [...prev, lineIdx]);
        lineIdx++;
        if (lineIdx < LINES.length) {
          currentCmd = LINES[lineIdx].cmd;
          charIdx = 0;
          isTyping = true;
          timer = setTimeout(run, 400);
        }
      }
    };

    timer = setTimeout(run, 500);
    return () => clearTimeout(timer);
  }, [hasStarted]);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="py-[60px] md:py-[80px] lg:py-[120px]"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-[900px] px-6">
        <motion.h2
          className="font-display mb-10 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> Who I Am
        </motion.h2>

        <div
          className="rounded-xl border p-5 sm:p-8"
          style={{
            backgroundColor: '#0A0A0F',
            borderColor: 'var(--border-subtle)',
            boxShadow: '0 0 30px rgba(0, 230, 118, 0.03)',
          }}
        >
          <div className="mb-4 flex items-center gap-2 border-b pb-3" style={{ borderColor: '#1A1A2E' }}>
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: '#28C840' }} />
            <span className="ml-2 text-xs" style={{ color: '#4A4A6A', fontFamily: 'var(--font-mono)' }}>
              fredrick@dev:~ — bash
            </span>
          </div>

          <div className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-mono)', color: '#00E676' }}>
            {LINES.map((line, idx) => (
              <div key={idx}>
                {hasStarted && (typedChars[idx] !== undefined || visibleLines.includes(idx)) && (
                  <div className="flex flex-wrap items-baseline gap-0">
                    <span style={{ color: '#8888AA' }}>fredrick@dev:~$ </span>
                    <span className="inline-flex items-center">
                      {typedChars[idx] || ''}
                      {!visibleLines.includes(idx) && typedChars[idx] !== undefined && typedChars[idx] !== line.cmd && (
                        <span className="inline-block w-2 h-4 ml-0.5 animate-pulse" style={{ backgroundColor: 'var(--accent-green)' }} />
                      )}
                    </span>
                  </div>
                )}
                {visibleLines.includes(idx) && !line.isSkills && (
                  <div className="pl-0 sm:pl-6 whitespace-pre-wrap break-words mt-0.5 mb-3">
                    <span style={{ color: '#00E676' }}>{line.output}</span>
                  </div>
                )}
                {visibleLines.includes(idx) && line.isSkills && (
                  <div className="pl-0 sm:pl-6 mt-1 mb-2">
                    {SKILL_GROUPS.map(group => (
                      <div key={group.label} className="mb-2.5">
                        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4A4A6A' }}>
                          [{group.label}]
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {group.items.map(item => (
                            <span
                              key={item}
                              className="rounded px-2 py-0.5 text-xs"
                              style={{
                                backgroundColor: 'rgba(0, 230, 118, 0.06)',
                                color: '#00E676',
                                border: '1px solid rgba(0, 230, 118, 0.15)',
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {visibleLines.length < LINES.length && (
              <div className="mt-1">
                <span style={{ color: '#8888AA' }}>fredrick@dev:~$ </span>
                <span className="inline-block w-2 h-4 animate-pulse" style={{ backgroundColor: 'var(--accent-green)' }} />
              </div>
            )}

            {visibleLines.length === LINES.length && (
              <div className="mt-6 pt-4 border-t flex flex-wrap items-center gap-4" style={{ borderColor: '#1A1A2E' }}>
                <span style={{ color: '#8888AA' }}>fredrick@dev:~$ </span>
                <a
                  href="/Fredrick_Logan_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200"
                  style={{
                    backgroundColor: 'rgba(0, 230, 118, 0.1)',
                    color: '#00E676',
                    border: '1px solid rgba(0, 230, 118, 0.3)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(0, 230, 118, 0.2)'; e.currentTarget.style.borderColor = '#00E676'; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(0, 230, 118, 0.1)'; e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.3)'; }}
                >
                  <Download size={16} /> Download CV
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
