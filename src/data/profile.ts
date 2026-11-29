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
    'Lead Systems Software Engineer with 8+ years of experience developing and validating AI accelerator and embedded compute platforms across C/C++, Linux kernel/BSP, PCIe, firmware, device drivers, and hardware diagnostics. Ownership spans pre-silicon QEMU virtual platforms through post-silicon bring-up, 192+ device scale-out, SR-IOV virtualization, and AI-assisted crash triage.',
  telemetry: [
    { label: 'EXPERIENCE', value: '8+ Yrs', detail: 'Pre-Silicon to Production' },
    { label: 'SCALE-OUT', value: '192+ GPUs/NPUs', detail: 'PCIe P2P & RoCE Fabric' },
    { label: 'SILICON GEN', value: 'AI100 / 200 / 250', detail: 'Qualcomm Cloud AI Stack' },
    { label: 'BOOT OPT', value: '~30% Faster', detail: 'NXP i.MX Linux/QNX BSP' },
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
    title: 'AI Accelerator Firmware & RTOS',
    accent: 'cyan',
    summary:
      'Low-level Hexagon/QuRT firmware, runtime-compiler-firmware contracts, DMA engines, and lock-free ARM–DSP IPC.',
    skills: [
      'C / C++',
      'Hexagon / QuRT RTOS',
      'DMA Engines & MMIO',
      'Command Processors',
      'Shared-Memory IPC',
      'MMAP / TLB & DDR Page Retirement',
      'Compiler Workload Interfaces',
      'Qualcomm Cloud AI100 / AI200 / AI250',
    ],
  },
  {
    id: 'io',
    title: 'PCIe, P2P & RDMA / RoCE Scale-Out',
    accent: 'emerald',
    summary:
      'Multi-device tensor-sliced inference over PCIe switches and NIC-agnostic GPU-Direct-Async-style KV-cache transfer.',
    skills: [
      'PCIe RC/EP & EPC/EPF',
      'PCIe Switch Fabrics & ATU',
      'BAR / MMIO & MSI Interrupts',
      'PCIe P2P & DMA Bridges',
      'RDMA / RoCEv2 (RC QPs, WQE/CQE)',
      'NCCL-Like Collectives',
      'KV-Cache Distributed Transfer',
      'RTL / PCIe HW Bug Isolation',
    ],
  },
  {
    id: 'virtualization',
    title: 'Virtualization, SMMU & Secure Boot',
    accent: 'amber',
    summary:
      'End-to-end SR-IOV PF/VF lifecycle, SMMUv3 IOVA isolation, Gunyah/KVM hypervisors, and TrustZone/MPU model security.',
    skills: [
      'SMMUv3 / IOMMU & IOVA',
      'SR-IOV PF / VF & VFLR',
      'Gunyah & KVM Hypervisors',
      'Jailhouse Static Hypervisor',
      'VirtIO & IRQ Lending',
      'ARM TrustZone & OP-TEE',
      'Secure Boot & Remoteproc',
      'MPU Secure Model Execution',
    ],
  },
  {
    id: 'kernel',
    title: 'Linux Kernel, BSP & Bring-Up',
    accent: 'cyan',
    summary:
      'Pre-silicon QEMU PCIe modeling through post-silicon Linux/QNX BSPs, device drivers, U-Boot, and Yocto.',
    skills: [
      'Linux Kernel & Device Drivers',
      'QEMU PCIe Endpoint Modeling',
      'U-Boot & Device Trees',
      'Yocto & QNX BSP',
      'SPI-NOR / MTD / EDAC / RAS',
      'V4L2 / ALSA / MIPI-CSI / DSI',
      'NXP i.MX8MM & ARMv8',
      'SDMA & Linker Scripts',
    ],
  },
  {
    id: 'debug',
    title: 'Diagnostics, Debug & AI Automation',
    accent: 'emerald',
    summary:
      'Cross-layer root-cause isolation across RTL, firmware, and kernel—supercharged with AI-assisted crash triage.',
    skills: [
      'JTAG / TRACE32',
      'GDB & Crash-Dump Analysis',
      'Register & MMIO Inspection',
      'Fault Injection & Stress Testing',
      'AI-Assisted Failure-Triage Agents',
      'Log / Trace Classification',
      'Workload Generation Tooling',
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
      'Technical lead owning production system software, pre-silicon to post-silicon bring-up, multi-device scale-out, and virtualization across Qualcomm Cloud AI100, AI200, and AI250 accelerators.',
    workstreams: [
      {
        id: 'control-data',
        title: 'AI Accelerator Control Path & Data Path',
        tags: ['AI100/200/250', 'Hexagon/QuRT', 'QEMU', 'ARM-DSP IPC'],
        bullets: [
          'Owned production system software across Cloud AI100, AI200, and AI250 from pre-silicon bring-up through validation and productization.',
          'Developed Hexagon/QuRT RTOS firmware across root/user-process domains including IRQ handling, MMAP/TLB handling, DDR ECC page retirement, and watchdog/barrier synchronization.',
          'Architected a shared-memory ARM–DSP IPC protocol with synchronized work descriptors, eliminating serialized peer-to-peer bottlenecks so all DSP workers consume metadata concurrently.',
          'Built an initial QEMU-based PCIe device simulator for AI100 and NIC models to validate host-to-device control paths and interrupt handling before silicon arrival.',
        ],
      },
      {
        id: 'scale-out',
        title: 'Multi-Device, PCIe P2P & RDMA/RoCE Scale-Out',
        tags: ['192+ Devices', 'PCIe P2P', 'RDMA/RoCE', 'KV-Cache'],
        bullets: [
          'Scaled model-agnostic, tensor-sliced inference firmware across 192+ accelerator devices over PCIe switch fabrics using DMA bridges, semaphores, and doorbell synchronization.',
          'Built an NCCL-like collective communication firmware library for high-throughput JIT workload execution across multi-device fabrics.',
          'Architected NIC-agnostic RDMA/RoCE infrastructure for GPU-Direct-Async-style accelerator-initiated KV-cache transfer, minimizing host CPU involvement.',
          'Debugged RoCE RC Queue Pairs (INIT/RTR/RTS, CQ/SQ, WQE/CQE, PSN/GID/MTU) and uncovered hardware bugs in internal IP RTL and PCIe ATU, collaborating with silicon teams on fixes.',
        ],
      },
      {
        id: 'virt-security',
        title: 'AI200 Virtualization, PCIe, SMMU & Secure Boot',
        tags: ['EPC/EPF', 'SMMUv3', 'SR-IOV', 'Gunyah', 'TrustZone'],
        bullets: [
          'Brought up the Linux PCIe endpoint stack (EPC/EPF drivers, BAR configuration) and implemented the AI200 memory-management driver with SMMUv3 IOVA mappings.',
          'Enabled SR-IOV with PF ownership in Primary VM, VF binding in Secondary VMs, VFLR recovery, dynamic device/IRQ lending, and guest VirtIO interfaces under Gunyah.',
          'Implemented ARM root-of-trust secure boot and remoteproc authenticated boot for NSP firmware, plus MPU-isolated secure model execution with encrypted weights/outputs.',
          'Built crash-dump processing and AI-assisted failure-triage tools correlating call stacks, register states, firmware traces, and telemetry across driver, firmware, and hardware.',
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
      'Owned Linux/QNX BSP bring-up, static hypervisor virtualization, multimedia audio/camera drivers, and OP-TEE security on NXP i.MX platforms.',
    workstreams: [
      {
        id: 'nxp-bsp',
        title: 'Multimedia, Hypervisor, BSP & OP-TEE Security',
        tags: ['NXP i.MX8MM', 'Jailhouse', 'OP-TEE', 'Yocto', 'V4L2/ALSA'],
        bullets: [
          'Developed low-latency NXP Immersiv3D audio frameworks on LK kernel (i.MX8MM) integrating Dolby, DTS, and Fraunhofer codecs for smart soundbars.',
          'Integrated Jailhouse static hypervisor for Cortex-M4 (RTOS) and Cortex-A72 (Linux) coexistence with a virtual Linux sound driver layer.',
          'Owned Linux/QNX BSP, U-Boot, device trees, Yocto layers, SPI/I2C/UART bring-up, and SDMA scripts—reducing overall boot time by ~30%.',
          'Developed MIPI-CSI, MIPI-DSI, and audio codec drivers (V4L2/ALSA) and integrated OP-TEE secure OS with secure-world Linux ↔ TEE communication.',
        ],
      },
    ],
  },
];
