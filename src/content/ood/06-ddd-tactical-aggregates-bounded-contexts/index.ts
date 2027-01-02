import type { Module } from '@/types/content';
import { tacticalDddAggregatesTopic } from './tacticalDddAggregates';
import { strategicDddContextsAclTopic } from './strategicDddContextsAcl';

export const oodModule06DddContexts: Module = {
  id: '06-ddd-tactical-aggregates-bounded-contexts',
  number: 6,
  title: 'DDD: Tactical Aggregates & Strategic Bounded Contexts',
  subtitle:
    'Entities vs Value Objects, small Aggregates as transactional consistency boundaries, Repositories, Domain Events & Transactional Outbox, Ubiquitous Language, Subdomains, Context Maps, and Anti-Corruption Layers.',
  prerequisites:
    'Chapters 1–5 (OOP modeling, immutability, Command/Observer patterns, and state transitions).',
  status: 'ready',
  topics: [
    tacticalDddAggregatesTopic,
    strategicDddContextsAclTopic,
  ],
};
