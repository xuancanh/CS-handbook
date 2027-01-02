import type { Subject } from '@/types/content';
import { fpModule01PurityEquational } from './01-referential-transparency-immutability';
import { fpModule02FoldsFusion } from './02-recursion-folds-tail-calls-fusion';
import { fpModule03AdtsOptics } from './03-adts-pattern-matching-gadts-optics';
import { fpModule04LazinessSpaceLeaks } from './04-lazy-evaluation-thunks-space-leaks';
import { fpModule05FunctorsApplicatives } from './05-typeclasses-monoids-functors-applicatives';
import { fpModule06MonadsTransformers } from './06-monads-kleisli-transformers';
import { fpModule07OkasakiZippers } from './07-persistent-data-structures-okasaki-zippers';
import { fpModule08EffectSystemsFibers } from './08-effect-systems-fibers-resource-safety';
import { fpModule09ProdFpArchitecture } from './09-functional-architecture-parsers-nix';

export const functionalProgrammingSubject: Subject = {
  id: 'functional-programming',
  title: 'Functional Programming',
  shortTitle: 'Functional',
  description:
    'Complete 9-chapter Functional Programming course: Referential Transparency & Immutability (pure functions, substitution-model equational reasoning, persistent structural sharing, higher-order functions, currying, partial application & pipelines), Recursion, Folds, Tail Calls & Fusion (structural recursion, foldr vs. lazy foldl vs. strict foldl\', tail-call accumulators, unfolds/anamorphisms & foldr/build deforestation), ADTs, Pattern Matching, GADTs & Optics (sum/product types, exhaustiveness checking, smart constructors, type-safe ASTs, Lenses & Prisms), Lazy Evaluation, Thunks & Space Leaks (Call-by-Need graph reduction, WHNF vs. Normal Form, infinite coinductive streams, strictness annotations & production leak triage), Typeclasses, Monoids, Functors & Applicatives (ad-hoc polymorphism, Semigroup/Monoid laws for MapReduce & CRDTs, Functor/Traversable & static batching with Meta Haxl), Monads, Kleisli Composition & Transformers (bind/flatMap, Kleisli arrows, Monad laws, Maybe/Either/Reader/State, do-notation, MTL vs. Tagless Final), Persistent Data Structures, Okasaki & Zippers (path copying, Banker\'s Queues, memoized lazy amortization, Huet Zippers, 2-3 Finger Trees & Ropes), Effect Systems, Fibers & Resource Safety (pure IO descriptions, ZIO 2, Cats Effect 3, Effect-TS, OCaml 5, masked Bracket/Scope safety, fiber cancellation & backpressured FS2 streams), and Functional Architecture, Parsers & Nix (Megaparsec/nom parser combinators, Elm/TEA unidirectional state, content-addressed Nix builds & GC/Perceus fusion profiling).',
  status: 'active',
  modules: [
    { ...fpModule01PurityEquational, number: 1 },
    { ...fpModule02FoldsFusion, number: 2 },
    { ...fpModule03AdtsOptics, number: 3 },
    { ...fpModule04LazinessSpaceLeaks, number: 4 },
    { ...fpModule05FunctorsApplicatives, number: 5 },
    { ...fpModule06MonadsTransformers, number: 6 },
    { ...fpModule07OkasakiZippers, number: 7 },
    { ...fpModule08EffectSystemsFibers, number: 8 },
    { ...fpModule09ProdFpArchitecture, number: 9 },
  ],
};
