import { useState } from 'react';
import { GitBranch, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabView = 'compose' | 'swiftui';

interface ListItem {
  id: string;
  label: string;
  localCount: number;
}

const BASE_ITEMS: ListItem[] = [
  { id: 'u1', label: 'Ada', localCount: 1 },
  { id: 'u2', label: 'Grace', localCount: 3 },
  { id: 'u3', label: 'Linus', localCount: 5 },
];

export function ComposeSlotSwiftUiGraphLab() {
  const { reducedMotion } = useSlidePlayback();
  const [view, setView] = useState<LabView>('compose');

  // Shared state controls
  const [showBanner, setShowBanner] = useState(true);
  const [keyedMode, setKeyedMode] = useState(true);
  const [items, setItems] = useState<ListItem[]>(BASE_ITEMS);
  const [count, setCount] = useState(0);
  const [eventLog, setEventLog] = useState(
    'Toggle the conditional banner, insert at top, or increment count to inspect Gap-Buffer slots and AttributeGraph identity.'
  );

  // Compose Gap-Buffer representation
  const bannerSlots = showBanner ? ['Group(Banner)', 'remember(dismissed)'] : [];
  const listSlots = items.map((it) => `Group(${keyedMode ? it.id : 'pos'}):${it.label}[${it.localCount}]`);
  const gapStart = showBanner ? 3 : 1;
  const gapWidth = showBanner ? 2 : 4;
  const slotArray: { label: string; kind: 'header' | 'banner' | 'gap' | 'item' }[] = [
    { label: 'RootGroup', kind: 'header' },
    ...bannerSlots.map((b) => ({ label: b, kind: 'banner' as const })),
    ...Array.from({ length: gapWidth }, (_, i) => ({ label: `GAP[${i}]`, kind: 'gap' as const })),
    ...listSlots.map((l) => ({ label: l, kind: 'item' as const })),
  ];

  const handleToggleBanner = () => {
    const next = !showBanner;
    setShowBanner(next);
    setEventLog(
      view === 'compose'
        ? next
          ? 'Inserted 2 banner slots AT the gap cursor in O(1) — zero tail array shift!'
          : 'Widened the gap by 2 slots to remove Banner in O(1) — trailing slots untouched!'
        : next
          ? 'SwiftUI flipped _ConditionalContent<Banner, EmptyView> branch to .true -> created fresh Banner @State.'
          : 'SwiftUI flipped _ConditionalContent branch to .false -> DESTROYED Banner @State!'
    );
  };

  const handlePrependItem = () => {
    const nextId = `u${items.length + 1}`;
    const newItem: ListItem = { id: nextId, label: `New#${items.length + 1}`, localCount: 0 };
    if (keyedMode) {
      setItems([newItem, ...items]);
      setEventLog(
        `KEYED insert "${newItem.id}": moved existing groups intact! Ada/Grace/Linus kept their local counts (1, 3, 5).`
      );
    } else {
      // Simulate unkeyed positional corruption: state stays stuck at index 0,1,2
      const shifted = [newItem, ...items];
      const corrupted = shifted.map((it, idx) => ({
        ...it,
        localCount: items[idx] ? items[idx].localCount : 0,
      }));
      setItems(corrupted);
      setEventLog(
        'UNKEYED BUG! New item stole Ada\'s localCount=1 at index 0; every row shifted onto the wrong state!'
      );
    }
  };

  const handleReset = () => {
    setShowBanner(true);
    setKeyedMode(true);
    setItems(BASE_ITEMS);
    setCount(0);
    setEventLog('Reset to initial composition / AttributeGraph state.');
  };

  const transition = reducedMotion ? undefined : { transition: 'all 200ms ease' };

  return (
    <CustomLab
      title="Compose Slot Table vs. SwiftUI AttributeGraph Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${view === 'compose' ? 'active' : ''}`}
            onClick={() => setView('compose')}
          >
            <Layers size={13} /> Compose Slot Table
          </button>
          <button
            type="button"
            className={`step-btn ${view === 'swiftui' ? 'active' : ''}`}
            onClick={() => setView('swiftui')}
          >
            <GitBranch size={13} /> SwiftUI AttributeGraph
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <button type="button" className="step-btn primary" onClick={handleToggleBanner}>
            {showBanner ? 'Hide Banner' : 'Show Banner'} (Conditional)
          </button>
          <button type="button" className="step-btn" onClick={handlePrependItem}>
            Prepend Row to List
          </button>
          <button type="button" className="step-btn" onClick={() => setCount((c) => c + 1)}>
            Increment count ({count})
          </button>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', marginLeft: 'auto', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={keyedMode}
              onChange={(e) => setKeyedMode(e.target.checked)}
            />
            Explicit Identity (<code>key(id)</code> / <code>ForEach(id:)</code>)
          </label>
        </div>

        {view === 'compose' ? (
          <div className="panel-box">
            <div className="panel-box-title">
              Flat Slot Table (Gap Buffer) — gapStart={gapStart}, gapEnd={gapStart + gapWidth}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {slotArray.map((slot, idx) => {
                const bg =
                  slot.kind === 'gap'
                    ? 'var(--bg-subtle)'
                    : slot.kind === 'banner'
                      ? 'var(--purple-soft)'
                      : slot.kind === 'header'
                        ? 'var(--accent-soft)'
                        : 'var(--ok-soft)';
                const bd =
                  slot.kind === 'gap'
                    ? '1px dashed var(--border-strong)'
                    : slot.kind === 'banner'
                      ? '1px solid var(--purple-border)'
                      : slot.kind === 'header'
                        ? '1px solid var(--accent-border)'
                        : '1px solid var(--ok-border)';
                const fg =
                  slot.kind === 'gap'
                    ? 'var(--text-faint)'
                    : slot.kind === 'banner'
                      ? 'var(--purple)'
                      : slot.kind === 'header'
                        ? 'var(--accent)'
                        : 'var(--ok)';
                return (
                  <div
                    key={`${idx}-${slot.label}`}
                    className="mono"
                    style={{
                      padding: '0.45rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      background: bg,
                      border: bd,
                      color: fg,
                      fontSize: '0.7rem',
                      ...transition,
                    }}
                  >
                    <div style={{ fontSize: '0.62rem', opacity: 0.7 }}>[{idx}]</div>
                    <div style={{ fontWeight: slot.kind === 'gap' ? 500 : 700 }}>{slot.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
            }}
          >
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Structural Identity Tree</div>
              <div className="mono" style={{ fontSize: '0.74rem', lineHeight: 1.65 }}>
                <div>ScreenRoot (id: stable)</div>
                <div style={{ paddingLeft: 14, color: 'var(--accent)' }}>
                  ├─ CounterText (count = {count}) [dirty only when count changes]
                </div>
                <div style={{ paddingLeft: 14, color: showBanner ? 'var(--purple)' : 'var(--danger)' }}>
                  ├─ _ConditionalContent&lt;Banner, Empty&gt;:{' '}
                  <strong>{showBanner ? 'TRUE (mounted)' : 'FALSE (@State destroyed)'}</strong>
                </div>
                <div style={{ paddingLeft: 14, color: keyedMode ? 'var(--ok)' : 'var(--warn)' }}>
                  └─ ForEach ({keyedMode ? 'Explicit id: u1, u2...' : 'UNKEYED index 0, 1...'})
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Mounted Row State Nodes</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {items.map((it, idx) => (
                  <div
                    key={keyedMode ? it.id : `idx-${idx}`}
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.35rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      background: keyedMode ? 'var(--ok-soft)' : 'var(--warn-soft)',
                      border: `1px solid ${keyedMode ? 'var(--ok-border)' : 'var(--warn-border)'}`,
                      fontSize: '0.74rem',
                      ...transition,
                    }}
                  >
                    <span>
                      [{keyedMode ? it.id : `pos=${idx}`}] {it.label}
                    </span>
                    <strong>@State localCount = {it.localCount}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div
          className={`lab-banner ${!keyedMode && eventLog.includes('BUG') ? 'lab-banner--danger' : 'lab-banner--ok'}`}
          style={{ fontSize: '0.82rem' }}
        >
          <Sparkles size={15} />
          <span>{eventLog}</span>
        </div>
      </div>
    </CustomLab>
  );
}
