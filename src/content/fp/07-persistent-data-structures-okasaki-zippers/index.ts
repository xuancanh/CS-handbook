import type { Module } from '@/types/content';
import { structuralSharingAndOkasakiTopic } from './structuralSharingAndOkasaki';
import { zippersFingerTreesRopesTopic } from './zippersFingerTreesRopes';

export const fpModule07OkasakiZippers: Module = {
  id: '07-persistent-data-structures-okasaki-zippers',
  number: 7,
  title: 'Persistent Data Structures, Okasaki & Zippers',
  subtitle:
    'Structural sharing, path copying, Okasaki\'s Banker\'s Queue and memoized lazy amortization, Huet Zippers for O(1) cursor edits, and 2-3 Finger Trees/Ropes in modern editors.',
  prerequisites:
    'Chapters 1–6 (Algebraic Data Types, Recursion, Laziness/Thunks, and Big-O Analysis).',
  status: 'ready',
  topics: [structuralSharingAndOkasakiTopic, zippersFingerTreesRopesTopic],
};
