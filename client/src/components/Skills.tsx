import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../utils/animations';
import { KeyRound } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    name: 'Languages & Runtimes',
    skills: ['Python', 'JavaScript/TypeScript', 'SQL', 'PowerShell', 'Bash'],
  },
  {
    name: 'Frontend',
    skills: ['React 18', 'TypeScript (strict)', 'Tailwind CSS', 'Vite', 'Responsive Design', 'Figma (wireframing)'],
  },
  {
    name: 'Backend & APIs',
    skills: ['Node.js', 'NestJS', 'Express', 'FastAPI (learning)', 'REST API Design', 'WebSockets', 'CQRS'],
  },
  {
    name: 'Databases & ORM',
    skills: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Mongoose'],
  },
  {
    name: 'Payments & Integrations',
    skills: ['M-Pesa Daraja API (STK Push · C2B · B2C)', "Africa's Talking (USSD/SMS)", 'Microsoft 365 & Graph API'],
  },
  {
    name: 'AI / ML (Active Learning)',
    skills: ['scikit-learn', 'XGBoost', 'TensorFlow/Keras', 'LangChain', 'RAG', 'OpenAI & Anthropic APIs', 'Pinecone', 'ChromaDB', 'SHAP', 'MLflow'],
  },
  {
    name: 'DevOps & Cloud',
    skills: ['Docker', 'GitHub Actions (CI/CD)', 'AWS (EC2 · S3 · ECS)', 'DigitalOcean', 'Vercel', 'Render', 'DVC'],
  },
  {
    name: 'Tools',
    skills: ['VS Code', 'Jupyter Lab', 'Git/GitHub', 'Postman', 'ServiceNow ITSM', 'Active Directory', 'Jira'],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-[60px] md:py-[80px] lg:py-[120px]"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          className="font-display mb-4 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> Skills
        </motion.h2>
        <p className="mb-12 text-sm" style={{ color: 'var(--text-muted)' }}>
          Technologies I work with daily and those I'm actively deepening
        </p>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {SKILL_CATEGORIES.map(cat => (
            <motion.div
              key={cat.name}
              variants={fadeInUp}
              className="rounded-lg p-5"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h3
                className="mb-3 text-sm font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}
              >
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span
                    key={skill}
                    className="rounded-md px-2.5 py-1 text-xs transition-all duration-200"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                      fontFamily: 'var(--font-mono)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.color = 'var(--accent-green)';
                      e.currentTarget.style.boxShadow = '0 0 8px rgba(0,245,255,0.2)';
                      e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 rounded-lg border p-6"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'rgba(0, 230, 118, 0.3)',
            boxShadow: '0 0 15px rgba(0, 230, 118, 0.08)',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <KeyRound size={20} style={{ color: 'var(--accent-green)' }} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  M-Pesa Daraja — End-to-End
                </span>
                <span
                  className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'rgba(0, 230, 118, 0.1)',
                    color: 'var(--accent-green)',
                    border: '1px solid rgba(0, 230, 118, 0.2)',
                  }}
                >
                  Kenya's #1 Fintech Signal
                </span>
              </div>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                STK Push · C2B · B2C · Callbacks · BullMQ retry queues
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
