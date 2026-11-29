import React, { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  Search,
  ExternalLink,
  X,
  CheckCircle2,
  ArrowUpRight,
  Building2,
} from 'lucide-react';
import { WORK_CASE_STUDIES, type WorkCaseStudy } from '../data/projects';

const CATEGORIES = [
  'All',
  'Scale-Out & PCIe',
  'Firmware & Bring-Up',
  'Virtualization & Security',
  'Embedded & AI Tooling',
] as const;

export default function WorkHighlights() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<WorkCaseStudy | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredStudies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORK_CASE_STUDIES.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <div className="mt-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-emerald)]">
            <Layers className="h-3.5 w-3.5" />
            <span>Production Engineering Deliverables</span>
          </div>
          <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Work Experience Case Studies (Qualcomm & NXP)
          </h3>
          <p className="mt-1 max-w-2xl text-xs text-[var(--text-secondary)]">
            Architectural highlights from production roles—distinct from personal GitHub
            repositories below. Click any card for technical details.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search RoCE, SMMU, QEMU, i.MX..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-glow)] focus:outline-none"
          />
        </div>
      </div>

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
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  <Building2 className="h-3 w-3" />
                  {study.company}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cyan)]" />
              </div>

              <h4 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                {study.title}
              </h4>

              <div className="mt-2 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                {study.impact}
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {study.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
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
          No work case studies matched "{query}". Try clearing your filter.
        </div>
      )}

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
                  {selected.company} • {selected.category}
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
