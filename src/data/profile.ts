export interface SkillDomain {
  id: string;
  title: string;
  accent: 'cyan' | 'emerald' | 'amber';
  summary: string;
  skills: string[];
}

export interface Workstream {
  id: string;
  title: string;
  tags: string[];
  links?: { label: string; url: string }[];
  bullets: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  progression?: string[];
  summary: string;
  workstreams: Workstream[];
}

export const PROFILE = {
  name: 'Sanjay Suthar',
  initials: 'SS',
  title: 'Lead Systems Software Engineer',
  subtitle: 'AI Accelerator Firmware • PCIe • RDMA/RoCE • Virtualization & Linux Kernel',
  location: 'Bangalore, India',
  email: 'sanjaysuthar661996@gmail.com',
  githubUsername: 'SanjaySuthar-ECE',
  githubUrl: 'https://github.com/SanjaySuthar-ECE',
  linkedinUrl: 'https://www.linkedin.com/in/sanjays-4401b7aa',
  resumeUrl: '/resume',
  summary:
    'Lead Systems Software Engineer with 8+ years of experience developing and validating AI accelerator and embedded compute platforms across C/C++, Linux kernel/BSP, PCIe, firmware, device drivers, and hardware diagnostics. Ownership spans pre-silicon virtual platforms through post-silicon bring-up, hardware feature validation, stress/fault testing, crash-dump tooling, and cross-layer root-cause analysis.',
  telemetry: [
    { label: 'EXPERIENCE', value: '8+ Years', detail: 'Pre-Silicon to Productization' },
    { label: 'PCIe SCALE-OUT', value: '192+ Devices', detail: 'Tensor-Sliced PCIe Fabric' },
    { label: 'CLOUD AI GEN', value: 'AI100 / 200 / 250', detail: 'Qualcomm Accelerator Stack' },
    { label: 'BSP BOOT OPT', value: '~30% Faster', detail: 'NXP i.MX Linux/QNX Bring-Up' },
  ],
  education: {
    degree: 'Bachelor of Engineering — Electronics & Communication',
    institution: 'Gujarat Technological University, Surat',
    gpa: '8.75 / 10',
  },
  certifications: [
    'PCIe Architecture & Protocol',
    'ARM TrustZone Security & Virtualization',
    'Linux System Programming (Advanced)',
    'Build Your Own RTOS (ARM)',
    'FreeRTOS from Ground Up (ARM)',
    'CUDA Optimization & GPU Computing Fundamentals',
  ],
};

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'firmware',
    title: 'Systems Software & AI Accelerator Firmware',
    accent: 'cyan',
    summary:
      'Hexagon/QuRT RTOS firmware, runtime-compiler-firmware contracts, DMA engines, MMIO, and ARM–DSP shared-memory IPC.',
    skills: [
      'C / C++',
      'Hexagon / QuRT RTOS',
      'DMA Engines & MMIO',
      'Command Processors',
      'Shared-Memory IPC',
      'MMAP / TLB & DDR Page Retirement',
      'Compiler & Runtime Interfaces',
      'Qualcomm Cloud AI100 / AI200 / AI250',
    ],
  },
  {
    id: 'io',
    title: 'PCIe, P2P & RDMA / RoCE Scale-Out',
    accent: 'emerald',
    summary:
      'PCIe RC/EP, EPC/EPF, switch fabrics, NCCL-like collective firmware, and NIC-agnostic RDMA/RoCE KV-cache scale-out.',
    skills: [
      'PCIe RC/EP & EPC/EPF',
      'PCIe Switch Fabrics & ATU',
      'BAR / MMIO & MSI Interrupts',
      'PCIe P2P & DMA Bridges',
      'RDMA / RoCE (RC QPs, WQE/CQE)',
      'NCCL-Like Collectives',
      'GPU-Direct-Async-Style KV-Cache',
      'RTL & PCIe ATU HW Bug Isolation',
    ],
  },
  {
    id: 'virtualization',
    title: 'Virtualization, SMMU & Secure Boot',
    accent: 'amber',
    summary:
      'SMMUv3 IOVA mappings, SR-IOV PF/VF lending, VFLR recovery, Gunyah/KVM/Jailhouse hypervisors, and TrustZone/MPU security.',
    skills: [
      'SMMUv3 / IOMMU & IOVA',
      'SR-IOV PF / VF & VFLR',
      'Gunyah & KVM Hypervisors',
      'Jailhouse Static Hypervisor',
      'VirtIO & IRQ Lending',
      'ARM Root-of-Trust & Remoteproc',
      'MPU Secure Model Execution',
      'ARM TrustZone & OP-TEE',
    ],
  },
  {
    id: 'kernel',
    title: 'Linux Kernel, Boot, BSP & Pre-Silicon',
    accent: 'cyan',
    summary:
      'QEMU PCIe endpoint modeling, Linux/QNX BSPs, U-Boot, device trees, Yocto, and kernel drivers across storage, RAS, and media.',
    skills: [
      'Linux Kernel & Device Drivers',
      'QEMU PCIe Endpoint Modeling',
      'U-Boot & Device Trees',
      'Linux / QNX BSP & Yocto',
      'SPI-NOR / MTD / EDAC / RAS',
      'V4L2 / ALSA / MIPI-CSI / DSI',
      'NXP i.MX8MM & ARMv8',
      'SDMA Scripts & Linker Scripts',
    ],
  },
  {
    id: 'debug',
    title: 'Debug, Diagnostics & AI-Assisted Tooling',
    accent: 'emerald',
    summary:
      'Cross-layer root-cause isolation using JTAG/TRACE32, GDB, crash dumps, workload generators, and AI-assisted failure triage.',
    skills: [
      'JTAG / TRACE32 & GDB',
      'Crash-Dump & Register Analysis',
      'Fault Injection & Stress Testing',
      'NN Workload-Generation Tools',
      'AI-Assisted Failure-Triage Agents',
      'Log / Trace Classification',
      'Cross-Layer Root-Cause Isolation',
      'Claude / Codex Debug Automation',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Qualcomm India Pvt. Ltd.',
    role: 'Lead Engineer, Senior — Systems & AI Accelerator Software',
    period: 'Feb 2021 – Present',
    location: 'Bangalore, India',
    progression: [
      'Engineer (Feb 2021 – Dec 2022)',
      'Senior Engineer (Dec 2022 – Dec 2024)',
      'Lead Engineer, Senior (Dec 2024 – Present)',
    ],
    summary:
      'Owned production system software across Qualcomm Cloud AI100, AI200, and AI250—partnering with architecture, hardware, RTL, driver, firmware, and validation teams from pre-silicon bring-up through productization.',
    workstreams: [
      {
        id: 'control-data',
        title: 'AI Accelerator Control Path, NSP Firmware & Pre-Silicon',
        tags: ['AI100 / AI200 / AI250', 'Hexagon / QuRT', 'ARM–DSP IPC', 'QEMU'],
        links: [
          {
            label: 'Qualcomm Cloud AI SDK',
            url: 'https://www.qualcomm.com/developer/software/cloud-ai-sdk',
          },
        ],
        bullets: [
          'Developed low-level Hexagon/QuRT firmware across Neural Signal Processor (NSP) root and user-process domains, including IRQ handling, memory-mapping APIs, execution-state management, and resource access.',
          'Implemented MMAP/TLB handling, DDR ECC page-retirement flows, bad-page avoidance, address translation, multi-threaded command processors, watchdogs, and barrier synchronization.',
          'Built compiler-driven DMA data paths and runtime-to-firmware control interfaces for neural network load, resource setup, activation, cleanup, and error propagation.',
          'Designed a shared-memory ARM–DSP IPC protocol with synchronized work descriptors and notification points, eliminating serialized peer-to-peer communication paths.',
          'Built an initial QEMU-based PCIe device simulator for AI100 and NIC models to validate host-to-device control paths, register programming, command submission, and interrupts pre-silicon.',
        ],
      },
      {
        id: 'scale-out',
        title: 'Multi-Device, PCIe P2P & RDMA/RoCE Scale-Out',
        tags: ['192+ Devices', 'PCIe Switch P2P', 'NCCL-Like Collectives', 'RDMA / RoCE'],
        bullets: [
          'Designed model-agnostic tensor-sliced inference firmware across PCIe switch fabrics (PCIe P2P/DMA, DMA-bridge programming, semaphores, doorbells, push/pull models), scaling to 192+ accelerator devices for billion-parameter models.',
          'Built an NCCL-like firmware collective library for high-throughput collective data movement, synchronization, and JIT workload execution over the multi-device fabric.',
          'Built NIC-agnostic RDMA/RoCE infrastructure for GPU-Direct-Async-style, accelerator-initiated KV-cache transfer between distributed inference stages, minimizing host involvement.',
          'Debugged RoCE RC Queue Pair creation and INIT/RTR/RTS transitions, CQ/SQ setup, WQE posting, CQE parsing, doorbells, producer/consumer indices, PSN/GID/MTU, and completion stalls.',
          'Developed PCIe P2P and RoCE stress/performance workloads; uncovered hardware bugs in internal IP RTL and PCIe ATU and collaborated with silicon teams to validate fixes.',
        ],
      },
      {
        id: 'virt-security',
        title: 'AI200 Virtualization, PCIe EP, SMMUv3, Security & Triage',
        tags: ['EPC / EPF', 'SMMUv3', 'SR-IOV', 'Gunyah', 'TrustZone / MPU'],
        links: [
          {
            label: 'Gunyah Hypervisor',
            url: 'https://github.com/quic/gunyah-hypervisor',
          },
        ],
        bullets: [
          'Brought up the AI200 Linux PCIe endpoint stack (EPC/EPF drivers, device enumeration, BAR/resource config) and implemented the AI200 memory-management driver with SMMUv3 IOVA/DMA mappings.',
          'Enabled SR-IOV with PF in Primary VM and VF probing in Secondary VMs, VFLR recovery, dynamic PVM-to-SVM device/IRQ lending, and guest VirtIO interfaces under Gunyah.',
          'Developed PCIe DMA bridge, SPI-NOR flash, MTD, EDAC, and RAS kernel drivers; isolated PCIe/DMA/SMMU faults and hangs via register/MMIO inspection, crash dumps, GDB, and JTAG/TRACE32.',
          'Implemented AI200 secure boot (ARM Root-of-Trust + authenticated remoteproc NSP boot) and MPU-isolated secure model execution with on-device weight decryption and output re-encryption.',
          'Built crash-dump processing and AI-assisted triage tools correlating call stacks, register state, firmware traces, logs, and telemetry; led cross-team architecture/root-cause reviews and mentored engineers.',
        ],
      },
    ],
  },
  {
    company: 'Picustech Software (NXP Semiconductor)',
    role: 'Embedded Software Engineer',
    period: 'Jun 2018 – Feb 2021',
    location: 'Surat, India',
    summary:
      'Owned Linux/QNX BSP bring-up, Jailhouse static hypervisor virtualization, Immersiv3D multimedia frameworks, peripheral/camera/audio drivers, and OP-TEE security on NXP i.MX platforms.',
    workstreams: [
      {
        id: 'nxp-multimedia-virt',
        title: 'Multimedia Audio, Jailhouse Virtualization & Camera/Display Drivers',
        tags: ['i.MX8MM', 'Immersiv3D', 'Jailhouse', 'V4L2 / ALSA', 'GStreamer'],
        bullets: [
          'Developed low-latency NXP Immersiv3D audio frameworks using LK kernel on NXP i.MX8MM, integrating Dolby, DTS, and Fraunhofer codecs for smart soundbars.',
          'Integrated Jailhouse static hypervisor enabling Cortex-M4 (RTOS) and Cortex-A72 (Linux) coexistence and developed a virtual sound driver layer for Linux to access RTOS audio services.',
          'Developed MIPI-CSI camera, MIPI-DSI display, and audio codec drivers using Linux V4L2 and ALSA frameworks, validating pipelines with aplay and GStreamer applications.',
        ],
      },
      {
        id: 'nxp-bsp-security',
        title: 'Linux/QNX BSP Bring-Up, OP-TEE Security & Yocto/SDMA',
        tags: ['U-Boot', 'Linux / QNX BSP', 'OP-TEE', 'Yocto', 'SDMA'],
        bullets: [
          'Owned Linux/QNX BSP development, U-Boot, kernel, root filesystem, device trees, and SPI/I2C/UART peripheral bring-up on i.MX platforms—reducing boot time by ~30%.',
          'Integrated OP-TEE secure OS on a custom i.MX board, covering secure-world bring-up, TEE application development, Linux ↔ TEE communication, and secure boot enablement.',
          'Built custom Yocto layers, automated BSP builds, and authored SDMA scripts.',
        ],
      },
    ],
  },
];
