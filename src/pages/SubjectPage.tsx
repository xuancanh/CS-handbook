import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookmarkCheck } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { DepthBadge } from '@/components/DepthBadge';
import { findSubject } from '@/content/registry';
import { useReadingState } from '@/hooks/useReadingState';
import { DEPTH_META, type DepthLevel, type SearchEntry } from '@/types/content';

const DEPTH_ORDER: DepthLevel[] = ['concept', 'mechanism', 'internals', 'sota'];

export function SubjectPage({ searchEntries }: { searchEntries: SearchEntry[] }) {
  const { subjectId } = useParams();
  const subject = subjectId ? findSubject(subjectId) : undefined;
  const [depthFilter, setDepthFilter] = useState<DepthLevel | 'all'>('all');
  const { isBookmarked } = useReadingState();

  if (!subject) {
    return (
      <AppShell searchEntries={searchEntries} breadcrumbs={[{ label: 'Not Found' }]}>
        <div className="page-container">
          <h1>Subject not found</h1>
          <Link to="/" className="step-btn">
            Back to all subjects
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell searchEntries={searchEntries} breadcrumbs={[{ label: subject.title }]}>
      <div className="page-container">
        <header className="page-hero">
          <div className="page-eyebrow">Course Curriculum · {subject.modules.length} Chapters</div>
          <h1 className="page-title">{subject.title}</h1>
          <p className="page-desc">{subject.description}</p>
        </header>

        <div className="filter-bar" role="group" aria-label="Filter sections by depth">
          <button
            type="button"
            className={`step-pill ${depthFilter === 'all' ? 'active' : ''}`}
            onClick={() => setDepthFilter('all')}
          >
            All Depths
          </button>
          {DEPTH_ORDER.map((d) => (
            <button
              key={d}
              type="button"
              className={`step-pill ${depthFilter === d ? 'active' : ''}`}
              onClick={() => setDepthFilter((cur) => (cur === d ? 'all' : d))}
            >
              {DEPTH_META[d].label}
            </button>
          ))}
        </div>

        <div className="modules-stack">
          {subject.modules.map((mod) => {
            const filteredTopics = mod.topics
              .map((topic) => ({
                ...topic,
                sections:
                  depthFilter === 'all'
                    ? topic.sections
                    : topic.sections.filter((sec) => sec.depth === depthFilter),
              }))
              .filter((topic) => topic.sections.length > 0);

            if (depthFilter !== 'all' && filteredTopics.length === 0) return null;

            return (
              <section key={mod.id} className="module-block">
                <div className="module-head-row">
                  <span className="module-badge">Chapter {mod.number}</span>
                  <h2 className="module-title">{mod.title}</h2>
                  <span className="status-pill status-pill--active">{mod.status}</span>
                </div>
                <p className="module-sub">{mod.subtitle}</p>
                {mod.prerequisites && (
                  <p className="module-prereq">
                    <strong>Prerequisites:</strong> {mod.prerequisites}
                  </p>
                )}

                <div className="topics-list">
                  {filteredTopics.map((topic) => (
                    <div key={topic.id} className="topic-card">
                      <h4>
                        <span className="mono" style={{ color: 'var(--accent)', marginRight: 8 }}>
                          {topic.number}
                        </span>
                        {topic.title}
                      </h4>
                      <p>{topic.summary}</p>
                      <div className="sections-list">
                        {topic.sections.map((sec) => {
                          const path = `/${subject.id}/${mod.id}/${topic.id}/${sec.id}`;
                          const saved = isBookmarked(path);
                          return (
                            <Link key={sec.id} to={path} className="section-link-row">
                              <DepthBadge depth={sec.depth} />
                              <div>
                                <div className="section-link-title">
                                  <span className="mono" style={{ opacity: 0.65, marginRight: 6 }}>
                                    §{sec.number}
                                  </span>
                                  {sec.title}
                                </div>
                                <div className="section-link-sum">{sec.summary}</div>
                              </div>
                              <div
                                className="mono"
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.45rem',
                                  fontSize: '0.76rem',
                                  color: 'var(--text-muted)',
                                }}
                              >
                                {saved && <BookmarkCheck size={14} style={{ color: 'var(--ok)' }} />}
                                <span>{sec.slides.length} slides</span>
                                <ArrowRight size={14} />
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
