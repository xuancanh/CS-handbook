import type { Subject } from '@/types/content';
import { oodModule01EncapsulationValues } from './01-objects-encapsulation-invariants-values';
import { oodModule02CompositionLsp } from './02-abstraction-composition-vs-inheritance-lsp';
import { oodModule03SolidConnascence } from './03-solid-grasp-coupling-cohesion-dip';
import { oodModule04CreationalStructural } from './04-creational-structural-patterns-modern';
import { oodModule05BehavioralExpression } from './05-behavioral-patterns-state-expression-problem';
import { oodModule06DddContexts } from './06-ddd-tactical-aggregates-bounded-contexts';
import { oodModule07HexagonalMonoliths } from './07-modular-monoliths-hexagonal-fitness';
import { oodModule08EvolvableSdksCases } from './08-evolvable-sdks-legacy-refactoring-cases';

export const objectOrientedDesignSubject: Subject = {
  id: 'object-oriented-design',
  title: 'Object-Oriented Design',
  shortTitle: 'OO Design',
  description:
    'Complete 8-chapter Object-Oriented Design course: Objects, Encapsulation, Invariants & Values (smart constructors, defensive aliasing safety, equality/hash contracts, Value Objects vs. Entities), Abstraction, Composition vs. Inheritance & LSP (interfaces, traits, structural protocols, Fragile Base Class self-dispatch, variance & sealed ADTs), SOLID, GRASP, Coupling, Cohesion & DIP (axes of change, Law of Demeter, Connascence taxonomy, Acyclic Dependencies ADP/SDP/SAP & CI fitness functions), Creational & Structural Patterns in Modern Languages (Builder, Abstract Factory, DI, Adapter, Decorator, Facade, Proxy & Flyweight across OOP, Rust, Go & TypeScript), Behavioral Patterns, State & the Expression Problem (Strategy, Command, Observer, State vs. transition tables & Typestate, Visitor double dispatch, ADTs & Object Algebras), DDD Tactical Aggregates & Strategic Bounded Contexts (transactional consistency boundaries, Repositories, Domain Events, Transactional Outbox, Ubiquitous Language, Context Maps & Anti-Corruption Layers), Modular Monoliths, Hexagonal Architecture & Fitness Functions (Ports & Adapters, Functional Core / Imperative Shell, avoiding anemic models & distributed monoliths, ArchUnit/Spring Modulith/workspace crates), and Evolvable SDKs, Legacy Refactoring & Case Studies (source/binary/behavioral compatibility, Hyrum\'s Law, non-exhaustive enums & builders, Feathers\' seams, characterization tests, ORM N+1 cliffs, and Stripe/AWS/OpenTelemetry case studies).',
  status: 'active',
  modules: [
    { ...oodModule01EncapsulationValues, number: 1 },
    { ...oodModule02CompositionLsp, number: 2 },
    { ...oodModule03SolidConnascence, number: 3 },
    { ...oodModule04CreationalStructural, number: 4 },
    { ...oodModule05BehavioralExpression, number: 5 },
    { ...oodModule06DddContexts, number: 6 },
    { ...oodModule07HexagonalMonoliths, number: 7 },
    { ...oodModule08EvolvableSdksCases, number: 8 },
  ],
};
