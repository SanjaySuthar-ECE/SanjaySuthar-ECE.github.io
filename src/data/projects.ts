export interface WorkCaseStudy {
  index: string;
  slug: string;
  company: 'Qualcomm' | 'Picustech / NXP';
  title: string;
  subtitle: string;
  category:
    | 'Scale-Out & Interconnects'
    | 'Virtualization & Security'
    | 'Firmware & Bring-Up'
    | 'Embedded & AI Tooling';
  impactMetric: string;
  problem: string;
  decision: string;
  outcome: string;
  architecture: string[];
  stack: string[];
  referenceUrl?: string;
  referenceLabel?: string;
  image: string;
}

export interface GitHubProject {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  highlights: string[];
  tags: string[];
}

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    index: '01',
    slug: 'tensor-sliced-192-scale-out',
    company: 'Qualcomm',
    title: 'Multi-Device AI Inference & RDMA KV-Cache Scale-Out',
    subtitle: 'PCIe switch fabrics across 192+ accelerators + NIC-agnostic RDMA/RoCE',
    category: 'Scale-Out & Interconnects',
    impactMetric: '192+ Accelerators',
    problem:
      'Billion-parameter models exceed single-card memory and compute envelopes, and host-mediated transfers introduce prohibitive tail latency across disaggregated inference stages.',
    decision:
      'I engineered model-agnostic tensor-sliced firmware across PCIe switch fabrics with an NCCL-like collective library, paired with NIC-agnostic RDMA/RoCE GPU-Direct-Async-style transfers so accelerators move KV-caches with minimal host involvement.',
    outcome:
      'Scaled coordinated JIT execution to 192+ accelerators and isolated subtle hardware bugs in internal IP RTL and PCIe ATU under stress and error-injection workloads.',
    architecture: [
      'Topology-aware PCIe P2P & DMA-bridge programming using semaphore and doorbell sync',
      'NCCL-like collective communication library for JIT multi-device execution',
      'RoCE RC Queue Pair bring-up (INIT/RTR/RTS, CQ/SQ, WQE/CQE, PSN/GID/MTU) & stall debugging',
    ],
    stack: ['C / C++', 'PCIe P2P', 'RDMA / RoCE', 'Collectives', 'PCIe ATU'],
    referenceUrl: 'https://www.qualcomm.com/developer/software/cloud-ai-sdk',
    referenceLabel: 'Qualcomm Cloud AI SDK',
    image: '/images/scaleout-fabric.svg',
  },
  {
    index: '02',
    slug: 'ai200-virtualization-trust',
    company: 'Qualcomm',
    title: 'AI200 PCIe Endpoint, SMMUv3 & Gunyah Virtualization',
    subtitle: 'SR-IOV multi-VM isolation, authenticated boot & confidential execution',
    category: 'Virtualization & Security',
    impactMetric: 'PVM / SVM Isolation',
    problem:
      'Cloud inference requires strict tenant isolation, safe DMA boundaries, and model-weight confidentiality without sacrificing bare-metal accelerator throughput.',
    decision:
      'I brought up the Linux PCIe EPC/EPF endpoint stack and SMMUv3 IOVA memory driver, enabled SR-IOV PF/VF lending with VFLR recovery under Gunyah, and integrated ARM Root-of-Trust boot with MPU-protected weight decryption.',
    outcome:
      'Delivered end-to-end isolated inference in Secondary VMs via VirtIO and encrypted weight/output execution backed by SPI-NOR, MTD, EDAC, and RAS kernel drivers.',
    architecture: [
      'Linux PCIe EPC/EPF bring-up, BAR/resource config & SMMUv3 IOVA/DMA mappings',
      'SR-IOV PF (Primary VM) to VF (Secondary VM) dynamic device/IRQ lending & VFLR recovery',
      'ARM Root-of-Trust authenticated remoteproc boot + MPU secure DDR decryption for weights/I/O',
    ],
    stack: ['Linux Kernel', 'PCIe EPC/EPF', 'SMMUv3', 'SR-IOV', 'Gunyah', 'TrustZone'],
    referenceUrl: 'https://github.com/quic/gunyah-hypervisor',
    referenceLabel: 'Gunyah Hypervisor',
    image: '/images/virt-smmu-trust.svg',
  },
  {
    index: '03',
    slug: 'nsp-firmware-ipc-triage',
    company: 'Qualcomm',
    title: 'Hexagon/QuRT Firmware, Concurrent IPC & AI Triage',
    subtitle: 'From pre-silicon QEMU device models to automated cross-layer root-cause',
    category: 'Firmware & Bring-Up',
    impactMetric: 'AI100 / 200 / 250',
    problem:
      'Serialized peer-to-peer dispatch starved DSP workers at scale, while cross-layer silicon hangs across RTL, firmware, and kernel required days of manual log correlation.',
    decision:
      'I built a shared-memory ARM–DSP IPC protocol with synchronized work descriptors, modeled AI100/NIC PCIe endpoints in QEMU pre-silicon, and built crash-dump + AI-assisted triage tools using Claude/Codex.',
    outcome:
      'Eliminated serialized metadata bottlenecks across DSP workers, validated host control paths before silicon arrival, and automated failure classification across driver, firmware, and hardware.',
    architecture: [
      'Hexagon/QuRT root & user-process firmware: IRQ, MMAP/TLB, DDR ECC page retirement, watchdogs',
      'Compiler-driven DMA data paths & runtime control interfaces for model load/activation/cleanup',
      'Diagnostic pipeline correlating call stacks, register/MMIO dumps, JTAG/TRACE32, and telemetry',
    ],
    stack: ['Hexagon / QuRT', 'QEMU', 'Shared-Memory IPC', 'JTAG / TRACE32', 'AI Triage'],
    image: '/images/nsp-firmware-qemu.svg',
  },
  {
    index: '04',
    slug: 'nxp-imx8mm-immersiv3d-bsp',
    company: 'Picustech / NXP',
    title: 'i.MX8MM Real-Time Audio, Jailhouse & Fast-Boot BSP',
    subtitle: 'RTOS + Linux hypervisor coexistence, OP-TEE security & multimedia drivers',
    category: 'Embedded & AI Tooling',
    impactMetric: '~30% Faster Boot',
    problem:
      'Smart audio hardware needed deterministic low-latency Dolby/DTS/Fraunhofer processing alongside a full Linux stack—without adding an external DSP chip.',
    decision:
      'I integrated the Jailhouse static hypervisor so Cortex-M4 (RTOS) and Cortex-A72 (Linux) coexist cleanly, built a virtual Linux sound driver, and tuned U-Boot, device trees, Yocto, and OP-TEE.',
    outcome:
      'Cut platform boot time by ~30%, shipped Immersiv3D audio on LK kernel alongside V4L2/ALSA MIPI-CSI/DSI drivers, and enabled secure-world Linux ↔ OP-TEE execution.',
    architecture: [
      'Immersiv3D audio framework (Dolby, DTS, Fraunhofer) on LK kernel + virtual ALSA bridge',
      'Jailhouse static hypervisor partitioning Cortex-M4 RTOS and Cortex-A72 Linux',
      'Linux/QNX BSP, U-Boot, custom Yocto layers, SDMA scripts & OP-TEE secure OS bring-up',
    ],
    stack: ['NXP i.MX8MM', 'Jailhouse', 'OP-TEE', 'U-Boot / Yocto', 'V4L2 / ALSA'],
    image: '/images/imx-multimedia-bsp.svg',
  },
];

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    id: 1,
    name: 'linux-kernel-lab',
    description:
      'Hands-on Linux kernel engineering workspace covering kernel fundamentals, kobjects/sysfs, and the Linux Device Model.',
    html_url: 'https://github.com/SanjaySuthar-ECE/linux-kernel-lab',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2026-09-07T19:26:23Z',
    highlights: [
      '00_Basics & 01_Linux_Device_Model kernel module experiments',
      'Reproducible build setup & session state tracking',
    ],
    tags: ['C', 'Linux Kernel', 'Device Model'],
  },
  {
    id: 2,
    name: 'ProgrammableLibrary',
    description:
      'Systems C project exploring a programmable, runtime-extensible library architecture with clean modular boundaries.',
    html_url: 'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2020-10-10T14:27:34Z',
    highlights: [
      'Pure C architecture designed for programmable behavioral hooks',
      'Zero-overhead modular design suited for embedded targets',
    ],
    tags: ['C', 'Systems Design', 'Embedded'],
  },
  {
    id: 3,
    name: 'SanjaySuthar-ECE.github.io',
    description:
      'This interactive systems portfolio built with Astro, React Islands, and Tailwind CSS—deployed automatically via GitHub Actions.',
    html_url: 'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io',
    language: 'TypeScript',
    stargazers_count: 0,
    pushed_at: '2026-11-29T18:20:00Z',
    highlights: [
      'Interactive Systems Console (⌘K), Architecture Explorer & Printable Resume',
      'Zero-backend static deployment on GitHub Pages',
    ],
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind'],
  },
];
