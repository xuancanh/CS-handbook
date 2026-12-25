import type { ReactNode } from 'react';

export type DepthLevel = 'concept' | 'mechanism' | 'internals' | 'sota';

export const DEPTH_META: Record<
  DepthLevel,
  { label: string; shortLabel: string; description: string }
> = {
  concept: {
    label: 'Concept',
    shortLabel: 'Concept',
    description: 'Mental model, core abstraction, and system invariants',
  },
  mechanism: {
    label: 'Mechanism',
    shortLabel: 'Mechanism',
    description: 'Algorithms, data structures, state machines, and cost models',
  },
  internals: {
    label: 'Internals',
    shortLabel: 'Internals',
    description: 'Hardware registers, kernel structs, ABI details, and edge cases',
  },
  sota: {
    label: 'State of the Art',
    shortLabel: 'SOTA',
    description: 'Modern production Linux/BSD/hardware designs and research',
  },
};

export interface ReferenceItem {
  label: string;
  authors?: string;
  venue?: string;
  year?: number;
  note?: string;
}

export interface SlideRenderContext {
  mode: 'slide' | 'reference';
}

export interface Slide {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  /** Number of progressive reveal beats (fragments) on this slide in Slide Mode. */
  fragments?: number;
  /** Optional 1-line crisp synthesis invariant shown on the slide once revealed. */
  takeaway?: string;
  visual: ReactNode | ((ctx: SlideRenderContext) => ReactNode);
  notes: ReactNode;
  terms?: string[];
  references?: ReferenceItem[];
}

export interface Section {
  id: string;
  number: string;
  title: string;
  depth: DepthLevel;
  summary: string;
  prerequisites?: string[];
  terms: string[];
  slides: Slide[];
}

export interface Topic {
  id: string;
  number: string;
  title: string;
  summary: string;
  status: 'ready' | 'planned';
  sections: Section[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  prerequisites: string;
  status: 'ready' | 'pilot' | 'planned';
  topics: Topic[];
}

export type SubjectAreaId =
  | 'mathematics'
  | 'algorithms-and-theory'
  | 'programming-languages'
  | 'systems'
  | 'networks-and-distribution'
  | 'data-management'
  | 'software-engineering'
  | 'security-and-privacy'
  | 'artificial-intelligence'
  | 'specialized-computing';

export interface SubjectAreaMeta {
  id: SubjectAreaId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface Subject {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  status: 'active' | 'planned';
  area?: SubjectAreaId;
  plannedChapters?: number;
  modules: Module[];
}

export interface SearchEntry {
  id: string;
  kind: 'subject' | 'module' | 'topic' | 'section' | 'slide' | 'term';
  title: string;
  subtitle: string;
  path: string;
  depth?: DepthLevel;
  keywords: string;
}
