import React, { useState } from 'react';
import { Briefcase, ChevronRight, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';
import WorkHighlights from './WorkHighlights';

export default function ExperienceTimeline() {
  const [activeWorkstream, setActiveWorkstream] = useState<string>('control-data');

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cyan)]">
          <Briefcase className="h-3.5 w-3.5" />
          <span>8+ Years Engineering Career</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Experience & Technical Leadership
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
          Explore each workstream to review concrete deliverables across pre-silicon bring-up,
          192+ device scale-out, virtualization, and embedded Linux BSPs.
        </p>
      </div>

      <div className="space-y-6">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.company}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 sm:p-6"
          >
            {/* Company Header */}
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 md:flex-row md:items-start">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{exp.company}</h3>
                <div className="mt-1 text-sm font-semibold text-[var(--accent-cyan)]">
                  {exp.role}
                </div>
                <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)]">
                  {exp.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-1 font-mono text-xs text-[var(--text-muted)] md:items-end">
                <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Career Progression Pills */}
            {exp.progression && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {exp.progression.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {step}
                    </span>
                    {i < exp.progression!.length - 1 && (
                      <ChevronRight className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Workstream Accordion/Tabs */}
            <div className="mt-5 space-y-3">
              {exp.workstreams.map((ws) => {
                const isOpen = activeWorkstream === ws.id || exp.workstreams.length === 1;
                return (
                  <div
                    key={ws.id}
                    className={`overflow-hidden rounded-xl border transition ${
                      isOpen
                        ? 'border-[var(--border-glow)] bg-[var(--bg-primary)]/75'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWorkstream((prev) => (prev === ws.id ? '' : ws.id))
                      }
                      className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left"
                    >
                      <div className="flex items-center gap-2">
                        <ChevronRight
                          className={`h-4 w-4 text-[var(--accent-cyan)] transition-transform ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                        />
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {ws.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ws.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-4 py-3.5">
                        <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {ws.bullets.map((b, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        {ws.links && ws.links.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
                            {ws.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-cyan)] transition hover:bg-[var(--accent-cyan)]/20"
                              >
                                {link.label}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <WorkHighlights />
    </section>
  );
}
