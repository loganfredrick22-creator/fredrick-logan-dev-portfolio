import { motion } from 'framer-motion';

export default function About() {
  return (
    <section
      id="about"
      className="py-[60px] md:py-[80px] lg:py-[120px]"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="mx-auto max-w-[800px] px-6">
        <motion.h2
          className="font-display mb-10 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> About
        </motion.h2>

        <motion.div
          className="space-y-5 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p>
            Full-stack developer based in Nairobi, specialised in the Kenyan tech ecosystem. I build
            enterprise-grade backends with NestJS and React/TypeScript frontends — with end-to-end
            M-Pesa Daraja integration that local fintech teams actually need in production.
          </p>
          <p>
            My background combines 3+ years of IT infrastructure work across Old Mutual East Africa
            and TUK with active full-stack development across MERN and PERN stacks. I'm also working
            through a structured 9-month AI/ML engineering roadmap — building FraudGuard-KE (fraud
            detection for mobile money) and AfyaBot-KE (RAG-powered NGO knowledge bot) as capstone
            projects.
          </p>
          <p>
            I work best at the intersection of engineering rigour and Kenyan market specificity:
            Kiswahili-English UX, county-level data models, and the payment infrastructure that makes
            East African tech go.{' '}
            <a
              href="/Fredrick_Logan_CV.pdf"
              download
              className="font-medium underline underline-offset-2"
              style={{ color: 'var(--accent-green)' }}
            >
              Download my full CV
            </a>{' '}
            for complete details, references, and academic certificates.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-3 sm:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {[
            { label: 'Location', value: 'Nairobi, Kenya · UTC+3' },
            { label: 'Education', value: 'Diploma IT (KCA) · BSc CS (KEMU)' },
            { label: 'Availability', value: 'Immediate · Remote-ready' },
          ].map(stat => (
            <div
              key={stat.label}
              className="rounded-lg p-4 text-center"
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
              <div className="mt-1 text-sm" style={{ color: 'var(--text-primary)' }}>
                {stat.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
