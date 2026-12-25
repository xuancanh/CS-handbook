# Curriculum: Formal Methods
> **Area:** 02 · Algorithms and Theory · **Chapters:** 3 · **Format:** Interactive Slide & Reference Mode

1. **`01-temporal-logic-tla-plus` (`formalModule01TemporalTla`)** — State-transition systems ($S, I, N$), invariants vs. temporal properties, Linear Temporal Logic (`LTL`: $\square, \lozenge, \leadsto$) & Computation Tree Logic (`CTL`), TLA+ specifications (`Init`, `Next`, `Spec`, fairness `WF`/`SF`), stuttering invariance & Raft/distributed bug-finding, plus `TlaStateMachineLab`.
2. **`02-alloy-model-checking` (`formalModule02AlloyModelCheck`)** — Relational first-order logic & Alloy (`sig`, `fact`, `pred`, `assert`), Small-Scope Hypothesis & bounded SAT compilation, explicit-state BFS/symmetry reduction (`TLC`), and symbolic OBDD / SAT-based **IC3/PDR** model checking, plus `AlloyScopeCheckLab`.
3. **`03-smt-z3-inductive-proofs` (`formalModule03SmtInductive`)** — CDCL SAT solvers (unit propagation, 1-UIP conflict clauses), **DPLL(T) / SMT** (`EUF`, Linear Arithmetic, Bitvectors, Arrays) in **Z3**, Hoare triples (`{P} c {Q}`), loop invariants & inductive crash-safety verification for storage/OS kernels, plus `SmtZ3ProofLab`.
