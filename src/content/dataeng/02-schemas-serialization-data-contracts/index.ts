import type { Module } from '@/types/content';
import { dataeng02Topic01WireFormats } from './textVsBinaryWireFormats';
import { dataeng02Topic02ColumnarFormats } from './columnarFormatsParquetOrcAi';
import { dataeng02Topic03ContractsRegistry } from './schemaRegistryAndDataContracts';

export const dataengModule02SchemasContracts: Module = {
  id: '02-schemas-serialization-data-contracts',
  number: 2,
  title: 'Schemas, Binary Serialization & Data Contracts',
  subtitle:
    'Why CSV and JSON break at petabyte scale, Avro schema-less binary framing, Protobuf LEB128 varint/ZigZag/field-tag encoding, Parquet & ORC internals (Dremel R/D levels, RLE/dictionary, Zone Maps), 2024–2026 AI columnar formats (Lance & Vortex), Schema Registry compatibility modes, and producer–consumer Data Contracts.',
  prerequisites:
    'Chapter 1 (OLTP vs. OLAP, Functional Pipelines, Dimensional Modeling & Schema Evolution).',
  status: 'ready',
  topics: [
    dataeng02Topic01WireFormats,
    dataeng02Topic02ColumnarFormats,
    dataeng02Topic03ContractsRegistry,
  ],
};
