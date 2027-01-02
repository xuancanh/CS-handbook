import type { Module } from '@/types/content';
import { passingAndCallStackTopic } from './passingAndCallStack';
import { scopeClosuresRecursionTopic } from './scopeClosuresRecursion';

export const pfModule03StackScopeRecursion: Module = {
  id: '03-functions-call-stack-scope-recursion',
  number: 3,
  title: 'Functions, Call Stack, Scope & Recursion',
  subtitle:
    'Pass by value vs. reference vs. sharing, call-stack frame lifecycles, stack-overflow guard pages, lexical scoping and shadowing, first-class closures & loop-capture traps, and recursion-vs-iteration trade-offs.',
  prerequisites: 'Chapters 1–2 (Memory addresses, control flow, and loop invariants).',
  status: 'ready',
  topics: [passingAndCallStackTopic, scopeClosuresRecursionTopic],
};
