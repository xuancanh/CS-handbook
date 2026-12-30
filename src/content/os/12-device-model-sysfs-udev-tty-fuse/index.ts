import type { Module } from '@/types/content';
import { deviceModelAndUdevTopic } from './deviceModelAndUdev';
import { ttyPtyAndLineDisciplinesTopic } from './ttyPtyAndLineDisciplines';
import { fuseAndUserspaceSubsystemsTopic } from './fuseAndUserspaceSubsystems';

export const module12DeviceModelSysfsUdevTtyFuse: Module = {
  id: '12-device-model-sysfs-udev-tty-fuse',
  number: 8,
  title: 'OS Device Model, TTY/PTY & Userspace Subsystems',
  subtitle:
    'Kernel–userspace device & subsystem boundaries: char/block/net device classes and dev_t, ACPI/DT/PCIe BAR discovery, kobject/sysfs/devtmpfs/udev Netlink hotplug, n_tty line disciplines & PTYs (docker exec -it), FUSE /dev/fuse upcalls, memory-reclaim deadlock impossibility (BDI_CAP_STRICTLIMIT), Linux 6.9+ FUSE_PASSTHROUGH, and Linux 6.14+ FUSE-over-io_uring.',
  prerequisites: 'Chapters 2–7 (Processes, Virtual Memory, Concurrency, VFS/Block Layer, and Traps/Syscalls/io_uring).',
  status: 'ready',
  topics: [
    deviceModelAndUdevTopic,
    ttyPtyAndLineDisciplinesTopic,
    fuseAndUserspaceSubsystemsTopic,
  ],
};
