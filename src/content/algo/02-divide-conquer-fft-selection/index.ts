import type { Module } from '@/types/content';
import { karatsubaStrassenAndFftTopic } from './karatsubaStrassenAndFft';
import { selectionIntroselectAndSotaTopic } from './selectionIntroselectAndSota';

export const algoModule02DivideConquer: Module = {
  id: 'algo-02-divide-conquer',
  number: 2,
  title: 'Divide & Conquer, Fast Fourier Transform (FFT) & Selection',
  subtitle:
    'Sub-quadratic Karatsuba integer multiplication (O(n^1.585)) and Strassen matrix multiplication (O(n^2.807)), polynomial convolution via Cooley–Tukey Fast Fourier Transform (FFT) bit-reversal butterflies and exact modular Number Theoretic Transform (NTT), and linear-time selection via Randomized Quickselect, Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Median-of-Medians, and C++/Rust Introselect.',
  prerequisites:
    'Chapter 1 (algo-01-amortized): Loop invariants, Master Theorem, Akra–Bazzi recurrences, and amortized potential analysis.',
  status: 'ready',
  topics: [karatsubaStrassenAndFftTopic, selectionIntroselectAndSotaTopic],
};
