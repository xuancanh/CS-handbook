import { useCallback, useEffect, useState } from 'react';

export interface LastVisitedEntry {
  path: string;
  subjectTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  slideIndex: number;
  totalSlides: number;
  updatedAt: number;
}

export interface BookmarkEntry {
  path: string;
  subjectTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  savedAt: number;
}

export type ReadingMode = 'slide' | 'reference';

const LAST_VISITED_KEY = 'cs-handbook:last-visited:v1';
const BOOKMARKS_KEY = 'cs-handbook:bookmarks:v1';
const READING_MODE_KEY = 'cs-handbook:reading-mode:v1';
const READING_STATE_EVENT = 'cs-handbook:reading-state-change';

function readPreferredMode(): ReadingMode {
  if (typeof window === 'undefined') return 'slide';
  try {
    const raw = window.localStorage.getItem(READING_MODE_KEY);
    return raw === 'reference' ? 'reference' : 'slide';
  } catch {
    return 'slide';
  }
}

function isValidLastVisited(value: unknown): value is LastVisitedEntry {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.path === 'string' &&
    typeof v.subjectTitle === 'string' &&
    typeof v.sectionNumber === 'string' &&
    typeof v.sectionTitle === 'string' &&
    typeof v.slideIndex === 'number' &&
    Number.isFinite(v.slideIndex) &&
    typeof v.totalSlides === 'number' &&
    Number.isFinite(v.totalSlides) &&
    typeof v.updatedAt === 'number'
  );
}

function isValidBookmark(value: unknown): value is BookmarkEntry {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.path === 'string' &&
    typeof v.subjectTitle === 'string' &&
    typeof v.sectionNumber === 'string' &&
    typeof v.sectionTitle === 'string' &&
    typeof v.savedAt === 'number'
  );
}

function readLastVisited(): LastVisitedEntry | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_VISITED_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidLastVisited(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function readBookmarks(): BookmarkEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidBookmark);
  } catch {
    return [];
  }
}

function writeStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
    window.dispatchEvent(new Event(READING_STATE_EVENT));
  } catch {
    // Ignore storage quota, privacy mode, or serialization failures.
  }
}

export function useReadingState() {
  const [lastVisited, setLastVisited] = useState<LastVisitedEntry | null>(() => readLastVisited());
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => readBookmarks());
  const [preferredMode, setPreferredModeState] = useState<ReadingMode>(() => readPreferredMode());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => {
      setLastVisited(readLastVisited());
      setBookmarks(readBookmarks());
      setPreferredModeState(readPreferredMode());
    };
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === LAST_VISITED_KEY ||
        e.key === BOOKMARKS_KEY ||
        e.key === READING_MODE_KEY ||
        e.key === null
      ) {
        sync();
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(READING_STATE_EVENT, sync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(READING_STATE_EVENT, sync);
    };
  }, []);

  const setPreferredMode = useCallback((mode: ReadingMode) => {
    setPreferredModeState(mode);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(READING_MODE_KEY, mode);
      window.dispatchEvent(new Event(READING_STATE_EVENT));
    } catch {
      // Ignore storage quota or privacy mode errors.
    }
  }, []);

  const recordVisit = useCallback((entry: Omit<LastVisitedEntry, 'updatedAt'>) => {
    const next: LastVisitedEntry = {
      ...entry,
      updatedAt: Date.now(),
    };
    setLastVisited(next);
    writeStorage(LAST_VISITED_KEY, next);
  }, []);

  const clearLastVisited = useCallback(() => {
    setLastVisited(null);
    writeStorage(LAST_VISITED_KEY, null);
  }, []);

  const toggleBookmark = useCallback((entry: Omit<BookmarkEntry, 'savedAt'>) => {
    const current = readBookmarks();
    const exists = current.some((b) => b.path === entry.path);
    const next = exists
      ? current.filter((b) => b.path !== entry.path)
      : [{ ...entry, savedAt: Date.now() }, ...current];
    setBookmarks(next);
    writeStorage(BOOKMARKS_KEY, next);
  }, []);

  const removeBookmark = useCallback((path: string) => {
    const current = readBookmarks();
    const next = current.filter((b) => b.path !== path);
    setBookmarks(next);
    writeStorage(BOOKMARKS_KEY, next);
  }, []);

  const isBookmarked = useCallback(
    (path: string) => bookmarks.some((b) => b.path === path),
    [bookmarks]
  );

  return {
    lastVisited,
    bookmarks,
    preferredMode,
    setPreferredMode,
    recordVisit,
    clearLastVisited,
    toggleBookmark,
    removeBookmark,
    isBookmarked,
  };
}
