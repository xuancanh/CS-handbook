import type { Module } from '@/types/content';
import { algebraicEffectsAndGradualTypingTopic } from './algebraicEffectsAndGradualTyping';
import { stacklessCoroutinesAndResourceSafetyTopic } from './stacklessCoroutinesAndResourceSafety';

export const plsemModule05EffectsCoroutines: Module = {
  id: 'plsem-05-effects-coroutines',
  number: 8,
  title: 'Algebraic Effects, Gradual Typing Soundness & Coroutine Runtimes',
  subtitle:
    'Row-polymorphic Algebraic Effect Systems and resumable delimited continuations (Koka evidence passing, OCaml 5 one-shot fibers, WasmFX), Sound Gradual Typing blame contracts and Takikawa’s wrapper tax vs. TypeScript/Python erasure and Hack/Luau VM enforcement, Stackless pinned async state machines vs. Go/Loom stackful coroutines at 10^6 tasks, and Structured Concurrency / Affine AsyncDrop safety.',
  prerequisites:
    'Chapters 4–7 (plsem-02-types-hm, plsem-07-system-f-dependent, plsem-08-semantic-soundness, plsem-03-dispatch-borrows) — Type Soundness, Hindley–Milner Polymorphism, System F / Existentials, Semantic Type Soundness, Dynamic Dispatch, and Affine/Linear Ownership & Borrows.',
  status: 'ready',
  topics: [algebraicEffectsAndGradualTypingTopic, stacklessCoroutinesAndResourceSafetyTopic],
};
