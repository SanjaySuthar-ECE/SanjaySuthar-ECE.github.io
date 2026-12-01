export interface CourseSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface CourseDiagram {
  title: string;
  steps: {
    label: string;
    detail: string;
  }[];
}

export interface CourseCodeSnippet {
  filename: string;
  language: string;
  caption?: string;
  code: string;
}

export interface CourseImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CourseLesson {
  id: string;
  number: string;
  title: string;
  duration: string;
  sourceFile: string;
  sourceFileUrl: string;
  conceptSummary: string;
  image: CourseImage;
  diagram?: CourseDiagram;
  sections: CourseSection[];
  codeSnippet?: CourseCodeSnippet;
  keyTakeaways: string[];
}

export interface CourseModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  repoFolder: string;
  lessons: CourseLesson[];
}

export interface RepoCourse {
  slug: string;
  repoName: string;
  repoUrl: string;
  branch: string;
  language: string;
  level: string;
  estimatedTime: string;
  coverImage: string;
  coverAlt: string;
  title: string;
  subtitle: string;
  overview: string;
  prerequisites: string[];
  learningOutcomes: string[];
  modules: CourseModule[];
}

export const REPO_COURSES: Record<string, RepoCourse> = {
  'linux-kernel-lab': {
    slug: 'linux-kernel-lab',
    repoName: 'linux-kernel-lab',
    repoUrl: 'https://github.com/SanjaySuthar-ECE/linux-kernel-lab',
    branch: 'master',
    language: 'C / Linux Kernel',
    level: 'Foundational → Intermediate',
    estimatedTime: '3 Modules • 6 Lessons',
    coverImage: '/images/courses/lkl-arm-boot.svg',
    coverAlt: 'ARM64 Boot Sequence & Linux Kernel Handoff Diagram',
    title: 'Linux Kernel Engineering Lab',
    subtitle:
      'From ARM64 bootloader handoff and loadable kernel modules to the Linux Device Model and sysfs.',
    overview:
      'This course turns the linux-kernel-lab repository into a structured walkthrough. Instead of jumping straight into confusing driver boilerplate, it walks step by step from power-on in BootROM/U-Boot to writing your first kernel module and understanding how Linux matches hardware devices with drivers.',
    prerequisites: [
      'Basic comfort reading C code (pointers, structs, header files)',
      'Familiarity with Linux terminal commands (lsmod, insmod, dmesg, make)',
    ],
    learningOutcomes: [
      'Trace how U-Boot prepares ARM64 CPU registers and the Device Tree before starting Linux',
      'Understand the boundary between User Space (EL0) and Kernel Space (EL1)',
      'Build, load, inspect, and unload a minimal Loadable Kernel Module (.ko)',
      'Explain how kobject, kset, ktype, and bus_type->match() power /sys and driver probing',
    ],
    modules: [
      {
        id: 'phase-0-boot',
        number: 'Module 01',
        title: 'Hardware Boot Sequence & ARM64 Handoff',
        summary: 'How the CPU boots firmware, configures memory, and hands control safely to Linux.',
        repoFolder: '00_Basics/00_Hardware_Boot_Sequence.md',
        lessons: [
          {
            id: 'arm-boot-flow',
            number: '01',
            title: 'The ARM Boot Flow: Power-On to Linux',
            duration: '8 min read',
            sourceFile: '00_Basics/00_Hardware_Boot_Sequence.md',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/00_Basics/00_Hardware_Boot_Sequence.md',
            conceptSummary:
              'Before a single line of Linux driver code can run, hardware firmware and bootloaders have to turn on clocks, initialize RAM, load images from storage, and jump into the kernel.',
            image: {
              src: '/images/courses/lkl-arm-boot.svg',
              alt: 'ARM64 multi-stage boot chain from BootROM through SPL and U-Boot to Linux Kernel',
              caption: 'Figure 1.1 — Multi-stage ARM64 boot chain from BootROM silicon to Linux kernel entry',
            },
            diagram: {
              title: 'Step-by-Step ARM64 Boot Chain',
              steps: [
                {
                  label: '1. Power-On -> BootROM (Silicon)',
                  detail: 'Hardwired silicon code starts first, initializes minimal clocks, and reads SPL from flash/SD.',
                },
                {
                  label: '2. SPL / TF-A (On-Chip SRAM)',
                  detail: 'Runs in tiny internal SRAM and initializes main external DDR RAM so large software can fit.',
                },
                {
                  label: '3. Full U-Boot (DDR RAM)',
                  detail: 'Brings up MMC, Network, or PCIe and loads Kernel Image, Initramfs, and Device Tree (DTB) into DDR.',
                },
                {
                  label: '4. booti -> Linux Kernel',
                  detail: 'U-Boot patches boot arguments and jumps into the Linux kernel entry point.',
                },
              ],
            },
            sections: [
              {
                heading: 'Why there are multiple bootloader stages',
                body: 'When a chip first powers on, main external DDR memory is not ready yet. The chip only has a small internal BootROM and tiny fast SRAM, so boot happens in stages—each stage bringing up more memory and storage before loading the next stage.',
                bullets: [
                  'BootROM runs straight out of read-only silicon memory.',
                  'SPL (Secondary Program Loader) / TF-A trains DDR memory controllers.',
                  'Full U-Boot runs inside DDR RAM and fetches the Linux kernel image and Device Tree.',
                ],
              },
            ],
            keyTakeaways: [
              'Boot happens in progressive stages because external DDR RAM starts uninitialized.',
              'U-Boot is responsible for loading the kernel image, initramfs, and Device Tree into memory before booting.',
            ],
          },
          {
            id: 'arm64-abi-dtb',
            number: '02',
            title: 'ARM64 Boot ABI, Device Tree (DTB) & booti',
            duration: '10 min read',
            sourceFile: '00_Basics/00_Hardware_Boot_Sequence.md',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/00_Basics/00_Hardware_Boot_Sequence.md',
            conceptSummary:
              'Unlike x86 PCs where buses like PCIe can be scanned automatically, ARM chips rely on the Device Tree (DTB) passed in register x0 so Linux knows what hardware exists.',
            image: {
              src: '/images/courses/lkl-arm64-abi.svg',
              alt: 'ARM64 register contract x0 holding DTB physical address and U-Boot booti sequence',
              caption: 'Figure 1.2 — ARM64 register contract (x0 = DTB) and /chosen bootargs handoff',
            },
            sections: [
              {
                heading: 'The strict register contract (ARM64 ABI)',
                body: 'U-Boot cannot jump into Linux randomly. Before branching to the kernel entry point via booti <kernel_addr> <initramfs_addr> <dtb_addr>, it must satisfy an exact CPU state:',
                bullets: [
                  'Register x0 holds the physical RAM address of the Device Tree Blob (DTB).',
                  'Registers x1, x2, and x3 must be set to 0.',
                  'CPU enters in EL2 (hypervisor capable) or EL1 (kernel), with MMU and Data Cache turned OFF.',
                ],
              },
              {
                heading: 'How U-Boot passes kernel boot arguments',
                body: 'When you configure bootargs (for example console=ttyS0,115200 root=/dev/mmcblk1p2 rw), U-Boot edits the DTB in RAM right before booting, inserting that string into the /chosen node so the kernel reads its command line automatically.',
              },
            ],
            codeSnippet: {
              filename: 'U-Boot Console Handoff Commands',
              language: 'bash',
              caption: 'Setting kernel boot arguments and launching an ARM64 kernel image with initramfs and DTB',
              code: `setenv bootargs "console=ttyS0,115200 root=/dev/mmcblk1p2 rw"\nbooti <kernel_addr> <initramfs_addr> <dtb_addr>`,
            },
            keyTakeaways: [
              'ARM MMIO peripherals (UART, I2C, SPI, GPIO) are non-discoverable, so Linux reads them from the DTB.',
              'U-Boot injects bootargs into the DTB /chosen node and points x0 at the DTB physical address.',
            ],
          },
        ],
      },
      {
        id: 'phase-1-modules',
        number: 'Module 02',
        title: 'Kernel Foundations & Loadable Modules',
        summary: 'Understand privilege levels, syscalls, and how to compile & load your first .ko driver.',
        repoFolder: '00_Basics/',
        lessons: [
          {
            id: 'user-vs-kernel',
            number: '03',
            title: 'User Space (EL0) vs. Kernel Space (EL1)',
            duration: '8 min read',
            sourceFile: '00_Basics/01_Intro_and_Modules.md',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/00_Basics/01_Intro_and_Modules.md',
            conceptSummary:
              'CPU hardware enforces strict privilege separation so buggy user apps crash cleanly without taking down the entire machine.',
            image: {
              src: '/images/courses/lkl-el0-el1-syscall.svg',
              alt: 'Privilege escalation path from User Space EL0 via SVC syscall into Kernel Space EL1',
              caption: 'Figure 2.1 — Crossing from User Space (EL0) into Kernel Space (EL1) via SVC/syscall',
            },
            diagram: {
              title: 'How a User App Crosses into the Kernel',
              steps: [
                {
                  label: '1. User Application (EL0)',
                  detail: 'App calls standard C library function such as printf("Hello").',
                },
                {
                  label: '2. C Library (glibc)',
                  detail: 'Prepares arguments and executes hardware exception instruction (SVC on ARM / syscall on x86).',
                },
                {
                  label: '3. CPU Exception Vector',
                  detail: 'Hardware switches CPU privilege mode safely from EL0 (User) to EL1 (Kernel).',
                },
                {
                  label: '4. Kernel Space (EL1)',
                  detail: 'Executes sys_write(), performs hardware work, and safely returns to EL0.',
                },
              ],
            },
            sections: [
              {
                heading: 'Monolithic Linux vs. Microkernels like QNX',
                body: 'Linux runs the scheduler, memory manager, filesystem, and device drivers inside one shared EL1 kernel address space for maximum speed. By contrast, microkernels such as QNX isolate drivers in user space and communicate via IPC for safety.',
              },
              {
                heading: 'Three hard rules of kernel C programming',
                body: 'Writing kernel code differs completely from writing a standard user application:',
                bullets: [
                  'No main(): modules register init and exit callbacks triggered on load/unload.',
                  'No glibc: printf() and malloc() do not exist—use kernel APIs such as printk() and kmalloc().',
                  'No floating point: the kernel avoids saving FPU registers on context switches for speed.',
                ],
              },
            ],
            keyTakeaways: [
              'Apps never jump directly into kernel functions; they cross via SVC/syscall exceptions.',
              'A crash in EL0 kills one process; a crash in EL1 causes a Kernel Panic.',
            ],
          },
          {
            id: 'hello-ko-module',
            number: '04',
            title: 'Writing, Building & Loading hello.ko',
            duration: '10 min read',
            sourceFile: '00_Basics/src/hello.c',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/00_Basics/src/hello.c',
            conceptSummary:
              'Loadable Kernel Modules (.ko) let you insert drivers and experiments into a running Linux kernel dynamically without rebooting.',
            image: {
              src: '/images/courses/lkl-ko-lifecycle.svg',
              alt: 'Kbuild compilation and runtime lifecycle of hello.ko via insmod, dmesg, and rmmod',
              caption: 'Figure 2.2 — Building hello.ko with Kbuild and inserting it dynamically via sys_init_module()',
            },
            sections: [
              {
                heading: 'How Kbuild compiles out-of-tree modules',
                body: 'Instead of invoking gcc manually with hundreds of flags, the local Makefile hands control to the kernel build system (Kbuild) under /lib/modules/$(uname -r)/build and points M=$(PWD) back to your source folder.',
                bullets: [
                  'insmod hello.ko invokes sys_init_module to link your code into kernel memory and run hello_init().',
                  'dmesg reads the kernel ring buffer where printk(KERN_INFO ...) writes logs.',
                  'rmmod hello runs hello_exit() cleanly before freeing module memory.',
                ],
              },
            ],
            codeSnippet: {
              filename: '00_Basics/src/hello.c & Makefile',
              language: 'c',
              caption: 'Actual kernel module and Kbuild Makefile from linux-kernel-lab',
              code: `#include <linux/init.h>\n#include <linux/module.h>\n#include <linux/kernel.h>\n\nMODULE_LICENSE("GPL");\nMODULE_AUTHOR("Sanjay Suthar");\nMODULE_DESCRIPTION("A simple Hello World Kernel Module");\n\nstatic int __init hello_init(void)\n{\n    printk(KERN_INFO "Sanjay's Lab: Hello, Kernel World! Modules are working.\\n");\n    return 0;\n}\n\nstatic void __exit hello_exit(void)\n{\n    printk(KERN_INFO "Sanjay's Lab: Goodbye, Kernel World! Module removed.\\n");\n}\n\nmodule_init(hello_init);\nmodule_exit(hello_exit);\n\n/* --- Makefile ---\n * obj-m += hello.o\n * KDIR = /lib/modules/$(shell uname -r)/build\n * all:\n *\tmake -C $(KDIR) M=$(PWD) modules\n */`,
            },
            keyTakeaways: [
              'MODULE_LICENSE("GPL") is required to avoid tainting the kernel and to access GPL-exported symbols.',
              'Kbuild handles architecture flags and kernel header wiring via make -C $(KDIR) M=$(PWD) modules.',
            ],
          },
        ],
      },
      {
        id: 'phase-2-ldm',
        number: 'Module 03',
        title: 'The Linux Device Model (LDM) & Sysfs',
        summary: 'How Linux tracks hardware hierarchies, exposes /sys attributes, and matches devices to drivers.',
        repoFolder: '01_Linux_Device_Model/README.md',
        lessons: [
          {
            id: 'kobject-kset-ktype',
            number: '05',
            title: 'Kobject Hierarchy, Kset Containers & Sysfs',
            duration: '9 min read',
            sourceFile: '01_Linux_Device_Model/README.md',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/01_Linux_Device_Model/README.md',
            conceptSummary:
              'Even though Linux is written in C, the Linux Device Model uses an object-oriented tree (kobject, kset, and ktype) to manage power order, hotplugging, and export hardware cleanly to /sys.',
            image: {
              src: '/images/courses/lkl-kobject-sysfs.svg',
              alt: '3.1 The Kobject hierarchy tree: Root /sys branching into bus/ kset (pci/, usb/), class/ kset, and devices/ kset (soc0/ -> pcie-controller/ -> nvme0/)',
              caption: '3. Architecture Diagrams — 3.1 The Kobject hierarchy (/sys tree)',
            },
            diagram: {
              title: '3.1 The Kobject Hierarchy Tree Paths',
              steps: [
                {
                  label: 'Root /sys -> bus/ kset',
                  detail: 'Contains bus ksets such as pci/ and usb/ organizing every bus type.',
                },
                {
                  label: 'Root /sys -> class/ kset',
                  detail: 'Groups logical device classes like block/ or net/ regardless of physical bus.',
                },
                {
                  label: 'Root /sys -> devices/ kset',
                  detail: 'Physical topology: soc0/ kobject -> pcie-controller/ kobject -> nvme0/ kobject.',
                },
                {
                  label: 'Safe Power Management Order',
                  detail: 'Kernel traverses child nvme0/ before suspending parent pcie-controller/ controller.',
                },
              ],
            },
            sections: [
              {
                heading: '1. Introduction & The "Why"',
                body: 'Before the 2.6 kernel, Linux had no unified way to represent hardware dependencies—so power management risked suspending a PCIe controller while an NVMe drive underneath was still active. LDM provides one unified hardware tree for power sequencing, dynamic hotplugging, and /sys visibility.',
              },
              {
                heading: '2. Core Building Blocks: kobject, kset, and ktype',
                body: 'At the heart of LDM are three C structures working together like an object model:',
                bullets: [
                  '2.1 kobject (Kernel Object): Base refcounted object (kref) with parent/child links. Every kobject maps to exactly one directory in /sys.',
                  '2.2 kset: A collection/container of similar kobjects (such as the block kset), which itself appears as a directory in sysfs.',
                  '2.3 ktype: Defines sysfs attributes and the release() destructor called when reference count reaches zero.',
                ],
              },
              {
                heading: '4. Sysfs: The Window into the LDM',
                body: 'Sysfs (/sys) is an in-memory virtual filesystem exposing the kobject tree directly to user space:',
                bullets: [
                  'Directories represent kobjects (e.g., /sys/bus/pci/devices/0000:01:00.0/).',
                  'Files (Attributes) trigger kernel show() on reads and store() on writes (e.g., .../vendor).',
                  'Symlinks express relationships linking devices back to bound drivers or physical PCI parents.',
                ],
              },
            ],
            keyTakeaways: [
              'Every directory inside /sys corresponds directly to an in-kernel kobject.',
              'The devices/ -> soc0/ -> pcie-controller/ -> nvme0/ hierarchy guarantees safe suspend/resume ordering.',
            ],
          },
          {
            id: 'bus-device-driver',
            number: '06',
            title: '3.2 The Bus, Device, and Driver Triangle & DTB',
            duration: '10 min read',
            sourceFile: '01_Linux_Device_Model/README.md',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/linux-kernel-lab/blob/master/01_Linux_Device_Model/README.md',
            conceptSummary:
              'Devices and drivers do not connect directly—both register with a Bus subsystem, which matches them automatically and calls driver->probe().',
            image: {
              src: '/images/courses/lkl-bus-match.svg',
              alt: '3.2 The Bus, Device, and Driver Triangle sequence diagram showing device_register, driver_register, bus_type->match, and driver->probe',
              caption: '3. Architecture Diagrams — 3.2 The Bus, Device, and Driver Triangle',
            },
            diagram: {
              title: '3.2 Sequence: How a Bus Binds Device & Driver',
              steps: [
                {
                  label: '1–2. device_register()',
                  detail: 'Hardware device (e.g., Vendor=0x8086, Dev=0x0123) registers on the Bus device list.',
                },
                {
                  label: '3–4. driver_register()',
                  detail: 'Driver (e.g., nvme.ko handling Vendor=0x8086) registers on the Bus driver list.',
                },
                {
                  label: '5. bus_type->match()',
                  detail: 'The Bus compares Device IDs or DT compatible strings and confirms a match.',
                },
                {
                  label: '6. driver->probe(device)',
                  detail: 'Bus invokes probe() so the driver maps MMIO/BARs, sets up IRQs, and allocates DMA.',
                },
              ],
            },
            sections: [
              {
                heading: '5. ARM64 Context & Device Trees',
                body: 'While x86 PCI buses self-enumerate hardware by probing configuration space, ARM SoCs (such as i.MX or Qualcomm chips) rely on non-discoverable memory-mapped (MMIO) peripherals described in a Device Tree Blob (DTB):',
                bullets: [
                  'The kernel parses the DTB at boot and converts nodes into platform_device structures.',
                  'It registers them onto platform_bus, where LDM matches platform_drivers via compatible strings.',
                ],
              },
              {
                heading: 'Up Next: Custom Virtual AI Bus Assignment',
                body: 'The next lab hands-on milestone builds a Custom Virtual AI Bus kernel module that registers dummy AI devices onto it and exposes their internal state through Sysfs attributes.',
              },
            ],
            keyTakeaways: [
              'Buses act as the matchmaker decoupling hardware descriptions from driver code.',
              'On ARM64 SoCs, DTB nodes become platform_devices matched by compatible strings.',
            ],
          },
        ],
      },
    ],
  },

  'programmable-library': {
    slug: 'programmable-library',
    repoName: 'ProgrammableLibrary',
    repoUrl: 'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary',
    branch: 'master',
    language: 'C / Systems Libraries',
    level: 'Foundational',
    estimatedTime: '3 Modules • 5 Lessons',
    coverImage: '/images/courses/plib-offsetof-math.svg',
    coverAlt: 'Intrusive C list byte-offset container recovery diagram',
    title: 'Programmable C Data Structures Library',
    subtitle:
      'Building generic, zero-dependency linked data structures in C—from pointer lists to Linux-style intrusive offsetof() containers.',
    overview:
      'Written as a reusable pure-C static library (libprogadt.a), ProgrammableLibrary explores how low-level systems code writes generic data structures without C++ templates—comparing classic void* wrapper lists against Linux-kernel-style intrusive lists.',
    prerequisites: [
      'Familiarity with C structs, pointers, and dynamic allocation (malloc/free)',
      'Basic knowledge of compiling multi-file C programs with Make',
    ],
    learningOutcomes: [
      'Package reusable C modules and headers into a cross-compiler-ready static archive (.a)',
      'Design clean opaque list APIs using void * payload pointers (slist.h)',
      'Understand Linux-style intrusive doubly linked lists (dlist.h) and how offsetof() recovers parent structs',
      'Write clean test harnesses verifying edge-case insertions, deletions, and teardown',
    ],
    modules: [
      {
        id: 'build-and-slist',
        number: 'Module 01',
        title: 'Library Packaging & Singly Linked List',
        summary: 'Structuring headers, source files, static archives, and a generic void* singly linked list.',
        repoFolder: 'include/slist.h',
        lessons: [
          {
            id: 'static-archive-makefile',
            number: '01',
            title: 'Packaging C Code into libprogadt.a',
            duration: '6 min read',
            sourceFile: 'Makefile',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary/blob/master/Makefile',
            conceptSummary:
              'Clean C libraries separate public headers (include/), private implementation (src/), test apps (App/), and cross-compiler build outputs (out/lib/).',
            image: {
              src: '/images/courses/plib-build-layout.svg',
              alt: 'Static C library packaging pipeline from include/ and src/ to libprogadt.a and testApp',
              caption: 'Figure 1.1 — Cross-compile-ready layout producing out/lib/libprogadt.a',
            },
            sections: [
              {
                heading: 'Cross-compile-ready Make design',
                body: 'By prefixing toolchain variables with $(CROSS_COMPILE) (for example CC = $(CROSS_COMPILE)gcc and AR = $(CROSS_COMPILE)ar), the exact same library compiles natively on x86 or for ARM embedded boards without editing the Makefile.',
                bullets: [
                  'ar rs libprogadt.a bundles slist.o and dlist.o into a static library archive.',
                  'Headers and compiled libraries are staged into out/include/ and out/lib/ for clean distribution.',
                ],
              },
            ],
            codeSnippet: {
              filename: 'Makefile',
              language: 'makefile',
              caption: 'Cross-compiler-friendly static library target in ProgrammableLibrary',
              code: `CC = $(CROSS_COMPILE)gcc\nAR = $(CROSS_COMPILE)ar\nCFLAGS = -g -c -Wall -Iinclude/\n\nlibprogadt.a : dir slist.o dlist.o\n\t$(AR) rs libprogadt.a slist.o dlist.o\n\tcp -r libprogadt.a out/lib/\n\tcp -r include/*.h out/include/`,
            },
            keyTakeaways: [
              'Separating include/ from src/ hides implementation details from caller code.',
              'Supporting $(CROSS_COMPILE) keeps embedded C libraries portable across ARM and x86 targets.',
            ],
          },
          {
            id: 'slist-api',
            number: '02',
            title: 'Generic Singly Linked List with void* Payloads',
            duration: '7 min read',
            sourceFile: 'include/slist.h',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary/blob/master/include/slist.h',
            conceptSummary:
              'The classic way to store arbitrary data types in C is storing a void *data pointer inside each list node.',
            image: {
              src: '/images/courses/plib-slist-memory.svg',
              alt: 'Pointer-based singly linked list memory diagram showing sll_node_t linking to void* user data',
              caption: 'Figure 1.2 — Singly linked wrapper nodes pointing outward via void *data',
            },
            sections: [
              {
                heading: 'Tradeoffs of non-intrusive void* lists',
                body: 'In slist.h, each node (sll_node_t) holds a *next pointer and a void *data pointer. Callers can insert ints, strings, or structs—at the cost of allocating one wrapper sll_node_t per element.',
              },
            ],
            codeSnippet: {
              filename: 'include/slist.h',
              language: 'c',
              caption: 'Wrapper-node singly linked list structures and core API',
              code: `typedef struct _sll_node {\n    struct _sll_node *next;\n    void *data;\n} sll_node_t;\n\ntypedef struct _slist_t {\n    sll_node_t *head;\n} slist_t;\n\nslist_t *create_new_slist(void);\nint insert_node_in_front(slist_t *slist, void *data);\nint insert_node_in_end(slist_t *slist, void *data);\nint delete_node_in_front(slist_t *slist);\nint delete_node_in_end(slist_t *slist);`,
            },
            keyTakeaways: [
              'void * makes slist_t reusable across any C data type.',
              'Return codes (0 success, -1 failure) make error checking consistent across callers.',
            ],
          },
        ],
      },
      {
        id: 'intrusive-dlist',
        number: 'Module 02',
        title: 'Intrusive Doubly Linked Lists (Kernel Pattern)',
        summary: 'Eliminating wrapper allocations by embedding link nodes directly inside application structs.',
        repoFolder: 'include/dlist.h',
        lessons: [
          {
            id: 'intrusive-vs-wrapper',
            number: '03',
            title: 'Why Intrusive Lists Beat Wrapper Allocations',
            duration: '8 min read',
            sourceFile: 'src/dlist.c',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary/blob/master/src/dlist.c',
            conceptSummary:
              'In OS kernels and embedded firmware where malloc() may fail or add overhead, structs embed a dll_node_t field directly inside themselves instead of pointing outward via void*.',
            image: {
              src: '/images/courses/plib-dlist-intrusive.svg',
              alt: 'Comparison of wrapper node memory allocation versus Linux-style intrusive dll_node_t layout',
              caption: 'Figure 2.1 — Wrapper node allocation vs. zero-allocation intrusive dll_node_t',
            },
            diagram: {
              title: 'Wrapper List vs. Intrusive List Memory Layout',
              steps: [
                {
                  label: 'Wrapper List (slist_t)',
                  detail: 'Node allocates separately in heap -> holds *next and void *data pointing to object.',
                },
                {
                  label: 'Intrusive List (dlist_t)',
                  detail: 'Struct itself contains dll_node_t { *left, *right }—zero extra heap allocation per insertion.',
                },
                {
                  label: 'O(1) Node Removal',
                  detail: 'Given a pointer to the struct/node, _remove_dll_node unlinks left/right neighbors directly.',
                },
              ],
            },
            sections: [
              {
                heading: 'Glue pointer arithmetic inside dlist.c',
                body: 'Inside src/dlist.c, helper functions _dlist_add_next() and _remove_dll_node() only manipulate left and right pointers—never touching caller payload bytes.',
              },
            ],
            keyTakeaways: [
              'Intrusive lists require zero heap allocation when adding existing structs to a list.',
              'One object can even belong to multiple lists at once by embedding multiple dll_node_t fields.',
            ],
          },
          {
            id: 'offsetof-iteration',
            number: '04',
            title: 'Recovering Parent Structs via offsetof()',
            duration: '9 min read',
            sourceFile: 'include/dlist.h',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary/blob/master/include/dlist.h',
            conceptSummary:
              'If the list only links dll_node_t fields, subtracting that field’s byte offset recovers a typed pointer to the full parent struct—just like container_of() in the Linux kernel.',
            image: {
              src: '/images/courses/plib-offsetof-math.svg',
              alt: 'Memory offset diagram showing subtraction of dll_node_t byte offset to recover struct start address',
              caption: 'Figure 2.2 — Subtracting lstptr->offset recovers the enclosing parent struct pointer',
            },
            sections: [
              {
                heading: 'How DLIST_ITERATE_BEGIN works under the hood',
                body: 'First, init_dlist(&list, offsetof(my_struct_t, glue_node)) records how many bytes into the struct the dll_node_t sits. During iteration, subtracting list->offset from (char *)_dllnode yields the exact base address of the enclosing struct.',
              },
            ],
            codeSnippet: {
              filename: 'include/dlist.h',
              language: 'c',
              caption: 'Intrusive node, byte-offset macro, and safe iteration macro',
              code: `typedef struct _dll_node {\n    struct _dll_node *left;\n    struct _dll_node *right;\n} dll_node_t;\n\ntypedef struct _dlist {\n    dll_node_t *head;\n    unsigned int offset;\n} dlist_t;\n\n#define offsetof(struct_name, field_name) \\\n    ((unsigned int)&((struct_name *)0)->field_name)\n\n#define DLIST_ITERATE_BEGIN(lstptr, struct_type, ptr) \\\n{                                                     \\\n    dll_node_t *_dllnode = NULL, *_next = NULL;       \\\n    for(_dllnode = lstptr->head; _dllnode; _dllnode = _next) { \\\n        _next = _dllnode->right;                      \\\n        ptr = (struct_type *)((char*)_dllnode - lstptr->offset);`,
            },
            keyTakeaways: [
              'Saving _next before loop body execution makes deletion during iteration safe.',
              'This exact byte-offset technique powers struct list_head throughout the Linux kernel.',
            ],
          },
        ],
      },
      {
        id: 'test-verification',
        number: 'Module 03',
        title: 'Test Harness & Memory Lifecycle',
        summary: 'Exercising insertion, boundary deletion, printing, and cleanup in testApp.c.',
        repoFolder: 'App/testApp.c',
        lessons: [
          {
            id: 'test-app-lifecycle',
            number: '05',
            title: 'Testing List Operations End-to-End in C',
            duration: '6 min read',
            sourceFile: 'App/testApp.c',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/ProgrammableLibrary/blob/master/App/testApp.c',
            conceptSummary:
              'Every C data structure needs a deterministic test driver checking normal paths, front/end boundary deletions, and full memory teardown.',
            image: {
              src: '/images/courses/plib-test-lifecycle.svg',
              alt: 'End-to-end test execution flow in App/testApp.c from create_new_slist through free_list',
              caption: 'Figure 3.1 — Deterministic insert, edge removal, and cleanup flow in App/testApp.c',
            },
            sections: [
              {
                heading: 'Walkthrough of App/testApp.c',
                body: 'testApp.c inserts an array of integers to the front, appends an element to the end, deletes both front and back nodes while printing intermediate states, and calls free_list() at exit.',
              },
            ],
            codeSnippet: {
              filename: 'App/testApp.c',
              language: 'c',
              caption: 'Integration checks exercised by testApp.c',
              code: `slist_t *list1 = create_new_slist();\nint arr[] = { 2, 5, 7, 9, 10, 11 };\nfor (int i = 0; i < (sizeof(arr)/sizeof(arr[0])); i++) {\n    if (insert_node_in_front(list1, &arr[i]) < 0) return -1;\n}\nprint_list(list1);\ninsert_node_in_end(list1, &extra);\ndelete_node_in_front(list1);\ndelete_node_in_end(list1);\nfree_list(list1);`,
            },
            keyTakeaways: [
              'Always check negative return values on embedded/systems list operations.',
              'Testing front, end, and empty-list cleanup avoids pointer corruption bugs later.',
            ],
          },
        ],
      },
    ],
  },

  'sanjaysuthar-ece-github-io': {
    slug: 'sanjaysuthar-ece-github-io',
    repoName: 'SanjaySuthar-ECE.github.io',
    repoUrl: 'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io',
    branch: 'main',
    language: 'TypeScript / Astro',
    level: 'Intermediate',
    estimatedTime: '2 Modules • 4 Lessons',
    coverImage: '/images/courses/web-astro-islands.svg',
    coverAlt: 'Static Astro site pre-rendering with selective React Islands diagram',
    title: 'Zero-Backend Systems Portfolio Architecture',
    subtitle:
      'How this portfolio combines static Astro HTML, selective React islands, interactive system explorers, and free GitHub Pages CI/CD.',
    overview:
      'This repository itself serves as an architecture blueprint for engineers who want a clean, fast, zero-cost site: keeping industry architecture stories strictly separate from public GitHub code while shipping interactive explorers without a heavy SPA backend.',
    prerequisites: [
      'Basic HTML, CSS, and TypeScript/React familiarity',
      'Interest in static site generators and GitHub Pages automation',
    ],
    learningOutcomes: [
      'Structure static Astro layouts with CSS variable tokens supporting instant Dark/Light switching',
      'Hydrate interactive React components selectively using Astro Islands (client:load)',
      'Separate proprietary company work from public GitHub course repositories cleanly',
      'Automate builds and privacy-safe printable resumes via GitHub Actions',
    ],
    modules: [
      {
        id: 'foundation-design',
        number: 'Module 01',
        title: 'Design System & Content Separation',
        summary: 'Tokens, readable typography, and clear separation between work history and open-source code.',
        repoFolder: 'src/',
        lessons: [
          {
            id: 'tokens-and-typography',
            number: '01',
            title: 'CSS Design Tokens & Precision Typography',
            duration: '6 min read',
            sourceFile: 'src/styles/global.css',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io/blob/main/src/styles/global.css',
            conceptSummary:
              'Centralizing colors into :root and html.light CSS custom properties lets every page, modal, diagram, and course view switch themes immediately without flickering.',
            image: {
              src: '/images/courses/web-tokens-layout.svg',
              alt: 'Theme token pipeline across Layout.astro, CSS custom properties, and 3-font typography',
              caption: 'Figure 1.1 — Pre-paint theme initialization and CSS custom property architecture',
            },
            sections: [
              {
                heading: 'Intentional font pairing',
                body: 'Instead of mixing noisy fonts, the system pairs Space Grotesk for clear technical headings, Inter for long-form reading, and JetBrains Mono for register labels, hardware tags, and code snippets.',
              },
            ],
            codeSnippet: {
              filename: 'src/styles/global.css',
              language: 'css',
              caption: 'Dark Obsidian and Light Mode CSS variable tokens',
              code: `:root {\n  --bg-primary: #05070b;\n  --bg-secondary: #0a0e16;\n  --text-primary: #f4f6fb;\n  --accent-cyan: #38bdf8;\n  --accent-emerald: #34d399;\n}\n\nhtml.light {\n  --bg-primary: #fafafa;\n  --bg-secondary: #ffffff;\n  --text-primary: #0b1120;\n  --accent-cyan: #0284c7;\n}`,
            },
            keyTakeaways: [
              'An inline script in Layout.astro checks localStorage before paint so light mode never flashes dark.',
              'Consistent spacing and readable font scales keep technical writing comfortable.',
            ],
          },
          {
            id: 'domain-separation',
            number: '02',
            title: 'Separating Industry Architecture from Open Source',
            duration: '6 min read',
            sourceFile: 'src/data/projects.ts',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io/blob/main/src/data/projects.ts',
            conceptSummary:
              'Systems engineers rarely open-source proprietary silicon code, so the portfolio separates industry problem-solution case studies from hands-on public GitHub repos.',
            image: {
              src: '/images/courses/web-domain-split.svg',
              alt: 'Architecture separating WORK_CASE_STUDIES from public GITHUB_PROJECTS course pages',
              caption: 'Figure 1.2 — Keeping company work separate from open-source GitHub courses',
            },
            sections: [
              {
                heading: 'NDA-safe storytelling + transparent learning',
                body: 'Industry work (Qualcomm Cloud AI & NXP i.MX) lives in WORK_CASE_STUDIES structured as Problem -> What I Built -> Result with high-level schematics, while public GitHub code lives in GITHUB_PROJECTS and maps into interactive course pages under /projects/<slug>.',
              },
            ],
            keyTakeaways: [
              'Clear separation avoids confusing proprietary work with public code.',
              'Course pages transform small learning repositories into guided educational walkthroughs.',
            ],
          },
        ],
      },
      {
        id: 'islands-and-deploy',
        number: 'Module 02',
        title: 'Interactive Islands & Automated Deployment',
        summary: 'Adding rich client interactivity and static course routes on zero-cost GitHub Pages.',
        repoFolder: 'src/pages/',
        lessons: [
          {
            id: 'astro-islands-courses',
            number: '03',
            title: 'Static Course Routing & React Islands',
            duration: '7 min read',
            sourceFile: 'src/pages/projects/[slug].astro',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io/blob/main/src/pages/projects/%5Bslug%5D.astro',
            conceptSummary:
              'Astro getStaticPaths() pre-renders every open-source course route into plain HTML at build time, while React hydrates only the interactive lesson viewer and Systems Console.',
            image: {
              src: '/images/courses/web-astro-islands.svg',
              alt: 'Build-time static route generation combined with client:load React interactive islands',
              caption: 'Figure 2.1 — Pre-rendered HTML pages with selective React Islands',
            },
            sections: [
              {
                heading: 'Why Islands fit GitHub Pages',
                body: 'GitHub Pages only serves static files. Pre-rendering /projects/linux-kernel-lab and /projects/programmable-library into static HTML means every direct URL loads instantly with full SEO metadata and zero server cost.',
              },
            ],
            keyTakeaways: [
              'Each course route compiles cleanly to static HTML under dist/projects/<slug>/index.html.',
              'Lesson completion progress persists locally in the visitor’s browser via localStorage.',
            ],
          },
          {
            id: 'github-actions-resume',
            number: '04',
            title: 'CI/CD Pipeline & Privacy-Safe Printable Resume',
            duration: '5 min read',
            sourceFile: 'src/pages/resume.astro',
            sourceFileUrl:
              'https://github.com/SanjaySuthar-ECE/SanjaySuthar-ECE.github.io/blob/main/src/pages/resume.astro',
            conceptSummary:
              'Pushing to main automatically builds and deploys the site, while a dedicated /resume route outputs a print-ready PDF via browser print CSS without exposing raw phone numbers.',
            image: {
              src: '/images/courses/web-cicd-resume.svg',
              alt: 'Automated GitHub Actions Node 24 build pipeline deploying static HTML to GitHub Pages CDN',
              caption: 'Figure 2.2 — Zero-cost static CI/CD deployment and print-ready /resume workflow',
            },
            sections: [
              {
                heading: 'Zero manual deploy steps',
                body: 'Every push to main triggers the GitHub Actions workflow using Node 24 to compile Astro and upload the static dist/ bundle to GitHub Pages.',
              },
            ],
            keyTakeaways: [
              'No database, no API keys, and no server runtime to maintain.',
              'Dedicated @media print styling formats /resume into a clean printable document.',
            ],
          },
        ],
      },
    ],
  },
};

export const COURSE_LIST: RepoCourse[] = Object.values(REPO_COURSES);
