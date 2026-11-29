import React, { useEffect, useState } from 'react';
import { Terminal, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/profile';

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
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)] animate-signal" />
          <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
            / BLR
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide text-[var(--text-secondary)] md:flex">
          <a href="#work" className="transition hover:text-[var(--text-primary)]">
            Work
          </a>
          <a href="#architecture" className="transition hover:text-[var(--text-primary)]">
            Stack
          </a>
          <a href="#projects" className="transition hover:text-[var(--text-primary)]">
            Open Source
          </a>
          <a href="#about" className="transition hover:text-[var(--text-primary)]">
            About
          </a>
          <a href={PROFILE.resumeUrl} className="transition hover:text-[var(--accent-cyan)]">
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openConsole}
            className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--accent-cyan)]"
            title="Open Systems Console (Ctrl/Cmd + K)"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span className="hidden sm:inline">Shell</span>
            <kbd className="hidden text-[10px] text-[var(--text-muted)] sm:inline">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
          >
            {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
