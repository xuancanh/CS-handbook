import type { Module } from '@/types/content';
import { bufferedIoAndFramingTopic } from './bufferedIoAndFraming';
import { serializationAndEventLoopsTopic } from './serializationAndEventLoops';

export const pfModule07IoStreamsAsync: Module = {
  id: '07-buffered-io-streams-serialization-async',
  number: 7,
  title: 'Buffered I/O, Streams, Serialization & Async',
  subtitle:
    'Unbuffered syscalls vs. user-space buffering, byte streams, partial reads & newline/length-prefixed framing, JSON/binary serialization traps, single-threaded event loops & async/await without blocking, and interactive dual-mode lab.',
  prerequisites:
    'Chapters 5–6 (Memory Buffers, Module Contracts & Error Handling).',
  status: 'ready',
  topics: [
    bufferedIoAndFramingTopic,
    serializationAndEventLoopsTopic,
  ],
};
