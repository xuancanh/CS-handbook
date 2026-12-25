import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Moon, Search, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { SearchModal } from './SearchModal';
import type { SearchEntry } from '@/types/content';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function AppShell({
  breadcrumbs,
  searchEntries,
  children,
}: {
  breadcrumbs?: BreadcrumbItem[];
  searchEntries: SearchEntry[];
  children: ReactNode;
}) {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      } else if (!isInput && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="top-header-inner">
          <div className="header-left">
            <Link to="/" className="brand-link">
              <span className="brand-mark">CS</span>
              <span>CS Handbook</span>
            </Link>

            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav className="breadcrumb-nav" aria-label="Breadcrumb">
                {breadcrumbs.map((crumb, idx) => (
                  <span key={`${crumb.label}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ChevronRight size={14} style={{ opacity: 0.45, flexShrink: 0 }} />
                    {crumb.to ? (
                      <Link to={crumb.to}>{crumb.label}</Link>
                    ) : (
                      <span className="breadcrumb-current">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}
          </div>

          <div className="header-right">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <Search size={14} />
              <span>Search…</span>
              <kbd className="kbd-hint">⌘K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        entries={searchEntries}
      />
    </div>
  );
}
