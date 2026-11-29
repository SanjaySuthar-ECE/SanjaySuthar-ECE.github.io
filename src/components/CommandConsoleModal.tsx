import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X, ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE, SKILL_DOMAINS } from '../data/profile';
import { CASE_STUDIES } from '../data/projects';

interface ConsoleLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const INITIAL_LINES: ConsoleLine[] = [
  {
    type: 'accent',
    text: 'SANJAY_SYS_CONSOLE v2.6 — AI Accelerator & Systems Portfolio Shell',
  },
  {
    type: 'out',
    text: "Type 'help' for commands, or click a quick macro below.",
  },
];

const QUICK_COMMANDS = [
  'whoami',
  'ls projects',
  'inspect roce',
  'inspect smmu',
  'skills pcie',
  'certs',
];

export default function CommandConsoleModal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<ConsoleLine[]>(INITIAL_LINES);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-systems-console', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-systems-console', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLines(INITIAL_LINES);
      setInput('');
      return;
    }

    const next: ConsoleLine[] = [{ type: 'cmd', text: `$ ${cmd}` }];

    if (lower === 'help') {
      next.push(
        { type: 'out', text: 'Available commands:' },
        { type: 'out', text: '  whoami          — Role, tenure & location summary' },
        { type: 'out', text: '  ls projects     — List flagship architecture case studies & repos' },
        { type: 'out', text: '  inspect roce    — Deep dive into RDMA/RoCE KV-cache scale-out' },
        { type: 'out', text: '  inspect smmu    — Deep dive into AI200 PCIe EPC/EPF & SMMUv3' },
        { type: 'out', text: '  skills <topic>  — Filter technical stack (e.g. pcie, rtos, kernel)' },
        { type: 'out', text: '  certs           — List certifications & education' },
        { type: 'out', text: '  goto <section>  — Jump to architecture | projects | experience | skills | contact' },
        { type: 'out', text: '  clear           — Reset terminal output' }
      );
    } else if (lower === 'whoami') {
      next.push(
        { type: 'accent', text: `${PROFILE.name} — ${PROFILE.title}` },
        { type: 'out', text: `Location: ${PROFILE.location} | GitHub: ${PROFILE.githubUsername}` },
        { type: 'out', text: PROFILE.summary }
      );
    } else if (lower === 'ls projects') {
      CASE_STUDIES.forEach((p, idx) => {
        next.push({
          type: 'out',
          text: `[0${idx + 1}] ${p.title} (${p.category}) — ${p.impact}`,
        });
      });
    } else if (lower === 'inspect roce') {
      next.push(
        { type: 'accent', text: '[SUBSYSTEM: NIC-Agnostic RDMA/RoCEv2 KV-Cache Scale-Out]' },
        { type: 'out', text: '• Pattern: GPU-Direct-Async-style accelerator-initiated transfers' },
        { type: 'out', text: '• Bring-up: RC Queue Pairs (INIT/RTR/RTS), CQ/SQ, WQE posting, CQE parsing' },
        { type: 'out', text: '• Scale: 192+ accelerators across PCIe switch fabrics & RoCE nodes' },
        { type: 'out', text: '• Wins: Isolated RTL & PCIe ATU HW bugs with silicon teams' }
      );
    } else if (lower === 'inspect smmu') {
      next.push(
        { type: 'accent', text: '[SUBSYSTEM: AI200 Linux PCIe Endpoint, SMMUv3 & SR-IOV]' },
        { type: 'out', text: '• Stack: Linux PCIe EPC/EPF drivers, BAR/ATU translation, DMA bridges' },
        { type: 'out', text: '• Isolation: SMMUv3 IOVA mappings + SR-IOV PF (PVM) / VF (SVM) + VFLR' },
        { type: 'out', text: '• Security: ARM Root-of-Trust remoteproc boot + MPU encrypted model execution' }
      );
    } else if (lower.startsWith('skills')) {
      const q = lower.replace('skills', '').trim();
      const matched = SKILL_DOMAINS.filter(
        (d) =>
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.skills.some((s) => s.toLowerCase().includes(q))
      );
      if (!matched.length) {
        next.push({ type: 'out', text: `No skill domain matched "${q}".` });
      } else {
        matched.forEach((d) => {
          next.push({ type: 'accent', text: `> ${d.title}` });
          next.push({ type: 'out', text: `  ${d.skills.join(' • ')}` });
        });
      }
    } else if (lower === 'certs') {
      next.push({
        type: 'accent',
        text: `Education: ${PROFILE.education.degree} (${PROFILE.education.gpa})`,
      });
      PROFILE.certifications.forEach((c) => {
        next.push({ type: 'out', text: `  ✓ ${c}` });
      });
    } else if (lower.startsWith('goto ')) {
      const sec = lower.replace('goto ', '').trim();
      const el = document.getElementById(sec);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setOpen(false);
        return;
      } else {
        next.push({
          type: 'out',
          text: `Section '#${sec}' not found. Try: architecture, projects, experience, skills, contact`,
        });
      }
    } else {
      next.push({
        type: 'out',
        text: `Command not found: '${cmd}'. Type 'help' to see supported commands.`,
      });
    }

    setLines((prev) => [...prev, ...next]);
    setInput('');
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-glow)] bg-[var(--bg-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)]">
            <Terminal className="h-4 w-4" />
            <span>sanjay@ai-accelerator-lab:~</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-[var(--text-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            aria-label="Close console"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick macros */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-4 py-2">
          <span className="mr-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <Sparkles className="h-3 w-3 text-[var(--accent-amber)]" />
            Macros:
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-glow)] hover:text-[var(--accent-cyan)]"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output */}
        <div className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {lines.map((line, i) => (
            <div
              key={i}
              className={
                line.type === 'cmd'
                  ? 'pt-2 font-semibold text-[var(--accent-emerald)]'
                  : line.type === 'accent'
                    ? 'font-semibold text-[var(--accent-cyan)]'
                    : 'text-[var(--text-secondary)]'
              }
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeCommand(input);
          }}
          className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3"
        >
          <span className="font-mono text-xs font-bold text-[var(--accent-emerald)]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. help, whoami, inspect roce, goto projects)..."
            className="flex-1 bg-transparent font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="submit"
            className="flex items-center gap-1 rounded-md bg-[var(--accent-cyan)]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition hover:bg-[var(--accent-cyan)]/25"
          >
            Run <ArrowRight className="h-3 w-3" />
          </button>
        </form>
      </div>
    </div>
  );
}
