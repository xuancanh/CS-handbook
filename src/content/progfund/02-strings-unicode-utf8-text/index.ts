import type { Module } from '@/types/content';
import { unicodeAndUtf8Topic } from './unicodeAndUtf8';
import { normalizationRegexEscapingTopic } from './normalizationRegexEscaping';

export const pfModule02UnicodeUtf8: Module = {
  id: '02-strings-unicode-utf8-text',
  number: 2,
  title: 'Strings, Unicode, UTF-8 & Text Safety',
  subtitle:
    'ASCII vs. Unicode scalar values vs. UTF-8 byte sequences vs. grapheme clusters, index-slicing panics and surrogate bugs, NFC/NFKC normalization, context-aware escaping, and linear-time regex engines.',
  prerequisites: 'Chapter 1 (Bits, Bytes, Hex Representation & Integer Boundaries).',
  status: 'ready',
  topics: [unicodeAndUtf8Topic, normalizationRegexEscapingTopic],
};
