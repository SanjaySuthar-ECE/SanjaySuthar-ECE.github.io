import React, { useEffect, useState } from 'react';
import { Terminal, Sun, Moon, FileText, Cpu } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenConsole?: () => void;
}

export default function Navbar() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      document.documentElement.classList.add('light');
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
  };

  const openConsole = () => {
    window.dispatchEvent(new CustomEvent('open-systems-console'));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-3 text-left">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-glow)] bg-[var(--bg-elevated)] text-[var(--accent-cyan)] shadow-sm transition group-hover:scale-105">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
              {PROFILE.name}
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)] animate-pulse" />
              SILICON // FIRMWARE // SCALE-OUT
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium text-[var(--text-secondary)] md:flex">
          <a href="#about" className="transition hover:text-[var(--accent-cyan)]">
            About
          </a>
          <a href="#architecture" className="transition hover:text-[var(--accent-cyan)]">
            Architecture
          </a>
          <a href="#experience" className="transition hover:text-[var(--accent-cyan)]">
            Experience
          </a>
          <a href="#projects" className="transition hover:text-[var(--accent-cyan)]">
            GitHub Projects
          </a>
          <a href="#skills" className="transition hover:text-[var(--accent-cyan)]">
            Skills
          </a>
          <a href="#contact" className="transition hover:text-[var(--accent-cyan)]">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openConsole}
            className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--accent-cyan)]"
            title="Open Interactive Systems Console (Ctrl/Cmd + K)"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span className="hidden sm:inline">Console</span>
            <kbd className="hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline">
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.resumeUrl}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] transition hover:bg-[var(--accent-cyan)]/20 sm:flex"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
