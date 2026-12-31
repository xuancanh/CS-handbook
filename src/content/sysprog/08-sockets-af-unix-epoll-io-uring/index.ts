import type { Module } from '@/types/content';
import { socketsAndAfUnixTopic } from './socketsAndAfUnix';
import { multiplexingAndIoUringTopic } from './multiplexingAndIoUring';

export const sysprogModule08SocketsEpollUring: Module = {
  id: '08-sockets-af-unix-epoll-io-uring',
  number: 8,
  title: 'Network Sockets, AF_UNIX/SCM_RIGHTS & Scalable I/O Multiplexing',
  subtitle:
    'Dual-stack getaddrinfo & Happy Eyeballs, SYN/accept queues, SO_REUSEPORT & TCP_NODELAY vs Nagle+Delayed-ACK stalls, AF_UNIX SO_PEERCRED & SCM_RIGHTS FD passing, O_NONBLOCK state machines, select/poll/epoll LT/ET/ONESHOT/kqueue, and io_uring (liburing) SQ/CQ rings.',
  prerequisites:
    'Chapters 4–7 (3-level FD tables, signals, non-blocking I/O basics, and pthreads).',
  status: 'ready',
  topics: [socketsAndAfUnixTopic, multiplexingAndIoUringTopic],
};
