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
  slug?: string;
  courseUrl?: string;
  courseLabel?: string;
  image?: string;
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
    subtitle: 'Connecting 192+ AI accelerators over PCIe switches and RDMA/RoCE',
    category: 'Scale-Out & Interconnects',
    impactMetric: '192+ Accelerators',
    problem:
      'Large AI models do not fit on a single accelerator card, and sending every transfer through the host CPU slows down multi-card inference.',
    decision:
      'I built firmware that slices models across 192+ PCIe-connected accelerators using an NCCL-style collective library, and added NIC-agnostic RDMA/RoCE transfers so accelerators move KV-cache data directly between inference stages.',
    outcome:
      'Scaled coordinated inference across 192+ accelerators and caught real hardware bugs in internal IP RTL and PCIe address translation (ATU) during stress testing.',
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
    subtitle: 'Multi-VM isolation with SR-IOV, SMMUv3, and secure boot on AI200',
    category: 'Virtualization & Security',
    impactMetric: 'PVM / SVM Isolation',
    problem:
      'Cloud servers need multiple virtual machines to share AI accelerator hardware safely—with strict memory isolation and encrypted model weights.',
    decision:
      'I brought up the Linux PCIe endpoint drivers (EPC/EPF) and SMMUv3 memory protection, set up SR-IOV PF/VF sharing under the Gunyah hypervisor, and added ARM Root-of-Trust boot with MPU-protected weight decryption.',
    outcome:
      'Enabled isolated AI inference inside Secondary VMs over VirtIO, with authenticated firmware boot and encrypted model execution backed by Linux kernel drivers.',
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
    subtitle: 'Hexagon/QuRT RTOS firmware, shared-memory IPC, QEMU simulation & AI triage',
    category: 'Firmware & Bring-Up',
    impactMetric: 'AI100 / 200 / 250',
    problem:
      'Serial worker communication slowed down DSP execution, and tracking down hangs across hardware, firmware, and Linux drivers took heavy manual debugging.',
    decision:
      'I designed a shared-memory ARM–DSP messaging protocol so all DSP workers read tasks concurrently, modeled AI100 and NIC PCIe cards in QEMU before silicon arrived, and built AI-assisted crash-dump triage tools.',
    outcome:
      'Removed IPC bottlenecks across DSP workers, verified host-to-device control before real hardware existed, and sped up root-cause analysis using automated log and crash-dump classification.',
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
    subtitle: 'Real-time 3D audio, Linux + RTOS coexistence, and faster boot on NXP i.MX8MM',
    category: 'Embedded & AI Tooling',
    impactMetric: '~30% Faster Boot',
    problem:
      'Smart audio hardware needed low-latency Dolby/DTS/Fraunhofer processing alongside a full Linux system—without adding an extra external DSP chip.',
    decision:
      'I integrated the Jailhouse static hypervisor so Cortex-M4 (RTOS) and Cortex-A72 (Linux) share the same chip cleanly, wrote a virtual Linux sound driver, and tuned U-Boot, Yocto, and OP-TEE security.',
    outcome:
      'Cut platform boot time by ~30%, shipped Immersiv3D audio with V4L2/ALSA camera and display drivers, and enabled secure-world Linux ↔ OP-TEE communication.',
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
    slug: 'linux-kernel-lab',
    courseUrl: '/projects/linux-kernel-lab',
    courseLabel: '3 Modules • 6 Lessons',
    image: '/images/courses/lkl-arm-boot.svg',
    name: 'linux-kernel-lab',
    description:
      'Hands-on Linux kernel engineering workspace covering kernel fundamentals, kobjects/sysfs, and the Linux Device Model.',
    html_url: 'https://github.com/SanjaySuthar-ECE/linux-kernel-lab',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2026-09-07T19:26:23Z',
    highlights: [
      '00_Basics & 01_Linux_Device_Model kernel module experiments',
      'Mapped as a 6-lesson interactive kernel boot & driver course',
    ],
    tags: ['C', 'Linux Kernel', 'Device Model'],
  },
  {
    id: 2,
    slug: 'programmable-library',
    courseUrl: '/projects/programmable-library',
    courseLabel: '3 Modules • 5 Lessons',
    image: '/images/courses/plib-offsetof-math.svg',
    name: 'ProgrammableLibrary',
    description:
      'Systems C project exploring a programmable, runtime-extensible library architecture with clean modular boundaries.',
    html_url: 'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary',
    language: 'C',
    stargazers_count: 0,
    pushed_at: '2020-10-10T14:27:34Z',
    highlights: [
      'Pure C singly linked & Linux-style intrusive doubly linked lists',
      'Includes step-by-step walkthrough of offsetof() container iteration',
    ],
    tags: ['C', 'Systems Design', 'Embedded'],
  },
  {
    id: 3,
    slug: 'sanjaysuthar-ece-github-io',
    courseUrl: '/projects/sanjaysuthar-ece-github-io',
    courseLabel: '2 Modules • 4 Lessons',
    image: '/images/courses/web-astro-islands.svg',
    name: 'SanjaySuthar-ECE.github.io',
    description:
      'This interactive systems portfolio built with Astro, React Islands, and Tailwind CSS—deployed automatically via GitHub Actions.',
    html_url: 'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io',
    language: 'TypeScript',
    stargazers_count: 0,
    pushed_at: '2026-11-29T18:20:00Z',
    highlights: [
      'Interactive Systems Console (⌘K), Architecture Explorer & Course Pages',
      'Zero-backend static deployment on GitHub Pages',
    ],
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind'],
  },
];
