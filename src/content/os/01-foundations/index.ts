import type { Module } from '@/types/content';
import { whyOsExistsTopic } from './whyOsExists';
import { userAndKernelModeTopic } from './userAndKernelMode';
import { bigMapOfOsTopic } from './bigMapOfOs';

export const module01Foundations: Module = {
  id: '01-foundations',
  number: 1,
  title: 'Operating System Foundations',
  subtitle:
    'Start from bare hardware (CPU, RAM, Disk): why an OS exists, how User Mode vs. Kernel Mode works, and the big map of how OS subsystems connect.',
  prerequisites: 'Basic programming (variables, loops, functions) and basic computer parts.',
  status: 'ready',
  topics: [
    whyOsExistsTopic,
    userAndKernelModeTopic,
    bigMapOfOsTopic,
  ],
};
