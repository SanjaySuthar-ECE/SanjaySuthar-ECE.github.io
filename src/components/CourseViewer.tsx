import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  FolderOpen,
  Lightbulb,
  Clock,
  ArrowRight,
} from 'lucide-react';
import type { CourseLesson, CourseModule, RepoCourse } from '../data/courses';

interface FlatLesson {
  module: CourseModule;
  lesson: CourseLesson;
}

export default function CourseViewer({ course }: { course: RepoCourse }) {
  const flatLessons: FlatLesson[] = useMemo(
    () =>
      course.modules.flatMap((module) =>
        module.lessons.map((lesson) => ({ module, lesson }))
      ),
    [course]
  );

  const [activeId, setActiveId] = useState<string>(flatLessons[0]?.lesson.id ?? '');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const storageKey = `course-progress:${course.slug}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    const hash = window.location.hash.replace('#', '');
    if (hash && flatLessons.some((f) => f.lesson.id === hash)) {
      setActiveId(hash);
    }
  }, [storageKey, flatLessons]);

  const updateCompleted = (nextIds: string[]) => {
    setCompletedIds(nextIds);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextIds));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleCompleted = (lessonId: string) => {
    if (completedIds.includes(lessonId)) {
      updateCompleted(completedIds.filter((id) => id !== lessonId));
    } else {
      updateCompleted([...completedIds, lessonId]);
    }
  };

  const currentIdx = Math.max(
    0,
    flatLessons.findIndex((f) => f.lesson.id === activeId)
  );
  const current = flatLessons[currentIdx] ?? flatLessons[0];
  const prevLesson = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const progressPct =
    flatLessons.length > 0
      ? Math.round((completedIds.length / flatLessons.length) * 100)
      : 0;

  const selectLesson = (lessonId: string) => {
    setActiveId(lessonId);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${lessonId}`);
    }
  };

  const markAndAdvance = () => {
    if (!current) return;
    if (!completedIds.includes(current.lesson.id)) {
      updateCompleted([...completedIds, current.lesson.id]);
    }
    if (nextLesson) {
      selectLesson(nextLesson.lesson.id);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  if (!current) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Syllabus Sidebar */}
      <aside className="lg:col-span-4">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 lg:sticky lg:top-24">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              <BookOpen className="h-4 w-4" /> Course Syllabus
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {completedIds.length}/{flatLessons.length} done
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">
              {progressPct}% completed (saved locally)
            </div>
          </div>

          {/* Modules & Lessons */}
          <nav className="space-y-5" aria-label="Course lessons">
            {course.modules.map((mod) => (
              <div key={mod.id}>
                <div className="mb-2 flex items-center justify-between gap-2 px-1">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
                    {mod.number}
                  </span>
                  <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {mod.repoFolder}
                  </span>
                </div>
                <div className="mb-2.5 px-1 text-sm font-bold text-[var(--text-primary)]">
                  {mod.title}
                </div>

                <div className="space-y-1.5">
                  {mod.lessons.map((lesson) => {
                    const isActive = lesson.id === current.lesson.id;
                    const isDone = completedIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => selectLesson(lesson.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                          isActive
                            ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/10 text-[var(--text-primary)]'
                            : 'border-transparent bg-[var(--bg-primary)]/50 text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                          ) : (
                            <Circle
                              className={`h-4 w-4 ${
                                isActive
                                  ? 'text-[var(--accent-cyan)]'
                                  : 'text-[var(--text-muted)]'
                              }`}
                            />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold leading-snug">
                            <span className="mr-1.5 font-mono text-xs text-[var(--accent-cyan)]">
                              {lesson.number}.
                            </span>
                            {lesson.title}
                          </div>
                          <div className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                            {lesson.duration}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Lesson Reading Canvas */}
      <article className="lg:col-span-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-6 sm:p-8">
          {/* Lesson Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-semibold text-[var(--accent-cyan)]">
                {current.module.number} • Lesson {current.lesson.number}
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" />
                {current.lesson.duration}
              </span>
            </div>

            <a
              href={current.lesson.sourceFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--accent-cyan)]"
            >
              <FolderOpen className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              {current.lesson.sourceFile}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Title & Core Concept */}
          <h2 className="mt-6 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {current.lesson.title}
          </h2>

          <div className="mt-5 rounded-xl border border-cyan-400/30 bg-cyan-500/5 p-5">
            <div className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              What You Will Understand
            </div>
            <p className="text-base leading-relaxed text-[var(--text-primary)]">
              {current.lesson.conceptSummary}
            </p>
          </div>

          {/* Self-Contained Lesson Illustration */}
          {current.lesson.image && (
            <figure className="mt-7 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#070B12]">
              <img
                src={current.lesson.image.src}
                alt={current.lesson.image.alt}
                className="w-full object-contain"
              />
              <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                {current.lesson.image.caption}
              </figcaption>
            </figure>
          )}

          {/* Visual Step Flow Diagram */}
          {current.lesson.diagram && (
            <div className="mt-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 p-5">
              <div className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                Visual Flow // {current.lesson.diagram.title}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {current.lesson.diagram.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent-cyan)]">
                        {step.label}
                      </span>
                      {idx < current.lesson.diagram!.steps.length - 1 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-[var(--text-muted)] sm:inline" />
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Lesson Sections */}
          <div className="mt-7 space-y-6">
            {current.lesson.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {section.heading}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
                  {section.body}
                </p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 space-y-2.5 pl-1">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-base leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Code Walkthrough */}
          {current.lesson.codeSnippet && (
            <div className="mt-7 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                  <FileCode2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                  {current.lesson.codeSnippet.filename}
                </div>
                <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  {current.lesson.codeSnippet.language}
                </span>
              </div>
              {current.lesson.codeSnippet.caption && (
                <div className="border-b border-[var(--border-subtle)] px-4 py-2 text-xs text-[var(--text-muted)]">
                  {current.lesson.codeSnippet.caption}
                </div>
              )}
              <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-[var(--text-primary)]">
                <code>{current.lesson.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Key Takeaways */}
          <div className="mt-7 rounded-xl border border-emerald-400/30 bg-emerald-500/5 p-5">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
              <Lightbulb className="h-4 w-4" />
              Key Takeaways
            </div>
            <ul className="space-y-2">
              {current.lesson.keyTakeaways.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lesson Navigation Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
            <div>
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => selectLesson(prevLesson.lesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous: {prevLesson.lesson.number}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleCompleted(current.lesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                  {completedIds.includes(current.lesson.id)
                    ? 'Completed (Click to Unmark)'
                    : 'Mark Lesson Done'}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {prevLesson && (
                <button
                  type="button"
                  onClick={() => toggleCompleted(current.lesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                  {completedIds.includes(current.lesson.id) ? 'Done' : 'Mark Done'}
                </button>
              )}

              {nextLesson ? (
                <button
                  type="button"
                  onClick={markAndAdvance}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:opacity-90"
                >
                  Complete &amp; Next: {nextLesson.lesson.number}
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleCompleted(current.lesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-emerald)] px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:opacity-90"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {completedIds.includes(current.lesson.id)
                    ? 'Course Completed!'
                    : 'Finish Course'}
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
