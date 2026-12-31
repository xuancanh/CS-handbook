import type { Module } from '@/types/content';
import { requirementsAndInvariantsTopic } from './requirementsAndInvariants';
import { rfcsAdrsAndDecisionRightsTopic } from './rfcsAdrsAndDecisionRights';

export const sweModule01RequirementsRfcs: Module = {
  id: '01-requirements-rfcs-adrs',
  number: 1,
  title: 'Requirements Engineering, Ambiguity Elimination, RFCs & ADRs',
  subtitle:
    'Functional vs. non-functional requirements (FURPS+ / ISO 25010:2023), falsifiable state & invariant specs (illegal states unrepresentable), lightweight RFCs with explicit non-goals & blast-radius analysis, Architecture Decision Records (ADRs), DACI/RAPID decision rights, and 10x–100x pre-code rework economics.',
  prerequisites:
    'Core programming fluency, basic relational/API data modeling, and familiarity with version-controlled codebases.',
  status: 'ready',
  topics: [requirementsAndInvariantsTopic, rfcsAdrsAndDecisionRightsTopic],
};
