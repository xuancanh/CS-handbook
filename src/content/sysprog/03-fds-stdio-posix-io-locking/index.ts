import type { Module } from '@/types/content';
import { fdsAndStdioBufferingTopic } from './fdsAndStdioBuffering';
import { posixIoShortCountsAndDirsTopic } from './posixIoShortCountsAndDirs';
import { advisoryFileLockingLabTopic } from './advisoryFileLockingLab';

export const sysprogModule03FdsPosixIo: Module = {
  id: '03-fds-stdio-posix-io-locking',
  number: 3,
  title: 'File Descriptors, Buffered stdio vs. POSIX I/O, Directories & File Locking',
  subtitle:
    'Kernel FD tables + Open File Descriptions vs. userspace FILE* buffering (_IOFBF/_IOLBF/_IONBF & fork() double-flush corruption), short counts (EINTR, read_exact/write_all), lock-free pread/pwrite, vectored readv/writev, openat/openat2 TOCTOU defense, and advisory locking (flock, fcntl F_SETLK close-hazard, F_OFD_SETLK).',
  prerequisites:
    'Chapters 1–2 (Userspace Memory, Syscalls & Dynamic Linking).',
  status: 'ready',
  topics: [
    fdsAndStdioBufferingTopic,
    posixIoShortCountsAndDirsTopic,
    advisoryFileLockingLabTopic,
  ],
};
