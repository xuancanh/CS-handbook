import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import type { SearchEntry } from '@/types/content';
import { DepthBadge } from './DepthBadge';

export function SearchModal({
  open,
  onClose,
  entries,
}: {
  open: boolean;
  onClose: () => void;
  entries: SearchEntry[];
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return entries.filter((e) => e.kind === 'section' || e.kind === 'topic').slice(0, 12);
    }
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return entries
      .map((entry) => {
        const hay = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return null;
        let score = 0;
        const titleLower = entry.title.toLowerCase();
        if (titleLower === trimmed) score += 100;
        else if (titleLower.startsWith(trimmed)) score += 60;
        else if (titleLower.includes(trimmed)) score += 35;
        if (entry.kind === 'section') score += 12;
        if (entry.kind === 'slide') score += 8;
        if (entry.kind === 'term') score += 14;
        return { entry, score };
      })
      .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 18)
      .map((x) => x.entry);
  }, [entries, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].path);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, results, selectedIndex, navigate]);

  if (!open) return null;

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search handbook"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-modal">
        <div className="search-input-row">
          <Search size={17} />
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, sections, slides, or terms (e.g. PML4, TOCTOU, PCID, LDE)…"
          />
          <button
            type="button"
            className="icon-btn"
            style={{ height: 28, minWidth: 28 }}
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={14} />
          </button>
        </div>

        <div className="search-results">
          {results.length === 0 ? (
            <div className="search-empty">No matching topics, slides, or terms for “{query}”.</div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`search-item ${idx === selectedIndex ? 'selected' : ''}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
              >
                <div>
                  <div className="search-item-title">{item.title}</div>
                  <div className="search-item-sub">{item.subtitle}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  {item.depth && <DepthBadge depth={item.depth} short />}
                  <span className="status-pill">{item.kind}</span>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="search-footer">
          <span>↑↓ Navigate · Enter Jump · Esc Close</span>
          <span className="mono">{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
