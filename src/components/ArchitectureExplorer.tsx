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
    tagline: 'Pre-Silicon QEMU → Linux PCIe Driver → ARM–DSP IPC → Hexagon/QuRT DMA',
    nodes: [
      {
        id: 'runtime-compiler',
        label: 'Compiler & Runtime Control Path',
        sublabel: 'Model Load • Activation • Cleanup • Error Propagation',
        layer: 'HOST USER SPACE',
        accent: 'cyan',
        overview:
          'Owned runtime-to-firmware and compiler-to-firmware contracts across Qualcomm Cloud AI100, AI200, and AI250.',
        highlights: [
          'Defined interfaces for neural network load, resource setup, activation, and execution-state transitions.',
          'Enabled compiler-generated workloads to configure DMA engines, transfer dependencies, and hardware sync.',
          'Built QEMU-based virtual PCIe device models to validate host control paths before silicon arrival.',
        ],
        protocols: ['Compiler Workloads', 'QEMU PCIe Model', 'State Machines', 'Error Propagation'],
      },
      {
        id: 'pcie-ipc',
        label: 'PCIe EPC/EPF & Shared-Memory ARM–DSP IPC',
        sublabel: 'BAR/MMIO • MSI/IRQ • Concurrent Work Descriptors',
        layer: 'BUS & IPC LAYER',
        accent: 'emerald',
        overview:
          'Eliminated serialized peer-to-peer communication bottlenecks by designing synchronized shared-memory IPC between ARM and Hexagon DSPs.',
        highlights: [
          'Brought up Linux PCIe Endpoint Controller (EPC) & Endpoint Function (EPF) stacks and BAR/ATU mappings.',
          'Designed synchronized work descriptors and shared notification points so all DSP workers consume metadata concurrently.',
          'Implemented MMAP/TLB handling, address translation, and DDR ECC bad-page retirement flows.',
        ],
        protocols: ['PCIe RC/EP', 'BAR/MMIO', 'ATU Translation', 'Shared-Memory IPC'],
      },
      {
        id: 'qurt-dma',
        label: 'Hexagon / QuRT RTOS & DMA Execution Engine',
        sublabel: 'Command Processors • Async Queues • Barriers • JTAG RAS',
        layer: 'ACCELERATOR FIRMWARE',
        accent: 'amber',
        overview:
          'Developed low-level Hexagon/QuRT firmware across root and user-process domains driving DMA-based neural network execution.',
        highlights: [
          'Designed multi-threaded command processors with asynchronous work queues, custom-operator dispatch, and watchdogs.',
          'Implemented fault-handling, DDR ECC page retirement, subsystem recovery, and JTAG/TRACE32 debug flows.',
          'Built AI-assisted crash-dump triage tools correlating call stacks, register state, and firmware traces.',
        ],
        protocols: ['Hexagon / QuRT', 'DMA Engines', 'EDAC / RAS', 'JTAG / TRACE32'],
      },
    ],
  },
  {
    id: 'scaleout',
    label: '192+ Device Scale-Out',
    tagline: 'Model-Agnostic Tensor Slicing • NCCL-Like Collectives • RDMA/RoCE KV-Cache',
    nodes: [
      {
        id: 'tensor-fabric',
        label: 'PCIe Switch Fabric (192+ Accelerators)',
        sublabel: 'PCIe P2P • DMA Bridges • Push/Pull Transfer Models',
        layer: 'INTRA-NODE / RACK FABRIC',
        accent: 'cyan',
        overview:
          'Scaled tensor-sliced billion-parameter inference across 192+ accelerators interconnected via PCIe switch fabrics.',
        highlights: [
          'Integrated PCIe P2P/DMA, DMA-bridge programming, semaphore & doorbell synchronization.',
          'Designed topology-aware interfaces linking Linux runtime, compiler schedules, and multi-device firmware.',
          'Discovered internal IP RTL and PCIe ATU hardware bugs via stress & error-injection workloads.',
        ],
        protocols: ['PCIe P2P', 'Switch Fabrics', 'DMA Bridges', 'Doorbells'],
      },
      {
        id: 'collectives',
        label: 'NCCL-Like Collective Firmware Library',
        sublabel: 'JIT Workload Execution • Synchronization • Completions',
        layer: 'COLLECTIVE ENGINE',
        accent: 'emerald',
        overview:
          'Engineered a high-throughput collective communication firmware library enabling coordinated multi-device inference.',
        highlights: [
          'Delivered low-latency collective primitives and barrier synchronization across accelerator rings/meshes.',
          'Supported JIT workload execution without bouncing control back through the host CPU.',
          'Validated throughput, latency, and topology-dependent behavior under stress workloads.',
        ],
        protocols: ['AllReduce / Collectives', 'JIT Dispatch', 'Semaphores', 'Completions'],
      },
      {
        id: 'roce-kvcache',
        label: 'NIC-Agnostic RDMA / RoCEv2 KV-Cache Engine',
        sublabel: 'GPU-Direct-Async-Style • RC Queue Pairs • WQE / CQE',
        layer: 'INTER-NODE SCALE-OUT',
        accent: 'amber',
        overview:
          'Built accelerator-initiated KV-cache transfer infrastructure over RDMA/RoCE between distributed inference stages.',
        highlights: [
          'Architected GPU-Direct-Async-style data movement minimizing host CPU involvement during KV-cache exchange.',
          'Debugged RoCE RC Queue Pair bring-up (INIT/RTR/RTS), CQ/SQ setup, WQE posting, CQE parsing, PSN/GID/MTU.',
          'Resolved completion stalls, doorbell race conditions, and NIC/firmware interoperability errors.',
        ],
        protocols: ['RDMA / RoCEv2', 'RC Queue Pairs', 'WQE / CQE', 'KV-Cache Transfer'],
      },
    ],
  },
  {
    id: 'virtualization',
    label: 'SR-IOV, SMMU & TrustZone',
    tagline: 'Primary/Secondary VM Isolation • SMMUv3 IOVA • Secure Boot & Model Weights',
    nodes: [
      {
        id: 'sriov-gunyah',
        label: 'SR-IOV & Gunyah / KVM Hypervisor',
        sublabel: 'PF (Primary VM) • VF (Secondary VM) • VFLR • VirtIO',
        layer: 'HYPERVISOR & VM ISOLATION',
        accent: 'cyan',
        overview:
          'Enabled full multi-tenant accelerator virtualization on AI200 using SR-IOV and Gunyah hypervisor isolation.',
        highlights: [
          'Assigned Physical Function (PF) ownership to Primary VM and Virtual Function (VF) probing to Secondary VMs.',
          'Implemented dynamic device/resource lending, IRQ lending, and Function Level Reset (VFLR) recovery.',
          'Enabled guest-side VirtIO interfaces for clean VM-to-device inference execution.',
        ],
        protocols: ['SR-IOV PF/VF', 'Gunyah / KVM', 'VFLR Recovery', 'VirtIO'],
      },
      {
        id: 'smmuv3',
        label: 'SMMUv3 / IOMMU Memory Management',
        sublabel: 'IOVA Mappings • Page Alignment • DMA Buffer Isolation',
        layer: 'MEMORY TRANSLATION',
        accent: 'emerald',
        overview:
          'Designed and implemented the AI200 memory-management driver and SMMUv3 enablement for safe device DMA.',
        highlights: [
          'Managed IOVA mappings, page-size alignment constraints, and buffer lifetimes across accelerator subsystems.',
          'Isolated SMMUv3 translation faults, DMA corruption, and memory hangs across kernel and firmware.',
          'Built SPI-NOR/MTD, EDAC, and RAS kernel drivers supporting platform reliability.',
        ],
        protocols: ['SMMUv3', 'IOVA / DMA', 'EDAC / RAS', 'Linux Memory Mgmt'],
      },
      {
        id: 'trustzone-mpu',
        label: 'ARM TrustZone Secure Boot & Encrypted Inference',
        sublabel: 'Root-of-Trust • Remoteproc • MPU Weight Protection',
        layer: 'HARDWARE ROOT OF TRUST',
        accent: 'amber',
        overview:
          'Integrated end-to-end hardware trust from authenticated firmware boot through encrypted neural network execution.',
        highlights: [
          'Integrated ARM Root-of-Trust with reset-controlled authenticated remoteproc boot of NSP firmware.',
          'Developed MPU-based isolation of secure/non-secure memory with on-device decryption of weights into protected DDR.',
          'Propagated user keys into NSP firmware and securely re-encrypted outputs prior to host transfer.',
        ],
        protocols: ['ARM TrustZone', 'OP-TEE', 'MPU Isolation', 'Remoteproc'],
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
    <section id="architecture" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cyan)]">
            <Layers className="h-3.5 w-3.5" />
            <span>Interactive System Architecture</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Inside the AI Accelerator Stack
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Switch architecture views and click any hardware or firmware block below to inspect
            what I designed, brought up, and scaled.
          </p>
        </div>

        {/* Mode Switcher */}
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

      {/* Interactive Panel */}
      <div className="grid gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-5 backdrop-blur-sm lg:grid-cols-12 lg:p-6">
        {/* Left: Interactive Block Diagram */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="mb-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="text-[var(--accent-emerald)]">SIGNAL_PATH:</span> {currentMode.tagline}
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

        {/* Right: Engineering Deep-Dive Inspector */}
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
                Engineering Ownership & Impact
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
