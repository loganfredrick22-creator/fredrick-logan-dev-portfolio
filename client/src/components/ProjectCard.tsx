import { motion } from 'framer-motion';
import { ExternalLink, GitFork } from 'lucide-react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors: Record<string, string> = {
    'live': 'var(--accent-green)',
    'in-development': 'var(--accent-green)',
    'roadmap': 'var(--text-muted)',
  };

  return (
    <motion.div
      layout
      className="group relative flex flex-col rounded-lg p-6 transition-all duration-300"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        border: project.status === 'roadmap' ? '1px dashed var(--border-subtle)' : '1px solid var(--border-subtle)',
        borderTop: `2px solid ${project.status === 'roadmap' ? 'var(--text-muted)' : 'var(--accent-green)'}`,
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      onMouseEnter={e => {
        if (project.status !== 'roadmap') {
          e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 230, 118, 0.1)';
          e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.2)';
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = project.status === 'roadmap' ? 'var(--border-subtle)' : 'var(--border-subtle)';
      }}
    >
      {project.imageUrl && (
        <div className="-mx-6 -mt-6 mb-4 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3
          className="text-base font-bold"
          style={{
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-display)',
            fontSize: '0.875rem',
          }}
        >
          {project.title}
        </h3>
        {project.status !== 'live' && (
          <span
            className="shrink-0 rounded px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider"
            style={{
              backgroundColor: `${statusColors[project.status]}15`,
              color: statusColors[project.status],
              border: `1px solid ${statusColors[project.status]}30`,
            }}
          >
            {project.status === 'in-development' ? 'In Dev' : 'Roadmap'}
          </span>
        )}
      </div>

      <p className="mb-4 flex-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {project.description}
      </p>

      {project.status !== 'roadmap' && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map(tech => (
            <span
              key={tech}
              className="rounded px-1.5 py-0.5 text-[10px]"
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 5 && (
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              +{project.stack.length - 5}
            </span>
          )}
        </div>
      )}

      {project.status === 'roadmap' && (
        <p className="mb-4 text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          In Roadmap — 2026/2027
        </p>
      )}

      <div className="mt-auto flex gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium transition-colors"
            style={{ color: 'var(--accent-green)' }}
          >
            <ExternalLink size={14} /> {project.status === 'roadmap' ? 'Preview' : 'Live Demo'}
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            <GitFork size={14} /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}
