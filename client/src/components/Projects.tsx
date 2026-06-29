import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { staggerContainer } from '../utils/animations';
import type { Project } from '../types';

const PROJECTS: Project[] = [
  {
    title: 'Expense Tracker',
    description: 'A full-stack expense tracking app for personal and small business finance — transaction categorisation, monthly budgets, recurring expenses, and visual spending reports.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Chart.js'],
    liveUrl: 'https://kes-expense-tracker.vercel.app/',
    githubUrl: '',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
  },
  {
    title: 'Nairobi Celtics FC',
    description: 'A complete club management and fan-facing web platform for a fictional Nairobi football club — featuring match fixtures, squad management, news feed, and club branding.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://nairobi-celtics-fc-wghq.vercel.app/',
    githubUrl: '',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80',
  },
  {
    title: 'Hospital Management System',
    description: 'A multi-role hospital management platform with patient registration, appointment scheduling, staff management, and department-level dashboards.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://hospital-cms-omega.vercel.app/dashboard',
    githubUrl: '',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80',
  },
  {
    title: 'Poultry Management System',
    description: 'A full-stack flock and farm management system for Kenyan poultry farmers — tracking bird inventory, health records, feeding schedules, and production reporting.',
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Node.js', 'Express'],
    githubUrl: 'https://github.com/loganfredrick22-creator/poutry-management-system',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80',
  },
  {
    title: 'Solestack',
    description: 'A sneaker marketplace and collection management platform — users can catalogue, track market values, and showcase sneaker collections with price trend charts.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    liveUrl: '',
    githubUrl: '',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
  },
  {
    title: 'Cheatmeals',
    description: 'A food discovery and meal logging app — find and track cheat meals at local restaurants, log indulgences, discover new dining spots, and share reviews.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: '',
    githubUrl: '',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
          <span style={{ color: 'var(--accent-green)' }}>&gt;</span> Projects
        </motion.h2>
        <p className="mb-12 text-sm" style={{ color: 'var(--text-muted)' }}>
          Live projects — from fintech to food
        </p>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {PROJECTS.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
