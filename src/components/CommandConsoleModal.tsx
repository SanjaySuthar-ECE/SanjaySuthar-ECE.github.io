import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X, ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE, SKILL_DOMAINS } from '../data/profile';
import { WORK_CASE_STUDIES, GITHUB_PROJECTS } from '../data/projects';

interface ConsoleLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const INITIAL_LINES: ConsoleLine[] = [
  {
    type: 'accent',
    text: 'SANJAY_SYS_CONSOLE — Systems & AI Accelerator Portfolio Shell',
  },
  {
    type: 'out',
    text: "Type 'help' for commands, or click a quick macro below.",
  },
];

const QUICK_COMMANDS = [
  'whoami',
  'ls work',
  'ls projects',
  'inspect roce',
  'inspect smmu',
  'inspect nxp',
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
        { type: 'out', text: '  ls work         — List Qualcomm & NXP industry case studies' },
        { type: 'out', text: '  ls projects     — List personal / open-source GitHub repositories' },
        { type: 'out', text: '  inspect roce    — PCIe P2P (192+ devices) & RDMA/RoCE KV-cache' },
        { type: 'out', text: '  inspect smmu    — AI200 Linux PCIe EPC/EPF, SMMUv3 & SR-IOV' },
        { type: 'out', text: '  inspect nxp     — i.MX8MM Immersiv3D, Jailhouse, BSP & OP-TEE' },
        { type: 'out', text: '  skills <topic>  — Filter technical stack (e.g. pcie, rtos, kernel)' },
        { type: 'out', text: '  certs           — List certifications & education' },
        { type: 'out', text: '  goto <section>  — Jump to about | architecture | experience | projects | skills | contact' },
        { type: 'out', text: '  clear           — Reset terminal output' }
      );
    } else if (lower === 'whoami') {
      next.push(
        { type: 'accent', text: `${PROFILE.name} — ${PROFILE.title}` },
        { type: 'out', text: `Location: ${PROFILE.location} | GitHub: ${PROFILE.githubUsername}` },
        { type: 'out', text: PROFILE.summary }
      );
    } else if (lower === 'ls work') {
      WORK_CASE_STUDIES.forEach((p, idx) => {
        next.push({
          type: 'out',
          text: `[0${idx + 1}] (${p.company}) ${p.title} — ${p.impact}`,
        });
      });
    } else if (lower === 'ls projects') {
      GITHUB_PROJECTS.forEach((p, idx) => {
        next.push({
          type: 'out',
          text: `[0${idx + 1}] ${p.name} (${p.language || 'Repo'}) — ${p.description}`,
        });
      });
    } else if (lower === 'inspect roce') {
      next.push(
        { type: 'accent', text: '[SUBSYSTEM: 192+ PCIe P2P Scale-Out & RDMA/RoCE KV-Cache]' },
        { type: 'out', text: '• PCIe Switch Fabric: Tensor-sliced inference across 192+ accelerators + NCCL-like collectives' },
        { type: 'out', text: '• KV-Cache Scale-Out: NIC-agnostic RDMA/RoCE GPU-Direct-Async-style accelerator-initiated transfers' },
        { type: 'out', text: '• RoCE Bring-Up: RC Queue Pairs (INIT/RTR/RTS), CQ/SQ, WQE/CQE, doorbells, PSN/GID/MTU' },
        { type: 'out', text: '• Silicon Wins: Isolated HW bugs in internal IP RTL & PCIe ATU under stress workloads' }
      );
    } else if (lower === 'inspect smmu') {
      next.push(
        { type: 'accent', text: '[SUBSYSTEM: AI200 Linux PCIe Endpoint, SMMUv3, SR-IOV & Trust]' },
        { type: 'out', text: '• Linux Stack: PCIe EPC/EPF drivers, BAR/resource config, SPI-NOR/MTD/EDAC/RAS drivers' },
        { type: 'out', text: '• Isolation: SMMUv3 IOVA/DMA mappings + SR-IOV PF (PVM) / VF (SVM) + VFLR & IRQ lending' },
        { type: 'out', text: '• Hypervisor: Gunyah PVM/SVM assignment + guest-side VirtIO interfaces' },
        { type: 'out', text: '• Trust: ARM Root-of-Trust remoteproc NSP boot + MPU encrypted weights/I/O execution' }
      );
    } else if (lower === 'inspect nxp') {
      next.push(
        { type: 'accent', text: '[SUBSYSTEM: NXP i.MX8MM Immersiv3D, Jailhouse & BSP]' },
        { type: 'out', text: '• Multimedia: Low-latency Immersiv3D audio on LK kernel (Dolby, DTS, Fraunhofer)' },
        { type: 'out', text: '• Virtualization: Jailhouse static hypervisor (M4 RTOS + A72 Linux) + virtual sound driver' },
        { type: 'out', text: '• Drivers & BSP: MIPI-CSI/DSI, V4L2/ALSA, U-Boot, Yocto, SDMA (~30% faster boot)' },
        { type: 'out', text: '• Security: OP-TEE secure OS bring-up, TEE apps, Linux ↔ TEE IPC & secure boot' }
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
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)]">
            <Terminal className="h-4 w-4" />
            <span>sanjay@systems-lab:~</span>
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
            placeholder="Type a command (e.g. help, whoami, inspect roce, inspect nxp)..."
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
