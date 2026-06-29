import { Mail, ExternalLink, GitFork } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="py-8"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          &copy; 2026 Fredrick Logan — Built with React &middot; Node.js &middot; MongoDB &middot; Deployed on Vercel
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/loganfredrick22-creator"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <GitFork size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/fredrick-logan-312034348/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <ExternalLink size={18} />
          </a>
          <a
            href="mailto:loganfredrick22@gmail.com"
            aria-label="Email"
            className="transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
