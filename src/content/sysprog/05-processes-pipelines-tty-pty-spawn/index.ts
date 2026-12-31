import type { Module } from '@/types/content';
import { processCreationAndSpawnTopic } from './processCreationAndSpawn';
import { pipelinesAndTtyPtyTopic } from './pipelinesAndTtyPty';

export const sysprogModule05ProcessesTtySpawn: Module = {
  id: '05-processes-pipelines-tty-pty-spawn',
  number: 5,
  title: 'Process Lifecycle, Pipelines, Sessions, TTY/PTY Job Control & posix_spawn',
  subtitle:
    'Safe fork/execve/waitpid reaping, O_CLOEXEC/pipe2/dup3 FD hygiene, multi-stage shell pipeline EOF wiring, avoiding huge-heap & GPU fork() stalls with posix_spawn, sessions/PGIDs/tcsetpgrp job control, termios canonical vs. raw modes, and PTY pairs.',
  prerequisites:
    'Chapter 3 (File Descriptors, Open File Descriptions) and OS Chapter 2 (Processes & Execution).',
  status: 'ready',
  topics: [processCreationAndSpawnTopic, pipelinesAndTtyPtyTopic],
};
