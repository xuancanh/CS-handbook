import type { Module } from '@/types/content';
import { relationalModelingAndCalculiTopic } from './relationalModelingAndCalculi';
import { sqlWindowsAndTemporalTopic } from './sqlWindowsAndTemporal';

export const dbModule11RelationalModelingSql: Module = {
  id: '11-relational-modeling-sql-windows-temporal',
  number: 2,
  title: 'Relational Modeling, SQL Mastery, Analytical Windows & Temporal Schemas',
  subtitle:
    'From ER/EER schema mapping and Tuple/Domain Relational Calculus (Codd’s Theorem) through 4NF/5NF, Semi/Anti/LATERAL joins & NOT IN NULL traps, GROUPING SETS, IVM, GiST exclusion constraints, WindowAgg segment-tree internals, WITH RECURSIVE semi-naive fixpoints, SQL:2011 bitemporal schemas (PostgreSQL 18 WITHOUT OVERLAPS), SQL:2023 PGQ/JSON_TABLE/ASOF JOIN, MERGE INTO races, and Staff production SQL patterns.',
  prerequisites:
    'Chapter 1 (Relational model, PK/FK, normal forms 1NF–BCNF, Armstrong’s Axioms, Heath’s Theorem, Bag Algebra & Kleene K₃, declarative SQL).',
  status: 'ready',
  topics: [relationalModelingAndCalculiTopic, sqlWindowsAndTemporalTopic],
};
