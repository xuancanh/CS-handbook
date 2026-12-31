import type { Module } from '@/types/content';
import { semanticSoundnessAndLogicalRelationsTopic } from './semanticSoundnessAndLogicalRelations';
import { rustBeltAndProductionVerificationTopic } from './rustBeltAndProductionVerification';

export const plsemModule08SemanticSoundnessRustBelt: Module = {
  id: 'plsem-08-semantic-soundness',
  number: 6,
  title: 'Semantic Type Soundness, Logical Relations & RustBelt Verification',
  subtitle:
    'Why syntactic Wright–Felleisen Progress & Preservation breaks on unsafe primitives (RefCell, Mutex, Arc, FFI), Tait/Reynolds Logical Relations (V⟦τ⟧, E⟦τ⟧), Appel–McAllester Step-Indexed Logical Relations & the ▷ later modality breaking recursive/heap circularity, Contextual Equivalence, RustBelt/Iris Ghost Lifetimes & real std bugs (#41622, #51780), 2024–2026 Tree Borrows / Verus / Aeneas, and auditing unsafe/FFI boundaries with Miri.',
  prerequisites:
    'Chapters 4–5: Type Soundness, Hindley–Milner & System F / Binary Logical Relations (plsem-02-types-hm, plsem-07-system-f-dependent). Assumes Progress & Preservation, recursive types (μα. τ), and existential packaging.',
  status: 'ready',
  topics: [
    semanticSoundnessAndLogicalRelationsTopic,
    rustBeltAndProductionVerificationTopic,
  ],
};
