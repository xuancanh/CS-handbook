import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Presentation,
  Printer,
  ScrollText,
  Sparkles,
  X,
} from 'lucide-react';
import type { Module, Section, Slide, Subject, Topic } from '@/types/content';
import { useReadingState } from '@/hooks/useReadingState';
import { DepthBadge } from './DepthBadge';
import { SlidePlaybackContext } from './SlideContext';

gsap.registerPlugin(useGSAP);

function renderSlideVisual(slide: Slide, mode: 'slide' | 'reference') {
  return typeof slide.visual === 'function' ? slide.visual({ mode }) : slide.visual;
}

function SectionNarrativeBrief({
  module,
  topic,
  section,
  sectionPosition,
  totalBookSections,
  compact = false,
}: {
  module: Module;
  topic: Topic;
  section: Section;
  sectionPosition?: number;
  totalBookSections?: number;
  compact?: boolean;
}) {
  const prereq = section.prerequisites ?? module.prerequisites;
  const showBigPicture =
    topic.summary &&
    topic.summary.trim() !== section.summary.trim() &&
    topic.sections[0]?.id === section.id;

  return (
    <aside
      className={`section-narrative-brief ${compact ? 'section-narrative-brief--compact' : ''}`}
      aria-label="Chapter and section introduction"
    >
      <div className="section-narrative-eyebrow">
        <span>
          Chapter {module.number}: {module.title}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Topic {topic.number}: {topic.title}
        </span>
        {sectionPosition && totalBookSections ? (
          <>
            <span aria-hidden="true">·</span>
            <span>
              Book Progress: Section {sectionPosition} of {totalBookSections}
            </span>
          </>
        ) : null}
      </div>
      <p className="section-narrative-summary">{section.summary}</p>
      {showBigPicture && (
        <p className="section-narrative-bigpicture">
          <strong>Chapter Context:</strong> {topic.summary}
        </p>
      )}
      {(prereq || (section.terms && section.terms.length > 0)) && (
        <div className="section-narrative-meta">
          {prereq && (
            <span className="section-narrative-prereq">
              <strong>Prerequisites:</strong> {prereq}
            </span>
          )}
          {section.terms && section.terms.length > 0 && (
            <div className="section-narrative-terms" aria-label="Key terms introduced">
              {section.terms.slice(0, 6).map((term) => (
                <span key={term} className="section-narrative-term">
                  {term}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}

function SlideReferences({ slide }: { slide: Slide }) {
  if (!slide.references || slide.references.length === 0) return null;
  return (
    <div className="slide-references">
      <h5 className="slide-references-title">References &amp; Primary Sources</h5>
      <ul>
        {slide.references.map((ref, idx) => (
          <li key={`${ref.label}-${idx}`}>
            <strong>{ref.label}</strong>
            {ref.authors ? ` — ${ref.authors}` : ''}
            {ref.venue ? `, ${ref.venue}` : ''}
            {ref.year ? ` (${ref.year})` : ''}
            {ref.note ? `. ${ref.note}` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface NeighborSectionLink {
  label: string;
  sublabel: string;
  to: string;
}

export interface SectionReadingMeta {
  path: string;
  subjectTitle: string;
  sectionNumber: string;
  sectionTitle: string;
}

export function DeckViewer({
  subject,
  module,
  topic,
  section,
  sectionMeta,
  prevSection,
  nextSection,
}: {
  subject: Subject;
  module: Module;
  topic: Topic;
  section: Section;
  sectionMeta?: SectionReadingMeta;
  prevSection?: NeighborSectionLink;
  nextSection?: NeighborSectionLink;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    preferredMode,
    setPreferredMode,
    recordVisit,
    toggleBookmark,
    isBookmarked,
  } = useReadingState();
  const [leftNavHidden, setLeftNavHidden] = useState(false);
  const [railHidden, setRailHidden] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => ({
    [module.id]: true,
  }));
  const [presentMode, setPresentMode] = useState(false);
  const [guideOpen, setGuideOpen] = useState(true);
  const [presentNotesOpen, setPresentNotesOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [fragmentStep, setFragmentStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const slideBodyRef = useRef<HTMLDivElement>(null);
  const takeawayRef = useRef<HTMLDivElement>(null);
  const overviewGridRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const prevModeRef = useRef<'slide' | 'reference' | null>(null);

  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const urlMode = searchParams.get('mode');
  const mode: 'slide' | 'reference' =
    urlMode === 'reference'
      ? 'reference'
      : urlMode === 'slide'
        ? 'slide'
        : preferredMode;

  const rawSlide = Number.parseInt(searchParams.get('slide') ?? '1', 10);
  const slideIndex = Number.isFinite(rawSlide)
    ? Math.max(0, Math.min(section.slides.length - 1, rawSlide - 1))
    : 0;

  const currentSlide = section.slides[slideIndex] ?? section.slides[0];
  const maxFragments = currentSlide?.fragments ?? 0;

  const readingPath =
    sectionMeta?.path ?? `/${subject.id}/${module.id}/${topic.id}/${section.id}`;
  const readingSubjectTitle = sectionMeta?.subjectTitle ?? subject.title;

  const { sectionPosition, totalBookSections } = useMemo(() => {
    let total = 0;
    let pos = 0;
    for (const m of subject.modules) {
      for (const t of m.topics) {
        for (const s of t.sections) {
          total += 1;
          if (m.id === module.id && t.id === topic.id && s.id === section.id) {
            pos = total;
          }
        }
      }
    }
    return { sectionPosition: pos || undefined, totalBookSections: total || undefined };
  }, [subject.modules, module.id, topic.id, section.id]);
  const readingSectionNumber = sectionMeta?.sectionNumber ?? section.number;
  const readingSectionTitle = sectionMeta?.sectionTitle ?? section.title;
  const bookmarked = isBookmarked(readingPath);

  // Track last visited section & slide in localStorage
  useEffect(() => {
    recordVisit({
      path: readingPath,
      subjectTitle: readingSubjectTitle,
      sectionNumber: readingSectionNumber,
      sectionTitle: readingSectionTitle,
      slideIndex,
      totalSlides: section.slides.length,
    });
  }, [
    recordVisit,
    readingPath,
    readingSubjectTitle,
    readingSectionNumber,
    readingSectionTitle,
    slideIndex,
    section.slides.length,
  ]);

  const handleToggleBookmark = () => {
    toggleBookmark({
      path: readingPath,
      subjectTitle: readingSubjectTitle,
      sectionNumber: readingSectionNumber,
      sectionTitle: readingSectionTitle,
    });
  };

  // Auto-expand active module in left curriculum nav when module changes
  useEffect(() => {
    setExpandedModules((prev) => (prev[module.id] ? prev : { ...prev, [module.id]: true }));
  }, [module.id]);

  // Reset fragment step and scroll positions cleanly when switching articles/sections
  useEffect(() => {
    setFragmentStep(0);
    setOverviewOpen(false);
    setPresentNotesOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (slideBodyRef.current) slideBodyRef.current.scrollTop = 0;
    if (railRef.current) railRef.current.scrollTop = 0;
  }, [section.id]);

  // Reset scroll cleanly when changing slides in Guided Study / Present mode
  useEffect(() => {
    if (mode !== 'slide') return;
    if (presentMode) {
      if (slideBodyRef.current) slideBodyRef.current.scrollTop = 0;
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [currentSlide?.id, mode, presentMode]);

  // Handle scroll cleanly when toggling between Slide Mode and Reference Mode
  useEffect(() => {
    const prev = prevModeRef.current;
    prevModeRef.current = mode;
    if (prev === null || prev === mode) return;

    if (mode === 'slide') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (slideBodyRef.current) slideBodyRef.current.scrollTop = 0;
    } else {
      const targetId = slideIndex > 0 && currentSlide ? `slide-${currentSlide.id}` : null;
      const rafId = window.requestAnimationFrame(() => {
        if (targetId) {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'instant', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, [mode, slideIndex, currentSlide]);

  // Sync present-mode class on <body>
  useEffect(() => {
    const active = mode === 'slide' && presentMode;
    document.body.classList.toggle('present-mode', active);
    return () => {
      document.body.classList.remove('present-mode');
    };
  }, [mode, presentMode]);

  // GSAP directional slide entrance transition
  useGSAP(
    () => {
      if (mode !== 'slide' || !slideBodyRef.current || reducedMotion) return;
      gsap.fromTo(
        slideBodyRef.current,
        { opacity: 0, x: direction * 24 },
        { opacity: 1, x: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform' }
      );
    },
    { dependencies: [currentSlide?.id, mode] }
  );

  const isPresenterFlow = mode === 'slide' && presentMode;

  // GSAP takeaway bar reveal (always visible in Guided Study; revealed at last beat in Present Mode)
  const showTakeaway =
    Boolean(currentSlide?.takeaway) && (!isPresenterFlow || fragmentStep >= maxFragments);
  useGSAP(
    () => {
      if (!showTakeaway || !takeawayRef.current || reducedMotion) return;
      gsap.fromTo(
        takeawayRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    },
    { dependencies: [showTakeaway, currentSlide?.id] }
  );

  // GSAP overview grid staggered zoom entrance
  useGSAP(
    () => {
      if (!overviewOpen || !overviewGridRef.current || reducedMotion) return;
      const cards = overviewGridRef.current.querySelectorAll('.overview-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, stagger: 0.035, ease: 'power2.out' }
      );
    },
    { dependencies: [overviewOpen] }
  );

  const togglePresentMode = () => {
    setPresentMode((prev) => {
      const next = !prev;
      if (next) {
        setFragmentStep(0);
      } else {
        setPresentNotesOpen(false);
      }
      return next;
    });
  };

  const setMode = (nextMode: 'slide' | 'reference') => {
    setPreferredMode(nextMode);
    const next = new URLSearchParams(searchParams);
    if (nextMode === 'reference') {
      next.set('mode', 'reference');
      setPresentMode(false);
      setPresentNotesOpen(false);
      setOverviewOpen(false);
    } else {
      next.delete('mode');
      next.set('slide', String(slideIndex + 1));
    }
    setSearchParams(next, { replace: true });
  };

  const goToSlide = (idx: number, initialFragments?: number) => {
    const clamped = Math.max(0, Math.min(section.slides.length - 1, idx));
    setDirection(clamped >= slideIndex ? 1 : -1);
    const targetMax = section.slides[clamped]?.fragments ?? 0;
    setFragmentStep(
      initialFragments !== undefined ? Math.min(initialFragments, targetMax) : 0
    );
    const next = new URLSearchParams(searchParams);
    next.set('slide', String(clamped + 1));
    setSearchParams(next, { replace: true });
    setOverviewOpen(false);
    if (mode === 'reference') {
      const el = document.getElementById(`slide-${section.slides[clamped].id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepForward = () => {
    if (isPresenterFlow && fragmentStep < maxFragments) {
      setFragmentStep((f) => f + 1);
    } else if (slideIndex < section.slides.length - 1) {
      goToSlide(slideIndex + 1, 0);
    }
  };

  const stepBackward = () => {
    if (isPresenterFlow && fragmentStep > 0) {
      setFragmentStep((f) => f - 1);
    } else if (slideIndex > 0) {
      const prevMax = section.slides[slideIndex - 1]?.fragments ?? 0;
      goToSlide(slideIndex - 1, isPresenterFlow ? prevMax : 0);
    }
  };

  // Keyboard shortcuts in Guided Study & Present Mode:
  // → / Space / PageDown = next slide (or step fragment in Present Mode)
  // ← / PageUp = previous slide (or step back in Present Mode)
  // N = Toggle Guided Explanation (or Speaker Notes drawer in Present Mode) · O = Overview · F = Present Mode
  useEffect(() => {
    if (mode !== 'slide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isInteractive || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape') {
        if (overviewOpen) {
          e.preventDefault();
          setOverviewOpen(false);
        } else if (presentMode && presentNotesOpen) {
          e.preventDefault();
          setPresentNotesOpen(false);
        } else if (presentMode) {
          e.preventDefault();
          setPresentMode(false);
        }
        return;
      }

      if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setOverviewOpen((v) => !v);
        return;
      }

      if (overviewOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && target?.tagName !== 'BUTTON')) {
        e.preventDefault();
        stepForward();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        stepBackward();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        if (presentMode) {
          setPresentNotesOpen((v) => !v);
        } else {
          setGuideOpen((v) => !v);
        }
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        togglePresentMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const hideLeftNav = leftNavHidden || (mode === 'slide' && presentMode);
  const hideRightToc = railHidden || (mode === 'slide' && presentMode);
  const deckLayoutClass = [
    'deck-layout',
    hideLeftNav ? 'hide-left' : '',
    hideRightToc ? 'hide-right' : '',
    hideLeftNav && hideRightToc ? 'focus-mode' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const toggleModuleExpanded = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };
  const totalStepsInSlide = maxFragments + 1;
  const fractionalProgress = isPresenterFlow
    ? ((slideIndex + (fragmentStep + 1) / totalStepsInSlide) /
        Math.max(section.slides.length, 1)) *
      100
    : ((slideIndex + 1) / Math.max(section.slides.length, 1)) * 100;

  const hasMoreBeats = isPresenterFlow && fragmentStep < maxFragments;
  const isAtDeckEnd = slideIndex === section.slides.length - 1 && !hasMoreBeats;

  return (
    <SlidePlaybackContext.Provider
      value={{
        mode,
        fragmentStep: isPresenterFlow ? fragmentStep : 999,
        maxFragments,
        setFragmentStep,
        reducedMotion,
      }}
    >
      <div className={deckLayoutClass}>
        {!hideLeftNav && (
          <aside className="course-nav-rail no-print" aria-label="Subject topics and sections">
            <Link to={`/${subject.id}`} className="course-nav-subject-link">
              <span>{subject.title}</span>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                {subject.modules.length} Ch
              </span>
            </Link>

            <div className="course-nav-modules">
              {subject.modules.map((mod) => {
                const isOpen = Boolean(expandedModules[mod.id]);
                const isActiveMod = mod.id === module.id;
                return (
                  <div key={mod.id}>
                    <button
                      type="button"
                      className={`course-nav-mod-btn ${isActiveMod ? 'active' : ''}`}
                      onClick={() => toggleModuleExpanded(mod.id)}
                      aria-expanded={isOpen}
                    >
                      <span>
                        <span className="mono" style={{ opacity: 0.65, marginRight: 5 }}>
                          Ch {mod.number}
                        </span>
                        {mod.title}
                      </span>
                      {isOpen ? (
                        <ChevronDown size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <ChevronRight size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                      )}
                    </button>

                    {isOpen && (
                      <div className="course-nav-topics">
                        {mod.topics.map((t) => (
                          <div key={t.id}>
                            <div className="course-nav-topic-label">
                              {t.number} {t.title}
                            </div>
                            <div className="course-nav-sec-list">
                              {t.sections.map((sec) => {
                                const isCurrent =
                                  mod.id === module.id &&
                                  t.id === topic.id &&
                                  sec.id === section.id;
                                return (
                                  <Link
                                    key={sec.id}
                                    to={`/${subject.id}/${mod.id}/${t.id}/${sec.id}`}
                                    className={`course-nav-sec-link ${isCurrent ? 'current' : ''}`}
                                  >
                                    <span className="mono" style={{ opacity: 0.65, flexShrink: 0 }}>
                                      {sec.number}
                                    </span>
                                    <span>{sec.title}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        <div className={`deck-main ${mode === 'slide' ? 'deck-main--slide' : ''}`}>
          <div className="deck-toolbar no-print">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {!presentMode && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setLeftNavHidden((h) => !h)}
                  title={leftNavHidden ? 'Show topics sidebar' : 'Hide topics sidebar'}
                  aria-label={leftNavHidden ? 'Show topics sidebar' : 'Hide topics sidebar'}
                >
                  {leftNavHidden ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
                </button>
              )}

              <div className="mode-segmented" role="tablist" aria-label="Reading mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'slide'}
                  className={`mode-btn ${mode === 'slide' ? 'active' : ''}`}
                  onClick={() => setMode('slide')}
                >
                  <Presentation size={14} />
                  <span>Guided Study</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'reference'}
                  className={`mode-btn ${mode === 'reference' ? 'active' : ''}`}
                  onClick={() => setMode('reference')}
                >
                  <ScrollText size={14} />
                  <span>Reference Mode</span>
                </button>
              </div>
            </div>

            <div className="slide-nav-controls">
              <button
                type="button"
                className={`icon-btn ${bookmarked ? 'active bookmark-btn--saved' : ''}`}
                onClick={handleToggleBookmark}
                aria-pressed={bookmarked}
                title={bookmarked ? 'Remove section bookmark' : 'Bookmark this section'}
              >
                {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
              </button>

              {mode === 'slide' ? (
                <>
                  <button
                    type="button"
                    className={`icon-btn ${overviewOpen ? 'active' : ''}`}
                    onClick={() => setOverviewOpen((v) => !v)}
                    title="Slide Overview Grid (O)"
                  >
                    <LayoutGrid size={14} />
                    <span>Overview</span>
                    <kbd className="kbd-hint">O</kbd>
                  </button>
                  {presentMode ? (
                    <button
                      type="button"
                      className={`icon-btn ${presentNotesOpen ? 'active' : ''}`}
                      onClick={() => setPresentNotesOpen((v) => !v)}
                      title="Toggle Speaker Notes drawer (N)"
                    >
                      <BookOpen size={14} />
                      <span>Speaker Notes</span>
                      <kbd className="kbd-hint">N</kbd>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={`icon-btn ${guideOpen ? 'active' : ''}`}
                      onClick={() => setGuideOpen((v) => !v)}
                      title="Toggle inline Guided Explanation (N)"
                    >
                      <BookOpen size={14} />
                      <span>{guideOpen ? 'Guide On' : 'Guide Off'}</span>
                      <kbd className="kbd-hint">N</kbd>
                    </button>
                  )}
                  <button
                    type="button"
                    className={`icon-btn ${presentMode ? 'active' : ''}`}
                    onClick={togglePresentMode}
                    title={presentMode ? 'Exit Present Mode (Esc)' : 'Presentation Mode with Beat Reveals (F)'}
                  >
                    {presentMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                    <span>{presentMode ? 'Exit Present' : 'Present'}</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => window.print()}
                  title="Print reference view"
                >
                  <Printer size={14} />
                  <span>Print</span>
                </button>
              )}

              {!presentMode && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setRailHidden((h) => !h)}
                  title={railHidden ? 'Show table of contents' : 'Hide table of contents'}
                  aria-label={railHidden ? 'Show table of contents' : 'Hide table of contents'}
                >
                  {railHidden ? <PanelRightOpen size={15} /> : <PanelRightClose size={15} />}
                </button>
              )}
            </div>
          </div>

          {mode === 'slide' && currentSlide ? (
            <div className="slide-stage-wrap">
              <article className="slide-canvas">
                <div className="slide-progress-track" aria-hidden="true">
                  <div
                    className="slide-progress-fill"
                    style={{ width: `${fractionalProgress}%` }}
                  />
                </div>

                <header className="slide-canvas-head">
                  <div className="slide-eyebrow">
                    <span>
                      §{section.number} · Slide {slideIndex + 1} / {section.slides.length}
                    </span>
                    {isPresenterFlow && maxFragments > 0 && (
                      <span className="beat-pill">
                        Beat {fragmentStep} / {maxFragments}
                      </span>
                    )}
                    {currentSlide.tag && <span>· {currentSlide.tag}</span>}
                    <DepthBadge depth={section.depth} short />
                  </div>
                  <h2 className="slide-title">{currentSlide.title}</h2>
                  {currentSlide.subtitle && (
                    <p className="slide-subtitle">{currentSlide.subtitle}</p>
                  )}
                </header>

                <div ref={slideBodyRef} className="slide-canvas-body">
                  {!presentMode && slideIndex === 0 && (
                    <SectionNarrativeBrief
                      module={module}
                      topic={topic}
                      section={section}
                      sectionPosition={sectionPosition}
                      totalBookSections={totalBookSections}
                    />
                  )}
                  <div className="slide-visual-pane" key={currentSlide.id}>
                    {renderSlideVisual(currentSlide, 'slide')}
                  </div>
                  {!presentMode && guideOpen && currentSlide.notes && (
                    <section
                      className="slide-guided-explanation"
                      aria-label="Guided self-study explanation"
                    >
                      <div className="slide-guided-head">
                        <BookOpen size={14} />
                        <span>Guided Explanation &amp; Self-Study Walkthrough</span>
                      </div>
                      <div className="study-notes">{currentSlide.notes}</div>
                      <SlideReferences slide={currentSlide} />
                    </section>
                  )}
                </div>

                {showTakeaway && currentSlide.takeaway && (
                  <div ref={takeawayRef} className="slide-takeaway-bar">
                    <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span>{currentSlide.takeaway}</span>
                  </div>
                )}

                <footer className="slide-canvas-footer">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="slide-dots" role="tablist" aria-label="Slide selector">
                      {section.slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === slideIndex}
                          aria-label={`Slide ${idx + 1}: ${s.title}`}
                          className={`slide-dot ${idx === slideIndex ? 'active' : ''}`}
                          onClick={() => goToSlide(idx, 0)}
                        />
                      ))}
                    </div>
                    <div className="slide-kbd-legend">
                      {isPresenterFlow ? (
                        <>
                          <span>Space / → Step</span>
                          <span>·</span>
                          <span>N Notes</span>
                          <span>·</span>
                          <span>O Overview</span>
                          <span>·</span>
                          <span>Esc Exit Present</span>
                        </>
                      ) : (
                        <>
                          <span>→ Next Slide</span>
                          <span>·</span>
                          <span>N Toggle Guide</span>
                          <span>·</span>
                          <span>O Overview</span>
                          <span>·</span>
                          <span>F Present</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="slide-nav-controls">
                    {hasMoreBeats && (
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setFragmentStep(maxFragments)}
                        title="Reveal all beats on this slide immediately"
                      >
                        <Eye size={14} />
                        <span>Reveal All</span>
                      </button>
                    )}

                    <button
                      type="button"
                      className="icon-btn"
                      disabled={slideIndex === 0 && (!isPresenterFlow || fragmentStep === 0)}
                      onClick={stepBackward}
                      title={isPresenterFlow ? 'Previous beat / slide (←)' : 'Previous slide (←)'}
                    >
                      <ChevronLeft size={15} />
                      <span>Back</span>
                    </button>

                    {!isAtDeckEnd ? (
                      <button
                        type="button"
                        className="step-btn primary"
                        style={{ height: 34, padding: '0 0.85rem', fontSize: '0.83rem' }}
                        onClick={stepForward}
                        title={hasMoreBeats ? 'Reveal next beat (Space / →)' : 'Next slide (→)'}
                      >
                        <span>
                          {hasMoreBeats
                            ? `Reveal (${fragmentStep + 1}/${maxFragments})`
                            : 'Next Slide'}
                        </span>
                        <ChevronRight size={15} />
                      </button>
                    ) : nextSection ? (
                      <Link
                        to={nextSection.to}
                        className="step-btn primary"
                        style={{
                          height: 34,
                          padding: '0 0.85rem',
                          fontSize: '0.83rem',
                          color: '#fff',
                        }}
                      >
                        <span>Next Section</span>
                        <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <button type="button" className="icon-btn" disabled>
                        <span>End of Deck</span>
                      </button>
                    )}
                  </div>
                </footer>
              </article>

              {!presentMode && (prevSection || nextSection) && (
                <div className="slide-section-mini-nav no-print">
                  {prevSection ? (
                    <Link to={prevSection.to}>
                      <ArrowLeft size={13} />
                      <span>Prev section: {prevSection.label}</span>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {nextSection ? (
                    <Link to={nextSection.to}>
                      <span>Next section: {nextSection.label}</span>
                      <ArrowRight size={13} />
                    </Link>
                  ) : (
                    <span />
                  )}
                </div>
              )}

              {/* Visual Slide Overview Modal (O) */}
              {overviewOpen && (
                <div
                  className="overview-backdrop"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Slide overview"
                  onMouseDown={(e) => {
                    if (e.target === e.currentTarget) setOverviewOpen(false);
                  }}
                >
                  <div className="overview-modal">
                    <div className="overview-head">
                      <div>
                        <div className="slide-eyebrow" style={{ marginBottom: '0.15rem' }}>
                          <LayoutGrid size={13} />
                          <span>
                            Deck Overview · §{section.number} ({section.slides.length} slides)
                          </span>
                        </div>
                        <div style={{ fontWeight: 650, fontSize: '1rem' }}>{section.title}</div>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setOverviewOpen(false)}
                        aria-label="Close overview"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <div ref={overviewGridRef} className="overview-grid">
                      {section.slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`overview-card ${idx === slideIndex ? 'active' : ''}`}
                          onClick={() => goToSlide(idx, 0)}
                        >
                          <div className="overview-card-top">
                            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)' }}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {s.tag && <span className="status-pill">{s.tag}</span>}
                          </div>
                          <div className="overview-card-title">{s.title}</div>
                          {s.subtitle && (
                            <div className="overview-card-sub">{s.subtitle}</div>
                          )}
                          <div className="overview-card-meta">
                            <span>{s.fragments ? `${s.fragments} progressive beats` : 'Interactive / Direct'}</span>
                            {idx === slideIndex && (
                              <span style={{ color: 'var(--accent)', fontWeight: 650 }}>Current</span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Slide-Over Speaker Notes Drawer (Present Mode N) */}
              {presentMode && presentNotesOpen && (
                <div
                  className="notes-drawer-backdrop"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Speaker study notes"
                  onMouseDown={(e) => {
                    if (e.target === e.currentTarget) setPresentNotesOpen(false);
                  }}
                >
                  <aside className="notes-drawer">
                    <div className="notes-drawer-head">
                      <div>
                        <div className="slide-eyebrow" style={{ marginBottom: '0.15rem' }}>
                          <BookOpen size={13} />
                          <span>
                            Speaker Notes · Slide {slideIndex + 1} / {section.slides.length}
                          </span>
                        </div>
                        <div style={{ fontWeight: 650, fontSize: '0.95rem' }}>
                          {currentSlide.title}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setPresentNotesOpen(false)}
                        aria-label="Close speaker notes"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <div className="notes-drawer-body">
                      <div className="study-notes">{currentSlide.notes}</div>
                      <SlideReferences slide={currentSlide} />
                    </div>
                  </aside>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="ref-stack">
                <div style={{ marginBottom: '0.25rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '0.4rem',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--accent)',
                        fontWeight: 600,
                      }}
                    >
                      §{section.number}
                    </span>
                    <DepthBadge depth={section.depth} />
                  </div>
                  <h1
                    style={{
                      margin: '0 0 0.45rem',
                      fontSize: '1.75rem',
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {section.title}
                  </h1>
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--text-muted)',
                      maxWidth: '72ch',
                    }}
                  >
                    {section.summary}
                  </p>
                  <div style={{ marginTop: '0.85rem' }}>
                    <SectionNarrativeBrief
                      module={module}
                      topic={topic}
                      section={section}
                      sectionPosition={sectionPosition}
                      totalBookSections={totalBookSections}
                      compact
                    />
                  </div>
                </div>

                {section.slides.map((slide, idx) => (
                  <article
                    key={slide.id}
                    id={`slide-${slide.id}`}
                    className="ref-slide-card"
                  >
                    <header className="slide-header">
                      <div className="slide-eyebrow">
                        <span>
                          {section.number}.{idx + 1}
                        </span>
                        {slide.tag && <span>· {slide.tag}</span>}
                      </div>
                      <h2 className="slide-title">{slide.title}</h2>
                      {slide.subtitle && (
                        <p className="slide-subtitle">{slide.subtitle}</p>
                      )}
                    </header>

                    <div className="visual-stage">
                      {renderSlideVisual(slide, 'reference')}
                    </div>

                    <div className="study-notes">{slide.notes}</div>
                    <SlideReferences slide={slide} />
                  </article>
                ))}
              </div>

              <nav
                className="section-footer-nav no-print"
                aria-label="Section navigation"
              >
                {prevSection ? (
                  <Link to={prevSection.to} className="footer-nav-link">
                    <span className="footer-nav-dir">← Previous Section</span>
                    <span className="footer-nav-label">{prevSection.label}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {prevSection.sublabel}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextSection && (
                  <Link
                    to={nextSection.to}
                    className="footer-nav-link"
                    style={{ textAlign: 'right' }}
                  >
                    <span className="footer-nav-dir">Next Section →</span>
                    <span className="footer-nav-label">{nextSection.label}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {nextSection.sublabel}
                    </span>
                  </Link>
                )}
              </nav>
            </>
          )}
        </div>

        {!hideRightToc && (
          <aside ref={railRef} className="slide-outline-rail no-print" aria-label="On this page table of contents">
            <div className="rail-section-meta">
              <div className="rail-section-num">
                On This Page · §{section.number}
              </div>
              <h1 className="rail-section-title">{section.title}</h1>
              <DepthBadge depth={section.depth} />
              {section.prerequisites && section.prerequisites.length > 0 && (
                <div className="rail-prereqs">
                  <strong>Prerequisites:</strong> {section.prerequisites.join('; ')}
                </div>
              )}
            </div>

            <div>
              <div className="rail-group-label">Slides ({section.slides.length})</div>
              <div className="rail-slides">
                {section.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`rail-slide-btn ${
                      mode === 'slide' && idx === slideIndex ? 'active' : ''
                    }`}
                    onClick={() => goToSlide(idx, 0)}
                  >
                    <span className="rail-slide-idx">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{s.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </SlidePlaybackContext.Provider>
  );
}
