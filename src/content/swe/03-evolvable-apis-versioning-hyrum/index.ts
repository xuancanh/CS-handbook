import type { Module } from '@/types/content';
import { semverHyrumAndWireCompatTopic } from './semverHyrumAndWireCompat';
import { expandContractAndDeprecationTopic } from './expandContractAndDeprecation';

export const sweModule03EvolvableApis: Module = {
  id: '03-evolvable-apis-versioning-hyrum',
  number: 3,
  title: "Evolvable APIs, Contract Versioning & Hyrum's Law",
  subtitle:
    "Semantic Versioning limits vs. behavioral breaks, Hyrum's Law, Protobuf/Avro/OpenAPI wire-compatibility internals (field tags, reserved numbers, open vs. closed enums), zero-downtime Expand–Contract migrations, and multi-quarter SDK/API sunsetting with RFC 9745/8594 headers and dark brownouts.",
  prerequisites:
    'Chapter 2 (Software Modularity, Parnas Decomposition & Evolutionary Architecture).',
  status: 'ready',
  topics: [semverHyrumAndWireCompatTopic, expandContractAndDeprecationTopic],
};
