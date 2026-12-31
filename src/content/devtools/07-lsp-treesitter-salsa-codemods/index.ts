import type { Module } from '@/types/content';
import { lspAndUtf16ProtocolTopic } from './lspAndUtf16Protocol';
import { treeSitterAndSalsaTopic } from './treeSitterAndSalsa';
import { trigramSearchCodemodsLabTopic } from './trigramSearchCodemodsLab';

export const devtoolsModule07LspSalsa: Module = {
  id: '07-lsp-treesitter-salsa-codemods',
  number: 7,
  title: 'Language Servers (LSP), Incremental Parsers (Tree-sitter) & Demand-Driven IDEs (Salsa)',
  subtitle:
    'Collapsing the N×M editor-language matrix with JSON-RPC LSP, incremental textDocument/didChange & UTF-16 offset traps, error-recovering GLR Tree-sitter CSTs in <1 ms, Salsa query DAGs (durability levels, Rowan Green/Red trees, early cutoff), Zoekt trigram code search, and Comby/ast-grep structural codemods.',
  prerequisites:
    'Chapters 1–6 (Shells & CLI Search, Git DAGs, Dependency Solvers, Incremental Build Systems, and Debuggers/DWARF).',
  status: 'ready',
  topics: [
    lspAndUtf16ProtocolTopic,
    treeSitterAndSalsaTopic,
    trigramSearchCodemodsLabTopic,
  ],
};
