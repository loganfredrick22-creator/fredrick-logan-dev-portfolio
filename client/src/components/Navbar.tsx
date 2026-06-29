import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Who I Am', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMenuOpen(false);
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="navbar"
      role="navigation"
      style={{
        backgroundColor: scrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 var(--border-subtle)' : 'none',
        transition: 'background-color 0.3s, box-shadow 0.3s',
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6">
        <button
          onClick={() => handleClick('#hero')}
          className="font-display text-xl font-bold tracking-wider text-[var(--accent-green)] cursor-pointer"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          FL
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="relative py-2 text-sm font-medium transition-colors duration-200 cursor-pointer"
              style={{
                color: activeSection === link.href.slice(1) ? 'var(--accent-green)' : 'var(--text-secondary)',
              }}
            >
              {link.label}
              {activeSection === link.href.slice(1) && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 h-[2px] w-full"
                  style={{ backgroundColor: 'var(--accent-green)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
          <a
            href="/Fredrick_Logan_CV.pdf"
            download
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-green)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-green)'; e.currentTarget.style.boxShadow = '0 0 10px rgba(0,230,118,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <Download size={14} /> CV
          </a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative z-[10000] flex h-10 w-10 flex-col items-center justify-center gap-1.5 cursor-pointer"
          >
            <span
              className="block h-[2px] w-6 transition-all duration-300"
              style={{
                backgroundColor: 'var(--text-primary)',
                transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block h-[2px] w-6 transition-all duration-300"
              style={{
                backgroundColor: 'var(--text-primary)',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-[2px] w-6 transition-all duration-300"
              style={{
                backgroundColor: 'var(--text-primary)',
                transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className="text-2xl font-medium transition-colors cursor-pointer"
                style={{
                  color: activeSection === link.href.slice(1) ? 'var(--accent-green)' : 'var(--text-primary)',
                  minHeight: '48px',
                }}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
