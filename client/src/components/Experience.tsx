import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';
import { Award, Briefcase, Download } from 'lucide-react';

const EXPERIENCES = [
  {
    title: 'Independent Software & Automation Developer',
    subtitle: 'Freelance — Various Clients',
    location: 'Nairobi, Kenya',
    period: 'October 2024 – Present',
    bullets: [
      'Design and build automation scripts and lightweight internal tools for SME clients, replacing manual administrative processes with repeatable, code-driven workflows',
      'Implement security-hardening configurations and access-control scripting across client systems, reducing exposure to operational risk',
      'Document technical solutions and train client teams on secure, efficient system usage, cutting recurring technical issues by 30%',
    ],
  },
  {
    title: 'Software Engineering & Systems Automation — Service Desk',
    subtitle: 'Old Mutual East Africa',
    location: 'Nairobi, Kenya',
    period: 'February 2025 – September 2025',
    bullets: [
      'Engineered a PowerShell automation framework for bulk user provisioning, policy enforcement, and license allocation across an 800+ user enterprise environment, cutting provisioning time by 88%',
      'Maintained 99.5% system uptime across 5 office locations by managing core infrastructure (network routing, switching, wireless, firewall systems)',
      'Built structured technical documentation and change-management records to support audit readiness — directly applicable to regulated financial environments',
      'Scripted endpoint security controls (access policies, MFA rollout, configuration enforcement) across 800+ devices, strengthening organizational data protection',
      'Engineered a structured digital asset-tracking system achieving 100% inventory accuracy across 800+ assets',
    ],
  },
  {
    title: 'Systems Engineering Support',
    subtitle: 'Technical University of Kenya (TUK)',
    location: 'Nairobi, Kenya',
    period: 'September 2024 – December 2024',
    bullets: [
      'Administered and scripted configuration for core network infrastructure (VLANs, DHCP, DNS, wireless systems) serving 200+ users, reducing connectivity incidents by 30%',
      'Maintained 95%+ service-level compliance through structured, documented technical workflows',
      'Authored configuration and process documentation that reduced average resolution time by 30%, improving operational efficiency',
    ],
  },
];

const EDUCATION = [
  { title: 'BSc Computer Science (Planned Enrollment)', institution: 'Kenya Methodist University (KEMU)', period: 'Enrolling' },
  { title: 'Diploma in Information Technology', institution: 'KCA University', period: 'July 2025' },
  { title: 'Certificate in IT (Distinction)', institution: 'East African Institute of Certified Studies', period: 'May 2020' },
];

const CERTIFICATIONS = [
  'Software Development — PLP Africa (Ongoing)',
  'Full-Stack Web Development — Udemy (Ongoing)',
  'Software Development — freeCodeCamp (Ongoing)',
  'AI Safari — PLP Africa (Completed, June 2026)',
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-[60px] md:py-[80px] lg:py-[120px]"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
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
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> Experience
        </motion.h2>
        <p className="mb-12 text-sm" style={{ color: 'var(--text-muted)' }}>
          Software engineering, automation, and systems development &mdash; download my{' '}
          <a
            href="/Fredrick_Logan_CV.pdf"
            download
            className="font-medium underline underline-offset-2"
            style={{ color: 'var(--accent-green)' }}
          >
            full CV
          </a>{' '}
          for complete details.
        </p>

        <div className="relative">
          <div
            className="absolute left-[19px] top-0 hidden h-full w-[1px] md:block"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="relative pl-0 md:pl-12"
              >
                <div
                  className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full md:flex"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '2px solid var(--accent-green)',
                  }}
                >
                  <Briefcase size={16} style={{ color: 'var(--accent-green)' }} />
                </div>

                <div
                  className="rounded-lg p-6"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {exp.title}
                    </h3>
                    <span
                      className="text-xs"
                      style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p className="mb-3 text-sm" style={{ color: 'var(--accent-green)' }}>
                    {exp.subtitle} — {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span style={{ color: 'var(--accent-green)' }}>—</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h3
            className="mb-6 flex items-center gap-2 text-lg font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            <Award size={20} style={{ color: 'var(--accent-green)' }} /> Education
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {EDUCATION.map(edu => (
              <div
                key={edu.title}
                className="rounded-lg p-4"
                style={{
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{edu.title}</div>
                <div className="text-xs" style={{ color: 'var(--accent-green)' }}>{edu.institution}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{edu.period}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3
            className="mb-4 text-sm font-semibold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
          >
            Certifications
          </h3>
          <div className="flex flex-wrap gap-2">
            {CERTIFICATIONS.map(cert => (
              <span
                key={cert}
                className="rounded-md px-3 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-8 rounded-lg p-5 text-center"
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            border: '1px solid var(--border-subtle)',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            References and academic certificates available upon request.{' '}
            <a
              href="/Fredrick_Logan_CV.pdf"
              download
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-2"
              style={{ color: 'var(--accent-green)' }}
            >
              <Download size={14} /> Download CV
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
