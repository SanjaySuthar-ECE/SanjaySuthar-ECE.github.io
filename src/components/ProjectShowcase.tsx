import React, { useEffect, useMemo, useState } from 'react';
import {
  FolderGit2,
  Search,
  ExternalLink,
  X,
  CheckCircle2,
  Star,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react';
import { CASE_STUDIES, type ProjectCaseStudy } from '../data/projects';
import { PROFILE } from '../data/profile';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'linux-kernel-lab',
    description: 'Linux kernel lab experiments — basics, kobjects, and Linux Device Model.',
    html_url: 'https://github.com/SanjaySuthar-ECE/linux-kernel-lab',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2026-09-07T19:26:23Z',
    fork: false,
  },
  {
    id: 2,
    name: 'ProgrammableLibrary',
    description:
      'Developing a programmable, runtime-extensible library written in C.',
    html_url: 'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2020-10-10T14:27:34Z',
    fork: false,
  },
];

const CATEGORIES = [
  'All',
  'Scale-Out & PCIe',
  'Firmware & Bring-Up',
  'Virtualization & Security',
  'Embedded & AI Tooling',
  'Open Source',
] as const;

export default function ProjectShowcase() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [liveSynced, setLiveSynced] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=pushed&per_page=10`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error');
        return res.json();
      })
      .then((data: GitHubRepo[]) => {
        if (!Array.isArray(data)) return;
        const filtered = data.filter(
          (r) =>
            !r.fork &&
            !['sanjays-ece', 'sanjaysuthar-ece', 'sanjaysuthar'].includes(
              r.name.toLowerCase()
            )
        );
        if (filtered.length > 0) {
          setRepos(filtered);
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Keep curated fallback silently
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredStudies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CASE_STUDIES.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cyan)]">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Systems Case Studies & Open Source</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Featured Engineering & Repositories
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Click any card to inspect the full architecture breakdown, protocols, and design
            trade-offs.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by RoCE, QEMU, SMMU, C..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-glow)] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudies.map((study) => (
          <button
            key={study.slug}
            type="button"
            onClick={() => setSelected(study)}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 text-left transition hover:-translate-y-1 hover:border-[var(--border-glow)] hover:shadow-xl"
          >
            <div>
              {study.image && (
                <div className="mb-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                  <img
                    src={study.image}
                    alt={`${study.title} architecture diagram`}
                    loading="lazy"
                    className="h-32 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  {study.badge}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cyan)]" />
              </div>

              <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                {study.title}
              </h3>

              <div className="mt-2 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                {study.impact}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {study.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
              {study.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {filteredStudies.length === 0 && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 text-center text-sm text-[var(--text-muted)]">
          No projects matched "{query}". Try clearing your search filter.
        </div>
      )}

      {/* Live GitHub Repositories Strip */}
      <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-[var(--accent-emerald)]" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              GitHub Repositories — @{PROFILE.githubUsername}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              {liveSynced ? 'Live API Synced' : 'Curated Snapshot'}
            </span>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-mono text-xs text-[var(--accent-cyan)] hover:underline"
          >
            View All on GitHub <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 transition hover:border-[var(--border-glow)]"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-sm font-bold text-[var(--text-primary)]">
                  <span>{repo.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {repo.description || 'Systems & kernel engineering repository.'}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                {repo.language && (
                  <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--accent-cyan)]">
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-[var(--accent-amber)]" />
                  {repo.stargazers_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-glow)] bg-[var(--bg-primary)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md border border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  {selected.category} • {selected.badge}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                  {selected.title}
                </h3>
                <div className="mt-1 font-mono text-xs text-[var(--accent-emerald)]">
                  {selected.impact}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selected.summary}
            </p>

            {selected.image && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src={selected.image}
                  alt={`${selected.title} architecture diagram`}
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Key Architectural Components
              </div>
              <ul className="space-y-2.5">
                {selected.architecture.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.referenceUrl && (
                  <a
                    href={selected.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 px-3.5 py-2 text-xs font-bold text-[var(--accent-cyan)] transition hover:bg-[var(--accent-cyan)]/20"
                  >
                    {selected.referenceLabel || 'Official Reference'} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cyan)] px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:opacity-90"
                  >
                    Open Repository <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
