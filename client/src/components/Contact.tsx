import { motion } from 'framer-motion';
import { Mail, Phone, ExternalLink, GitFork, MapPin, Clock, Download, Send } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../utils/animations';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'loganfredrick22@gmail.com', href: 'mailto:loganfredrick22@gmail.com', primary: true },
  { icon: Phone, label: 'Phone', value: '+254 743 590 812', href: 'tel:+254743590812', primary: true },
  { icon: ExternalLink, label: 'LinkedIn', value: 'linkedin.com/in/fredrick-logan-312034348', href: 'https://www.linkedin.com/in/fredrick-logan-312034348/' },
  { icon: GitFork, label: 'GitHub', value: 'github.com/loganfredrick22-creator', href: 'https://github.com/loganfredrick22-creator' },
  { icon: MapPin, label: 'Location', value: 'Nairobi, Kenya' },
  { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-[60px] md:py-[80px] lg:py-[120px]"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          className="font-display mb-16 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> Get In Touch
        </motion.h2>

        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            className="mb-10 text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            Available for full-stack development, M-Pesa integrations, and AI/ML projects.
            Nairobi-based, remote-ready, and respond within 24 hours.
          </motion.p>

          <motion.div
            className="mb-10 grid gap-4 sm:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {CONTACT_INFO.map(item => {
              const Icon = item.icon;
              const isPrimary = 'primary' in item && item.primary;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeInUp}
                  className="flex items-center gap-4 rounded-lg p-5 transition-all duration-300"
                  style={{
                    backgroundColor: isPrimary ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                    border: isPrimary
                      ? '1px solid rgba(0, 230, 118, 0.3)'
                      : '1px solid var(--border-subtle)',
                    gridColumn: isPrimary ? undefined : undefined,
                  }}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: isPrimary
                        ? 'rgba(0, 230, 118, 0.1)'
                        : 'var(--bg-tertiary)',
                    }}
                  >
                    <Icon
                      size={20}
                      style={{
                        color: isPrimary ? 'var(--accent-green)' : 'var(--text-secondary)',
                      }}
                    />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="truncate block text-sm font-medium transition-colors hover:underline"
                        style={{ color: isPrimary ? 'var(--accent-green)' : 'var(--text-primary)' }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {item.value}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <a
              href="mailto:loganfredrick22@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-semibold transition-all duration-300"
              style={{
                backgroundColor: 'var(--accent-green)',
                color: 'var(--bg-primary)',
                boxShadow: '0 0 25px rgba(0, 230, 118, 0.25)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 230, 118, 0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 230, 118, 0.25)'; }}
            >
              <Send size={18} /> Send an Email
            </a>
            <a
              href="/Fredrick_Logan_CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border px-8 py-4 text-sm font-semibold transition-all duration-300"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent-green)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 230, 118, 0.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Download size={18} /> Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
