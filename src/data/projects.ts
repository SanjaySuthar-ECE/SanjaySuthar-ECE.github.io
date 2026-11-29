export interface WorkCaseStudy {
  slug: string;
  company: 'Qualcomm India' | 'Picustech / NXP';
  title: string;
  category:
    | 'Scale-Out & PCIe'
    | 'Firmware & Bring-Up'
    | 'Virtualization & Security'
    | 'Embedded & AI Tooling';
  badge: string;
  impact: string;
  summary: string;
  architecture: string[];
  stack: string[];
  referenceUrl?: string;
  referenceLabel?: string;
  image?: string;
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
    slug: 'tensor-sliced-192-scale-out',
    company: 'Qualcomm India',
    title: '192+ Device Tensor-Sliced Inference & Collective Fabric',
    category: 'Scale-Out & PCIe',
    badge: 'Qualcomm Cloud AI',
    impact: 'Scaled tensor-sliced billion-parameter inference across 192+ accelerators',
    summary:
      'Model-agnostic multi-device inference firmware across PCIe switch fabrics combining PCIe P2P/DMA, DMA bridges, and an NCCL-like collective communication library.',
    architecture: [
      'Topology-aware PCIe P2P/DMA-bridge programming with semaphore & doorbell synchronization and push/pull transfer models',
      'NCCL-like collective firmware library enabling JIT workload execution over the multi-device fabric',
      'Topology-aware interfaces connecting firmware with the Linux runtime and compiler',
    ],
    stack: ['C / C++', 'PCIe P2P', 'Switch Fabrics', 'DMA Bridges', 'Collectives'],
    referenceUrl: 'https://www.qualcomm.com/developer/software/cloud-ai-sdk',
    referenceLabel: 'Qualcomm Cloud AI SDK',
    image: '/images/scaleout-fabric.svg',
  },
  {
    slug: 'rdma-roce-kv-cache',
    company: 'Qualcomm India',
    title: 'NIC-Agnostic RDMA/RoCE KV-Cache Scale-Out & Bring-Up',
    category: 'Scale-Out & PCIe',
    badge: 'Distributed Inference',
    impact: 'Accelerator-initiated KV-cache transfer minimizing host involvement',
    summary:
      'NIC-agnostic RDMA/RoCE infrastructure for GPU-Direct-Async-style KV-cache transfer between distributed inference stages, plus full RC Queue Pair bring-up and RTL/ATU bug discovery.',
    architecture: [
      'RC Queue Pair creation & INIT/RTR/RTS state transitions, CQ/SQ setup, WQE posting, CQE parsing, and PSN/GID/MTU handling',
      'Stress & performance workloads validating throughput, latency, completions, error injection, and topology behavior',
      'Identified internal IP RTL and PCIe ATU hardware bugs and validated silicon fixes',
    ],
    stack: ['RDMA / RoCE', 'RC Queue Pairs', 'PCIe ATU', 'Doorbells', 'C'],
    image: '/images/scaleout-fabric.svg',
  },
  {
    slug: 'ai200-pcie-sriov-smmu',
    company: 'Qualcomm India',
    title: 'AI200 Linux PCIe Endpoint, SMMUv3 & Gunyah SR-IOV Stack',
    category: 'Virtualization & Security',
    badge: 'AI200 Virtualization',
    impact: 'Multi-VM inference with PF/VF lending, VFLR recovery & SMMUv3 isolation',
    summary:
      'End-to-end host-to-device endpoint and virtualization stack bringing up PCIe EPC/EPF, SMMUv3 IOVA management, and SR-IOV PF/VF orchestration under Gunyah.',
    architecture: [
      'Linux PCIe Endpoint Controller (EPC) & Endpoint Function (EPF) drivers, enumeration, and BAR/resource config',
      'AI200 memory-management driver with SMMUv3 IOVA/DMA mappings plus SPI-NOR/MTD/EDAC/RAS kernel drivers',
      'SR-IOV PF in Primary VM, VF binding in Secondary VMs, dynamic device/IRQ lending, VFLR recovery, and guest VirtIO',
    ],
    stack: ['Linux Kernel', 'PCIe EPC/EPF', 'SMMUv3', 'SR-IOV', 'Gunyah', 'VirtIO'],
    referenceUrl: 'https://github.com/quic/gunyah-hypervisor',
    referenceLabel: 'Gunyah Hypervisor',
    image: '/images/virt-smmu-trust.svg',
  },
  {
    slug: 'ai200-secure-boot-model-isolation',
    company: 'Qualcomm India',
    title: 'AI200 Secure Boot & Encrypted Model Execution',
    category: 'Virtualization & Security',
    badge: 'Firmware Trust',
    impact: 'Authenticated NSP remoteproc boot & MPU-protected weight decryption',
    summary:
      'Hardware-anchored boot and runtime model confidentiality integrating ARM Root-of-Trust with MPU-isolated secure DDR execution on AI200.',
    architecture: [
      'ARM Root-of-Trust integration with authenticated, reset-controlled NSP firmware boot via remoteproc, DMA, and mailbox IPC',
      'MPU-based isolation of secure/non-secure memory and on-device decryption of weights and I/O into protected DDR',
      'User-key propagation to NSP firmware and secure re-encryption of outputs before host transfer',
    ],
    stack: ['ARM Root-of-Trust', 'Remoteproc', 'MPU Isolation', 'DMA', 'Firmware Security'],
    image: '/images/virt-smmu-trust.svg',
  },
  {
    slug: 'nsp-firmware-ipc-qemu',
    company: 'Qualcomm India',
    title: 'Hexagon/QuRT NSP Firmware, ARM–DSP IPC & QEMU Simulator',
    category: 'Firmware & Bring-Up',
    badge: 'AI100 / 200 / 250',
    impact: 'Concurrent DSP worker dispatch & pre-silicon host-device validation',
    summary:
      'Production Hexagon/QuRT RTOS firmware, compiler/runtime interfaces, concurrent shared-memory ARM–DSP IPC, and pre-silicon QEMU PCIe device modeling.',
    architecture: [
      'Hexagon/QuRT root and user-process firmware: IRQ handling, MMAP/TLB, DDR ECC page retirement, and async command queues',
      'Shared-memory ARM–DSP protocol using synchronized work descriptors so all DSP workers consume metadata concurrently',
      'QEMU-based AI100 and NIC PCIe endpoint device models validating control paths and interrupts pre-silicon',
    ],
    stack: ['Hexagon / QuRT', 'QEMU', 'Shared-Memory IPC', 'DMA', 'DDR ECC / RAS'],
    image: '/images/nsp-firmware-qemu.svg',
  },
  {
    slug: 'ai-crash-triage-tooling',
    company: 'Qualcomm India',
    title: 'Crash-Dump Processing, Workload Gen & AI Failure Triage',
    category: 'Embedded & AI Tooling',
    badge: 'Diagnostics & AI',
    impact: 'Cross-layer failure classification across driver, firmware & hardware',
    summary:
      'Diagnostic automation combining NN workload-generation tools, crash-dump parsers, and AI-assisted triage agents using Claude/Codex.',
    architecture: [
      'Correlates call stacks, register/memory state, firmware traces, host logs, and accelerator telemetry',
      'Automated failure classification, log/trace classification, and cross-layer root-cause isolation',
      'JTAG/TRACE32 and GDB subsystem recovery workflows for hangs and memory corruption',
    ],
    stack: ['Python', 'JTAG / TRACE32', 'GDB', 'AI Triage Agents', 'Claude / Codex'],
    image: '/images/nsp-firmware-qemu.svg',
  },
  {
    slug: 'nxp-imx8mm-immersiv3d-jailhouse',
    company: 'Picustech / NXP',
    title: 'NXP i.MX8MM Immersiv3D Audio, Jailhouse & OP-TEE BSP',
    category: 'Embedded & AI Tooling',
    badge: 'NXP Embedded BSP',
    impact: 'Cut i.MX boot time by ~30% with RTOS/Linux hypervisor coexistence',
    summary:
      'Low-latency Dolby/DTS/Fraunhofer audio on LK kernel, Jailhouse static hypervisor (M4 + A72), V4L2/ALSA camera/display drivers, and OP-TEE secure OS.',
    architecture: [
      'Immersiv3D audio on LK kernel + Jailhouse static hypervisor with a virtual Linux sound driver accessing M4 RTOS audio',
      'Linux/QNX BSP, U-Boot, device trees, custom Yocto layers, SDMA scripts, and SPI/I2C/UART bring-up',
      'MIPI-CSI/DSI & audio codec drivers (V4L2/ALSA/GStreamer) and OP-TEE Linux ↔ TEE secure-world integration',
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
    tags: ['C', 'Linux Kernel', 'Device Model', 'Makefile'],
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
    tags: ['C', 'Systems Design', 'Modular API'],
  },
  {
    id: 3,
    name: 'SanjaySuthar-ECE.github.io',
    description:
      'This interactive static systems portfolio built with Astro, React Islands, and Tailwind CSS—hosted free on GitHub Pages.',
    html_url: 'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io',
    language: 'TypeScript',
    stargazers_count: 0,
    pushed_at: '2026-11-29T18:13:00Z',
    highlights: [
      'Interactive Systems Console (⌘K), Architecture Explorer & Printable Resume',
      'Automated CI/CD deployment via GitHub Actions',
    ],
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS'],
  },
];
