import React, { useState } from 'react';
import {
  Cpu,
  Network,
  ShieldCheck,
  Layers,
  Zap,
  CheckCircle2,
  ArrowDown,
  ArrowRight,
} from 'lucide-react';

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  accent: 'cyan' | 'emerald' | 'amber';
  overview: string;
  highlights: string[];
  protocols: string[];
}

interface ArchMode {
  id: 'datapath' | 'scaleout' | 'virtualization';
  label: string;
  tagline: string;
  nodes: ArchNode[];
}

const ARCH_MODES: ArchMode[] = [
  {
    id: 'datapath',
    label: 'Control & Data Path',
    tagline: 'Runtime / Compiler → Linux PCIe & Memory Driver → ARM–DSP IPC → Hexagon/QuRT DMA',
    nodes: [
      {
        id: 'runtime-compiler',
        label: 'Compiler & Runtime Control Interfaces',
        sublabel: 'Model Load • Resource Setup • Activation • Error Propagation',
        layer: 'HOST RUNTIME & COMPILER',
        accent: 'cyan',
        overview:
          'Owned runtime-to-firmware and compiler-to-firmware interfaces across Qualcomm Cloud AI100, AI200, and AI250.',
        highlights: [
          'Developed runtime-to-firmware flows for neural network load, resource setup, activation, execution-state transitions, cleanup, and error propagation.',
          'Built firmware interfaces enabling compiler-generated workloads to configure DMA engines, transfer dependencies, and hardware synchronization.',
          'Modeled AI100 and NIC PCIe endpoints in QEMU to validate host-to-device control paths, registers, and interrupts pre-silicon.',
        ],
        protocols: ['Runtime Control', 'Compiler Workloads', 'QEMU Pre-Silicon', 'Error Propagation'],
      },
      {
        id: 'arm-dsp-ipc',
        label: 'ARM–DSP Shared-Memory IPC',
        sublabel: 'Synchronized Work Descriptors • Concurrent DSP Dispatch',
        layer: 'SOC IPC LAYER',
        accent: 'emerald',
        overview:
          'Designed a shared-memory software protocol between ARM and Hexagon DSPs inside the accelerator subsystem.',
        highlights: [
          'Used synchronized work descriptors and shared notification points so all DSP workers consume workload metadata concurrently.',
          'Improved multi-worker scalability by eliminating serialized peer-to-peer communication paths.',
          'Implemented MMAP/TLB handling, address translation, page-size alignment, and static/dynamic memory mappings.',
        ],
        protocols: ['ARM–DSP IPC', 'Work Descriptors', 'MMAP / TLB', 'Address Translation'],
      },
      {
        id: 'qurt-dma',
        label: 'Hexagon / QuRT NSP Firmware & DMA Engines',
        sublabel: 'Root & User Domains • Command Processors • DDR ECC RAS',
        layer: 'NSP FIRMWARE & RTOS',
        accent: 'amber',
        overview:
          'Developed low-level Hexagon/QuRT firmware across Neural Signal Processor (NSP) root and user-process domains.',
        highlights: [
          'Implemented interrupt/IRQ handling, memory-mapping APIs, execution-state management, and accelerator resource access.',
          'Designed multi-threaded command processors with asynchronous work queues, custom-operator dispatch, thread priorities, watchdogs, and barrier sync.',
          'Developed DDR ECC page-retirement flows, bad-page avoidance, and subsystem recovery/debug workflows using JTAG/TRACE32.',
        ],
        protocols: ['Hexagon / QuRT', 'DMA Engines', 'DDR ECC / RAS', 'JTAG / TRACE32'],
      },
    ],
  },
  {
    id: 'scaleout',
    label: '192+ Device Scale-Out',
    tagline: 'PCIe Switch P2P (192+ Devices) • NCCL-Like Collectives • RDMA/RoCE KV-Cache',
    nodes: [
      {
        id: 'tensor-fabric',
        label: 'PCIe Switch Fabric (192+ Accelerators)',
        sublabel: 'Tensor-Sliced Inference • PCIe P2P/DMA • DMA Bridges',
        layer: 'INTRA-FABRIC SCALE-OUT',
        accent: 'cyan',
        overview:
          'Designed and scaled model-agnostic tensor-sliced inference firmware across 192+ accelerators connected over a PCIe switch fabric.',
        highlights: [
          'Integrated PCIe P2P/DMA, DMA-bridge programming, semaphore and doorbell synchronization, and push/pull transfer models.',
          'Built topology-aware interfaces coordinating execution and data movement with the Linux runtime and compiler for billion-parameter models.',
          'Developed PCIe P2P stress workloads for device-to-device validation, throughput/latency measurement, and error injection.',
        ],
        protocols: ['PCIe P2P', 'Switch Fabrics', 'DMA Bridges', 'Doorbells & Semaphores'],
      },
      {
        id: 'collectives',
        label: 'NCCL-Like Collective Firmware Library',
        sublabel: 'High-Throughput Collectives • JIT Workload Execution',
        layer: 'COLLECTIVE COMMUNICATION',
        accent: 'emerald',
        overview:
          'Built an NCCL-like firmware library for high-throughput collective data movement and synchronization across accelerator devices.',
        highlights: [
          'Enabled JIT workload execution and synchronized collective operations over the multi-device PCIe fabric.',
          'Validated topology-dependent behavior, synchronization, and completions across large multi-device topologies.',
        ],
        protocols: ['Collectives', 'JIT Execution', 'Synchronization', 'Completions'],
      },
      {
        id: 'roce-kvcache',
        label: 'NIC-Agnostic RDMA / RoCE KV-Cache Engine',
        sublabel: 'GPU-Direct-Async-Style • RC Queue Pairs • RTL/ATU Debug',
        layer: 'DISTRIBUTED KV-CACHE',
        accent: 'amber',
        overview:
          'Built NIC-agnostic RDMA/RoCE infrastructure for GPU-Direct-Async-style, accelerator-initiated KV-cache transfer between distributed inference stages.',
        highlights: [
          'Minimized host CPU involvement across distributed inference stages via accelerator-initiated RDMA/RoCE transfers.',
          'Debugged RC Queue Pair creation and INIT/RTR/RTS transitions, CQ/SQ setup, WQE posting, CQE parsing, doorbells, producer/consumer indices, PSN, GID, and MTU.',
          'Isolated completion stalls, NIC/firmware errors, and uncovered hardware bugs in internal IP RTL and PCIe ATU with silicon teams.',
        ],
        protocols: ['RDMA / RoCE', 'RC Queue Pairs', 'WQE / CQE', 'PCIe ATU & RTL Debug'],
      },
    ],
  },
  {
    id: 'virtualization',
    label: 'AI200 Virt, SMMU & Trust',
    tagline: 'Linux PCIe EPC/EPF & SMMUv3 → SR-IOV & Gunyah PVM/SVM → ARM Root-of-Trust & MPU',
    nodes: [
      {
        id: 'epc-smmu',
        label: 'Linux PCIe Endpoint & SMMUv3 Memory Stack',
        sublabel: 'EPC / EPF Drivers • BAR / ATU • SMMUv3 IOVA • Kernel Drivers',
        layer: 'LINUX KERNEL & IOMMU',
        accent: 'cyan',
        overview:
          'Brought up the AI200 PCIe endpoint stack on Linux alongside SMMUv3 DMA isolation and platform reliability drivers.',
        highlights: [
          'Brought up Linux PCIe Endpoint Controller (EPC) and Endpoint Function (EPF) drivers, device enumeration, and BAR/resource configuration.',
          'Implemented the AI200 memory-management driver and enabled SMMUv3 for device DMA access, handling IOVA mappings and alignment constraints.',
          'Developed PCIe DMA bridge, SPI-NOR flash, MTD, EDAC, and RAS kernel drivers; debugged SMMUv3 faults and ATU translation issues.',
        ],
        protocols: ['PCIe EPC / EPF', 'SMMUv3 / IOVA', 'SPI-NOR / MTD', 'EDAC / RAS'],
      },
      {
        id: 'sriov-gunyah',
        label: 'SR-IOV & Gunyah Hypervisor Virtualization',
        sublabel: 'PF (PVM) • VF (SVM) • PVM→SVM Lending • VFLR • VirtIO',
        layer: 'HYPERVISOR & VF ISOLATION',
        accent: 'emerald',
        overview:
          'Enabled full multi-VM accelerator virtualization on AI200 with PF ownership in Primary VM and isolated inference in Secondary VMs.',
        highlights: [
          'Developed PF/VF initialization, enumeration, resource assignment, and VFLR recovery flows.',
          'Enabled dynamic device/resource lending and IRQ lending from Primary VM (PVM) to Secondary VMs (SVM) for isolated VF inference.',
          'Enabled guest-side VirtIO interfaces for clean VM-to-device communication under Gunyah.',
        ],
        protocols: ['SR-IOV PF / VF', 'Gunyah / KVM', 'VFLR Recovery', 'VirtIO & IRQ Lending'],
      },
      {
        id: 'trust-mpu',
        label: 'ARM Root-of-Trust Boot & MPU Secure Execution',
        sublabel: 'Authenticated Remoteproc • Protected DDR • Weight/Output Crypto',
        layer: 'SECURE BOOT & EXECUTION',
        accent: 'amber',
        overview:
          'Implemented authenticated NSP firmware boot and MPU-isolated confidential model execution on AI200.',
        highlights: [
          'Integrated ARM Root-of-Trust with authenticated, reset-controlled remote boot of NSP firmware using remoteproc, DMA, and mailbox IPC.',
          'Developed firmware support for secure model execution using MPU-based isolation of secure/non-secure memory.',
          'Implemented on-device decryption of model weights and I/O into protected DDR, user-key propagation to NSP, and secure re-encryption of outputs.',
        ],
        protocols: ['ARM Root-of-Trust', 'Remoteproc', 'MPU Isolation', 'Encrypted Weights'],
      },
    ],
  },
];

const ACCENT_STYLES = {
  cyan: {
    border: 'border-cyan-400/50',
    bg: 'bg-cyan-500/10',
    text: 'text-[var(--accent-cyan)]',
    pill: 'border-cyan-400/30 bg-cyan-500/10 text-[var(--accent-cyan)]',
  },
  emerald: {
    border: 'border-emerald-400/50',
    bg: 'bg-emerald-500/10',
    text: 'text-[var(--accent-emerald)]',
    pill: 'border-emerald-400/30 bg-emerald-500/10 text-[var(--accent-emerald)]',
  },
  amber: {
    border: 'border-amber-400/50',
    bg: 'bg-amber-500/10',
    text: 'text-[var(--accent-amber)]',
    pill: 'border-amber-400/30 bg-amber-500/10 text-[var(--accent-amber)]',
  },
};

export default function ArchitectureExplorer() {
  const [modeId, setModeId] = useState<ArchMode['id']>('datapath');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('runtime-compiler');

  const currentMode = ARCH_MODES.find((m) => m.id === modeId) ?? ARCH_MODES[0];
  const activeNode =
    currentMode.nodes.find((n) => n.id === selectedNodeId) ?? currentMode.nodes[0];

  const handleModeChange = (nextMode: ArchMode['id']) => {
    setModeId(nextMode);
    const modeObj = ARCH_MODES.find((m) => m.id === nextMode);
    if (modeObj) {
      setSelectedNodeId(modeObj.nodes[0].id);
    }
  };

  const accentStyle = ACCENT_STYLES[activeNode.accent];

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 font-mono text-xs tracking-widest text-[var(--accent-cyan)]">
            02 / INTERACTIVE SYSTEM EXPLORER
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Explore the System{' '}
            <span className="font-serif-editorial italic font-normal text-[var(--accent-emerald)]">
              Stack
            </span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
            Pick a view and click any block below to see how the hardware, firmware, and Linux
            kernel layers fit together.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ARCH_MODES.map((m) => {
            const active = m.id === modeId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--border-glow)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)] shadow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m.id === 'datapath' && <Cpu className="h-3.5 w-3.5" />}
                {m.id === 'scaleout' && <Network className="h-3.5 w-3.5" />}
                {m.id === 'virtualization' && <ShieldCheck className="h-3.5 w-3.5" />}
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 backdrop-blur-sm lg:grid-cols-12 lg:p-6">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="mb-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="text-[var(--accent-emerald)]">ARCHITECTURE:</span> {currentMode.tagline}
          </div>

          <div className="space-y-2.5">
            {currentMode.nodes.map((node, idx) => {
              const isSelected = node.id === activeNode.id;
              const style = ACCENT_STYLES[node.accent];
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? `${style.border} ${style.bg} shadow-md`
                        : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 hover:border-[var(--border-glow)]'
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span className={`font-mono text-[10px] font-bold tracking-wider ${style.text}`}>
                        {node.layer}
                      </span>
                      {isSelected && (
                        <span className="flex items-center gap-1 font-mono text-[10px] text-[var(--accent-emerald)]">
                          <Zap className="h-3 w-3" /> ACTIVE
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{node.label}</div>
                    <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {node.sublabel}
                    </div>
                  </button>

                  {idx < currentMode.nodes.length - 1 && (
                    <div className="flex items-center justify-center py-0.5 text-[var(--accent-cyan)]/60">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-5 lg:col-span-7 lg:p-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider ${accentStyle.pill}`}
              >
                {activeNode.layer}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                NODE_ID: {activeNode.id.toUpperCase()}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[var(--text-primary)]">{activeNode.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeNode.overview}
            </p>

            <div className="mt-5 space-y-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Engineering Ownership & Deliverables
              </div>
              <ul className="space-y-2.5">
                {activeNode.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Key Protocols & Subsystems
            </div>
            <div className="flex flex-wrap gap-2">
              {activeNode.protocols.map((proto) => (
                <span
                  key={proto}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  <ArrowRight className="h-3 w-3 text-[var(--accent-cyan)]" />
                  {proto}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
