import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { WORK_CASE_STUDIES, type WorkCaseStudy } from '../data/projects';

export default function SelectedWork() {
  const [selected, setSelected] = useState<WorkCaseStudy | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
        <div>
          <div className="mb-2 font-mono text-xs tracking-widest text-[var(--accent-cyan)]">
            01 / SELECTED ENGINEERING
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Production Systems &amp;{' '}
            <span className="font-serif-editorial italic font-normal text-[var(--accent-cyan)]">
              Architecture
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Selected engineering monographs from Qualcomm Cloud AI and NXP i.MX platforms—framed
          around the problem, the architectural trade-off, and the outcome.
        </p>
      </div>

      {/* Editorial Numbered Rows */}
      <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
        {WORK_CASE_STUDIES.map((study) => (
          <button
            key={study.slug}
            type="button"
            onClick={() => setSelected(study)}
            className="group grid w-full items-center gap-6 py-8 text-left transition hover:bg-[var(--bg-secondary)]/50 md:grid-cols-12 md:px-4"
          >
            {/* Index + Company */}
            <div className="flex items-baseline gap-4 md:col-span-2">
              <span className="font-mono text-sm font-semibold text-[var(--accent-cyan)]">
                {study.index}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {study.company}
              </span>
            </div>

            {/* Title + Subtitle + Summary */}
            <div className="md:col-span-6">
              <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] transition group-hover:text-[var(--accent-cyan)] sm:text-2xl">
                {study.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{study.subtitle}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    #{tech.toLowerCase().replace(/\s+/g, '-')}
                  </span>
                ))}
              </div>
            </div>

            {/* Thumbnail Preview */}
            <div className="hidden overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] md:col-span-2 md:block">
              <img
                src={study.image}
                alt={`${study.title} schematic`}
                loading="lazy"
                className="h-20 w-full object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
            </div>

            {/* Metric + Action */}
            <div className="flex items-center justify-between gap-3 md:col-span-2 md:flex-col md:items-end md:text-right">
              <span className="font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                {study.impactMetric}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] transition group-hover:text-[var(--accent-cyan)]">
                Read Study
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Monograph Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-glow)] bg-[var(--bg-primary)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cyan)]">
                  {selected.index} // {selected.company} • {selected.category}
                </div>
                <h3 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <img
                src={selected.image}
                alt={`${selected.title} architecture diagram`}
                className="w-full object-cover"
              />
            </div>

            {/* Problem -> Decision -> Outcome */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-amber)]">
                  The Constraint
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {selected.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  Architectural Decision
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {selected.decision}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                  Outcome
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {selected.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Key Subsystems Built
              </div>
              <ul className="space-y-2">
                {selected.architecture.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-2">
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
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cyan)] px-4 py-2 text-xs font-bold text-slate-950 transition hover:opacity-90"
                >
                  {selected.referenceLabel || 'Official Reference'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
