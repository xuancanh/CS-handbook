import type { Module } from '@/types/content';
import { algebraicStructuresGroupsRingsTopic } from './algebraicStructuresGroupsRings';
import { polynomialArithmeticNttProductionTopic } from './polynomialArithmeticNttProduction';

export const discreteModule08AlgebraicFields: Module = {
  id: 'discrete-08-algebraic-fields',
  number: 6,
  title: 'Algebraic Structures, Polynomial Rings & Finite Fields (𝔽ₚ, 𝔽₂ₖ)',
  subtitle:
    'Zero-jargon starter primer from sets and binary operations up through Semigroups, Monoids & Tropical (min, +) Semirings for parallel scans and shortest paths, Groups, Cosets & Lagrange’s Theorem, Cyclic Primitive Roots, Ideals & Quotient Rings 𝔽ₚ[x]/(f(x)), Galois Fields GF(pᵏ) (0x11b / 0x11d), Polynomial EEA inverses, PCLMULQDQ vs SIMD PSHUFB, Number Theoretic Transforms (NTT), timing-safe Fermat inversion, Frobenius subfields, 2024–2026 ZK fields (Goldilocks, BabyBear, Mersenne-31, Binius), Hardware CRC-32C & ISA-L Reed–Solomon, plus FiniteFieldAndSemiringLab.',
  prerequisites:
    'discrete-02-induction, discrete-03-sets-posets, and discrete-05-number-theory — Mathematical Induction, Equivalence Relations & Partitions, Euclidean Division, Bézout’s Identity, Extended Euclidean Algorithm (EEA), and Fermat’s Little Theorem.',
  status: 'ready',
  topics: [
    algebraicStructuresGroupsRingsTopic,
    polynomialArithmeticNttProductionTopic,
  ],
};
