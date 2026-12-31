import type { Module } from '@/types/content';
import { nvmeQueuesAndProtocolTopic } from './nvmeQueuesAndProtocol';
import { znsAndFdpPlacementTopic } from './znsAndFdpPlacement';
import { nvmeofAndSpdkTopic } from './nvmeofAndSpdk';

export const storageModule04NvmeZnsSpdk: Module = {
  id: '04-nvme-zns-fdp-nvmeof-spdk',
  number: 4,
  title: 'Modern Block Protocols & Fabrics (NVMe, ZNS, FDP, NVMe-oF, SPDK)',
  subtitle:
    'Why AHCI collapsed vs. NVMe multi-queue PCIe Gen4/Gen5/Gen6, 64B SQE/16B CQE & PRP/SGL rings, Zoned Namespaces (ZNS) & Flexible Data Placement (FDP) cutting WA → ~1.0, NVMe-oF (RoCEv2 vs. NVMe/TCP), and SPDK polled-mode drivers.',
  prerequisites:
    'Chapter 3 (NAND Flash Physics, FTL Mapping, Garbage Collection & Write Amplification).',
  status: 'ready',
  topics: [
    nvmeQueuesAndProtocolTopic,
    znsAndFdpPlacementTopic,
    nvmeofAndSpdkTopic,
  ],
};
