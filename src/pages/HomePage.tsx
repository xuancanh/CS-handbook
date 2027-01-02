import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock, X } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { SUBJECTS, SUBJECT_AREAS } from '@/content/registry';
import { useReadingState } from '@/hooks/useReadingState';
import type { SearchEntry, SubjectAreaId } from '@/types/content';

export function HomePage({ searchEntries }: { searchEntries: SearchEntry[] }) {
  const { lastVisited, bookmarks, removeBookmark } = useReadingState();
  const [activeArea, setActiveArea] = useState<SubjectAreaId | 'all'>('all');
  const [onlyActive, setOnlyActive] = useState(false);

  const activeSubjects = SUBJECTS.filter((s) => s.status === 'active');
  const plannedCount = SUBJECTS.length - activeSubjects.length;
  const totalChapters = activeSubjects.reduce((sum, s) => sum + s.modules.length, 0);

  const visibleAreas = SUBJECT_AREAS.filter((area) => {
    if (activeArea !== 'all' && area.id !== activeArea) return false;
    const areaSubjects = SUBJECTS.filter(
      (s) => s.area === area.id && (!onlyActive || s.status === 'active')
    );
    return areaSubjects.length > 0;
  });

  return (
    <AppShell searchEntries={searchEntries}>
      <div className="page-container">
        <header className="page-hero">
          <div className="page-eyebrow">
            Graduate &amp; Staff Systems Reference · {activeSubjects.length} Active Handbooks ({totalChapters} Chapters) · {plannedCount > 0 ? `${plannedCount} Planned` : '100% Complete'}
          </div>
          <h1 className="page-title">Computer Science Handbook</h1>
        </header>

        {(lastVisited || bookmarks.length > 0) && (
          <section className="resume-strip" aria-label="Continue reading and bookmarks">
            {lastVisited && (
              <Link
                to={`${lastVisited.path}?slide=${lastVisited.slideIndex + 1}`}
                className="resume-card"
              >
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 650, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={12} />
                    <span>Continue Reading · {lastVisited.subjectTitle}</span>
                  </div>
                  <div style={{ fontWeight: 650, fontSize: '0.94rem', marginTop: 2 }}>
                    §{lastVisited.sectionNumber} {lastVisited.sectionTitle}
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Slide {lastVisited.slideIndex + 1} / {lastVisited.totalSlides}
                  </div>
                </div>
                <ArrowRight size={17} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              </Link>
            )}

            {bookmarks.slice(0, 3).map((bm) => (
              <div key={bm.path} className="resume-card" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}>
                <Link to={bm.path} style={{ flex: 1, color: 'inherit' }}>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)', fontWeight: 650, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Bookmark size={12} />
                    <span>Saved · {bm.subjectTitle}</span>
                  </div>
                  <div style={{ fontWeight: 650, fontSize: '0.92rem', marginTop: 2 }}>
                    §{bm.sectionNumber} {bm.sectionTitle}
                  </div>
                </Link>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: 28, minWidth: 28 }}
                  onClick={() => removeBookmark(bm.path)}
                  aria-label={`Remove bookmark ${bm.sectionTitle}`}
                >
                  <X size={13} />
                </button>
              </div>
            ))}
          </section>
        )}

        <div className="filter-bar" role="group" aria-label="Filter subject areas">
          <button
            type="button"
            className={`step-pill ${activeArea === 'all' && !onlyActive ? 'active' : ''}`}
            onClick={() => {
              setActiveArea('all');
              setOnlyActive(false);
            }}
          >
            All Areas ({SUBJECTS.length})
          </button>
          <button
            type="button"
            className={`step-pill ${onlyActive ? 'active' : ''}`}
            onClick={() => setOnlyActive((v) => !v)}
          >
            Active Only ({activeSubjects.length})
          </button>
          {SUBJECT_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              className={`step-pill ${activeArea === area.id ? 'active' : ''}`}
              onClick={() => setActiveArea((cur) => (cur === area.id ? 'all' : area.id))}
            >
              {area.number} · {area.shortTitle}
            </button>
          ))}
        </div>

        {visibleAreas.map((area) => {
          const items = SUBJECTS.filter(
            (s) => s.area === area.id && (!onlyActive || s.status === 'active')
          );
          return (
            <section key={area.id} className="area-section">
              <h2 className="area-heading">
                <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.88rem' }}>
                  {area.number}
                </span>
                <span>{area.title}</span>
              </h2>
              <p className="area-desc">{area.description}</p>

              <div className="subjects-grid">
                {items.map((subject) => {
                  const sectionCount = subject.modules.reduce(
                    (sum, m) => sum + m.topics.reduce((tSum, t) => tSum + t.sections.length, 0),
                    0
                  );
                  const slideCount = subject.modules.reduce(
                    (sum, m) =>
                      sum +
                      m.topics.reduce(
                        (tSum, t) => tSum + t.sections.reduce((sSum, s) => sSum + s.slides.length, 0),
                        0
                      ),
                    0
                  );

                  const body = (
                    <>
                      <div className="subject-card-top">
                        <h3>{subject.title}</h3>
                        <span
                          className={`status-pill ${
                            subject.status === 'active' ? 'status-pill--active' : ''
                          }`}
                        >
                          {subject.status === 'active'
                            ? `${subject.modules.length} Ch`
                            : 'Planned'}
                        </span>
                      </div>
                      <p>{subject.description}</p>
                      {subject.status === 'active' && (
                        <div className="subject-card-foot">
                          <span className="mono" style={{ fontSize: '0.75rem' }}>
                            {sectionCount} sections · {slideCount} slides
                          </span>
                          <ArrowRight size={15} />
                        </div>
                      )}
                    </>
                  );

                  return subject.status === 'active' ? (
                    <Link
                      key={subject.id}
                      to={`/${subject.id}`}
                      className="subject-card subject-card--active"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div key={subject.id} className="subject-card subject-card--planned">
                      {body}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
