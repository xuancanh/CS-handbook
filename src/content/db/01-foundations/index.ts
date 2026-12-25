import type { Module } from '@/types/content';
import { whyDatabasesExistTopic } from './whyDatabasesExist';
import { dataModelsAndArchitectureTopic } from './dataModelsAndArchitecture';

export const dbModule01Foundations: Module = {
  id: '01-foundations',
  number: 1,
  title: 'Database Foundations & Data Models',
  subtitle:
    'Start from plain files on disk: why flat files fail at scale, the four DBMS pillars, ACID transactions, normal forms & multi-model shapes, declarative SQL, OLTP vs. OLAP storage, and the full 10-chapter DBMS map.',
  prerequisites:
    'Basic programming (structs, arrays, hash maps, reading/writing files on disk). Zero database jargon assumed.',
  status: 'ready',
  topics: [whyDatabasesExistTopic, dataModelsAndArchitectureTopic],
};
