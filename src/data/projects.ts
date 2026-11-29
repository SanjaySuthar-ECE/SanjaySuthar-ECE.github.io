export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: 'Scale-Out & PCIe' | 'Firmware & Virtualization' | 'Diagnostics & AI' | 'Open Source';
  badge: string;
  impact: string;
  summary: string;
  architecture: string[];
  stack: string[];
  repoUrl?: string;
  featured: boolean;
}

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: 'tensor-sliced-192-scale-out',
    title: '192+ Device Tensor-Sliced Inference & Collective Fabric',
    category: 'Scale-Out & PCIe',
    badge: 'Production Architecture',
    impact: 'Coordinated billion-parameter inference across 192+ accelerators',
    summary:
      'Model-agnostic multi-device firmware enabling JIT collective communication and tensor-sliced execution over PCIe switch fabrics without centralized bottlenecks.',
    architecture: [
      'Topology-aware PCIe P2P DMA-bridge programming with push/pull transfer models',
      'NCCL-like firmware collective library with semaphore & doorbell synchronization',
      'Unified Linux runtime and compiler interfaces for multi-device graph dispatch',
    ],
    stack: ['C/C++', 'PCIe P2P', 'DMA Bridges', 'Collectives', 'Linux Runtime'],
    featured: true,
  },
  {
    slug: 'gpudirect-async-kv-cache',
    title: 'Accelerator-Initiated RDMA/RoCE KV-Cache Engine',
    category: 'Scale-Out & PCIe',
    badge: 'Distributed AI',
    impact: 'Zero-host-bottleneck KV-cache transfer across disaggregated stages',
    summary:
      'NIC-agnostic RDMA/RoCEv2 firmware infrastructure implementing GPU-Direct-Async-style transfers initiated directly from accelerator command processors.',
    architecture: [
      'RC Queue Pair lifecycle management (INIT → RTR → RTS), WQE posting & CQE parsing',
      'Direct doorbell ringing and producer/consumer index management from DSP firmware',
      'Stress/fault injection suite that isolated internal RTL & PCIe ATU hardware bugs',
    ],
    stack: ['RDMA / RoCEv2', 'PCIe ATU', 'Doorbells', 'CQE/WQE', 'C'],
    featured: true,
  },
  {
    slug: 'ai200-sriov-smmu-stack',
    title: 'AI200 Linux PCIe Endpoint, SMMUv3 & SR-IOV Stack',
    category: 'Firmware & Virtualization',
    badge: 'Virtualization & Trust',
    impact: 'Isolated multi-VM inference with PF/VF lending & TrustZone boot',
    summary:
      'Full host-to-device endpoint stack bringing up PCIe EPC/EPF, SMMUv3 DMA isolation, Gunyah SR-IOV PF/VF orchestration, and MPU-protected secure model execution.',
    architecture: [
      'Linux PCIe EPC/EPF endpoint enumeration, BAR/ATU translation & memory driver',
      'SMMUv3 IOVA mapping management + SR-IOV VFLR recovery & IRQ lending',
      'ARM Root-of-Trust authenticated remoteproc boot & encrypted weight execution',
    ],
    stack: ['Linux Kernel', 'SMMUv3', 'SR-IOV', 'Gunyah', 'VirtIO', 'TrustZone'],
    featured: true,
  },
  {
    slug: 'qemu-presilicon-pcie-sim',
    title: 'Pre-Silicon QEMU PCIe Accelerator & NIC Simulator',
    category: 'Firmware & Virtualization',
    badge: 'Virtual Platform',
    impact: 'Validated host-device control & IRQ paths before silicon availability',
    summary:
      'Custom QEMU PCIe endpoint device models simulating Cloud AI100 and NIC register spaces, command queues, and MSI interrupts for early driver/firmware co-design.',
    architecture: [
      'Emulated BAR/MMIO register maps and host-to-device submission queues',
      'Simulated MSI interrupt generation and asynchronous completion flows',
      'Enabled parallel firmware & Linux driver bring-up ahead of post-silicon',
    ],
    stack: ['QEMU', 'C', 'PCIe EP', 'MMIO', 'MSI Interrupts'],
    featured: false,
  },
  {
    slug: 'ai-crash-triage-tooling',
    title: 'AI-Assisted Crash-Dump & Cross-Layer Triage System',
    category: 'Diagnostics & AI',
    badge: 'AI Tooling',
    impact: 'Automated failure classification across RTL, firmware & Linux driver',
    summary:
      'Diagnostic & agentic triage pipeline correlating firmware call stacks, MMIO/register dumps, trace logs, and telemetry to isolate multi-layer silicon hangs.',
    architecture: [
      'Automated parser for NSP crash dumps, EDAC/RAS events, and register snapshots',
      'Trace correlation linking host kernel logs with DSP execution timelines',
      'LLM/agent-assisted classification and root-cause hypothesis generation',
    ],
    stack: ['Python', 'JTAG/TRACE32', 'Crash Dumps', 'AI Agents', 'Telemetry'],
    featured: true,
  },
  {
    slug: 'linux-kernel-lab',
    title: 'linux-kernel-lab',
    category: 'Open Source',
    badge: 'GitHub Repo',
    impact: 'Hands-on Linux device model & kernel driver experiments',
    summary:
      'Public kernel engineering workspace exploring Linux kernel fundamentals, device model abstractions, kobjects/sysfs, and driver experimentation.',
    architecture: [
      'Modular kernel lab exercises from basics to Linux Device Model internals',
      'Reproducible build scripts and session state tracking for rapid iteration',
    ],
    stack: ['C', 'Linux Kernel', 'Device Model', 'Makefile'],
    repoUrl: 'https://github.com/SanjaySuthar-ECE/linux-kernel-lab',
    featured: true,
  },
  {
    slug: 'programmable-library',
    title: 'ProgrammableLibrary',
    category: 'Open Source',
    badge: 'GitHub Repo',
    impact: 'Configurable, runtime-extensible C library architecture',
    summary:
      'Public C systems project focused on building a programmable, extensible library design with clean modular boundaries.',
    architecture: [
      'Pure C architecture designed for programmable behavioral hooks',
      'Lightweight, zero-overhead abstractions suited for embedded targets',
    ],
    stack: ['C', 'Systems Design', 'Modular API'],
    repoUrl: 'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary',
    featured: false,
  },
];
