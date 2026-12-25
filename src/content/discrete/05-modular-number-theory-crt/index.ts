import type { Module } from '@/types/content';
import { divisibilityBezoutEuclideanTopic } from './divisibilityBezoutEuclidean';
import { fermatEulerCrtRsaTopic } from './fermatEulerCrtRsa';

export const discreteModule05ModularNumberCrt: Module = {
  id: 'discrete-05-number-theory',
  number: 5,
  title: 'Modular Arithmetic, Number Theory & Chinese Remainder Theorem',
  subtitle:
    "Divisibility & Euclidean Division vs. truncated hardware remainder, congruence rings ℤ/mℤ & zero divisors, Lamé's O(log b) Euclidean GCD bound, Bézout's Identity via Well-Ordering, Extended Euclidean Algorithm (EEA) modular inverses, Stein's division-free Binary GCD, Fermat's Little Theorem (FLT), Euler's Totient φ(n) & Euler's Theorem, Chinese Remainder Theorem (CRT) & Garner's mixed-radix reconstruction, Rivest–Shamir–Adleman (RSA-CRT) 4× speedup & Bellcore fault defense, plus ModularCrtNumberLab.",
  prerequisites:
    'discrete-02-induction — Mathematical Induction (Weak & Strong), Well-Ordering Principle, and Contradiction/Contrapositive proofs.',
  status: 'ready',
  topics: [divisibilityBezoutEuclideanTopic, fermatEulerCrtRsaTopic],
};
