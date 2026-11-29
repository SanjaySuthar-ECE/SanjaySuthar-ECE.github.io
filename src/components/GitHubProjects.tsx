import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Star,
  GitBranch,
  CheckCircle2,
  Code2,
  ArrowRight,
} from 'lucide-react';
import { GITHUB_PROJECTS, type GitHubProject } from '../data/projects';
import { PROFILE } from '../data/profile';

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

export default function GitHubProjects() {
  const [repos, setRepos] = useState<GitHubProject[]>(GITHUB_PROJECTS);
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [liveSynced, setLiveSynced] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=pushed&per_page=15`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error');
        return res.json();
      })
      .then((data: GitHubApiRepo[]) => {
        if (!Array.isArray(data)) return;
        const filtered = data.filter(
          (r) =>
            !r.fork &&
            !['sanjays-ece', 'sanjaysuthar-ece', 'sanjaysuthar'].includes(
              r.name.toLowerCase()
            )
        );
        if (filtered.length > 0) {
          const merged: GitHubProject[] = filtered.map((r) => {
            const curated = GITHUB_PROJECTS.find(
              (p) => p.name.toLowerCase() === r.name.toLowerCase()
            );
            return {
              id: r.id,
              slug: curated?.slug,
              courseUrl: curated?.courseUrl,
              courseLabel: curated?.courseLabel,
              image: curated?.image,
              name: r.name,
              description:
                curated?.description ||
                r.description ||
                'Open-source systems engineering repository.',
              html_url: r.html_url,
              language: r.language ?? curated?.language ?? null,
              stargazers_count: r.stargazers_count,
              pushed_at: r.pushed_at,
              highlights: curated?.highlights ?? [],
              tags: curated?.tags ?? (r.language ? [r.language] : []),
            };
          });
          setRepos(merged);
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Keep curated fallback silently
      });
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const set = new Set(repos.map((r) => r.language).filter(Boolean) as string[]);
    return ['All', ...Array.from(set)];
  }, [repos]);

  const visibleRepos = useMemo(() => {
    if (selectedLang === 'All') return repos;
    return repos.filter((r) => r.language === selectedLang);
  }, [repos, selectedLang]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 font-mono text-xs tracking-widest text-[var(--accent-cyan)]">
            03 / OPEN SOURCE &amp; SELF-HOSTED
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Public{' '}
            <span className="text-[var(--accent-cyan)]">GitHub</span>{' '}
            Repositories
          </h2>
          <p className="mt-2 max-w-xl text-base text-[var(--text-secondary)]">
            Personal code, Linux kernel labs, and open-source tools on{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[var(--accent-cyan)] hover:underline"
            >
              @{PROFILE.githubUsername}
            </a>
            —each mapped into a guided course page you can step through.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
            <GitBranch className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
            {liveSynced ? 'Live GitHub Sync' : 'Curated Snapshot'}
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition hover:bg-[var(--accent-cyan)]/20"
          >
            All Repositories <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Language Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {languages.map((lang) => {
          const active = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => setSelectedLang(lang)}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                active
                  ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {/* GitHub Repo Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleRepos.map((repo) => (
          <article
            key={repo.id}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-6 transition hover:-translate-y-1 hover:border-[var(--border-glow)] hover:shadow-xl"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)]">
                  <Code2 className="h-4 w-4" />
                  <span>{repo.language || 'Repository'}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                    {repo.stargazers_count}
                  </span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`View ${repo.name} on GitHub`}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2 py-0.5 text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--accent-cyan)]"
                  >
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <a
                href={repo.courseUrl || repo.html_url}
                target={repo.courseUrl ? undefined : '_blank'}
                rel={repo.courseUrl ? undefined : 'noopener noreferrer'}
                className="block"
              >
                {repo.image && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#070B12]">
                    <img
                      src={repo.image}
                      alt={`${repo.name} course preview diagram`}
                      loading="lazy"
                      className="h-36 w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </div>
                )}
                <h3 className="font-mono text-lg font-bold text-[var(--text-primary)] transition group-hover:text-[var(--accent-cyan)]">
                  {repo.name}
                </h3>
              </a>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {repo.description}
              </p>

              {repo.highlights.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {repo.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
              {repo.tags.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {repo.courseUrl ? (
                <a
                  href={repo.courseUrl}
                  className="flex w-full items-center justify-between rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-[var(--accent-cyan)] transition hover:border-[var(--border-glow)] hover:bg-cyan-500/20"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Open Course Guide
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    {repo.courseLabel || 'Lessons'}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              ) : (
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
                >
                  <span>Explore Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
