import React, { useState } from 'react';
import { Cpu, Award, GraduationCap } from 'lucide-react';
import { PROFILE, SKILL_DOMAINS } from '../data/profile';

export default function SkillsMatrix() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleDomains =
    selectedDomain === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === selectedDomain);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cyan)]">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical Matrix & Credentials</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Core Expertise & Certifications
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDomain('all')}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              selectedDomain === 'all'
                ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
            }`}
          >
            All Domains
          </button>
          {SKILL_DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDomain(d.id)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                selectedDomain === d.id
                  ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
              }`}
            >
              {d.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Domain Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleDomains.map((domain) => (
          <div
            key={domain.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5"
          >
            <h3 className="text-base font-bold text-[var(--text-primary)]">{domain.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {domain.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {domain.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education + Certifications */}
      <div className="mt-8 grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-emerald)]">
            <GraduationCap className="h-4 w-4" />
            <span>Education</span>
          </div>
          <div className="text-base font-bold text-[var(--text-primary)]">
            {PROFILE.education.degree}
          </div>
          <div className="mt-1 text-sm text-[var(--text-secondary)]">
            {PROFILE.education.institution}
          </div>
          <div className="mt-3 inline-block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-cyan)]">
            GPA: {PROFILE.education.gpa}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 lg:col-span-7">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-amber)]">
            <Award className="h-4 w-4" />
            <span>Certifications & Technical Development</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-amber)]" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
