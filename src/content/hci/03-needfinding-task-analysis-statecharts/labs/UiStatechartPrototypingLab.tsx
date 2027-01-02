import { useState } from 'react';
import { RotateCcw, RefreshCw, Trash2, Undo2, WifiOff, AlertTriangle, CheckCircle2, Inbox } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type UiState =
  | 'empty'
  | 'loading'
  | 'ready'
  | 'optimistic_delete'
  | 'error_retry'
  | 'offline_queued';

interface Item {
  id: string;
  label: string;
}

const INITIAL_ITEMS: Item[] = [
  { id: '1', label: 'Checkout Flow Prototype v3' },
  { id: '2', label: 'Card-Sorting Synthesis (n=24)' },
  { id: '3', label: 'Onboarding Task Tree' },
];

export function UiStatechartPrototypingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [state, setState] = useState<UiState>('ready');
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [deletedItem, setDeletedItem] = useState<Item | null>(null);
  const [history, setHistory] = useState<string[]>(['Mounted in READY (3 items loaded)']);
  const [simulateFailure, setSimulateFailure] = useState<boolean>(false);
  const [offline, setOffline] = useState<boolean>(false);

  const pushLog = (msg: string) => {
    setHistory((prev) => [msg, ...prev].slice(0, 6));
  };

  const handleRefresh = () => {
    setState('loading');
    pushLog('Event: FETCH_REQUEST -> LOADING (disable duplicate submit)');
  };

  const handleFetchResolve = () => {
    if (offline) {
      setState('offline_queued');
      pushLog('Guard: navigator.onLine == false -> OFFLINE_QUEUED');
      return;
    }
    if (simulateFailure) {
      setState('error_retry');
      pushLog('Event: FETCH_ERR (503) -> ERROR_RETRY (preserve stale data)');
      return;
    }
    if (items.length === 0) {
      setState('empty');
      pushLog('Event: FETCH_OK (0 rows) -> EMPTY (show primary CTA)');
    } else {
      setState('ready');
      pushLog(`Event: FETCH_OK (${items.length} rows) -> READY`);
    }
  };

  const handleDeleteFirst = () => {
    if (items.length === 0) return;
    const victim = items[0];
    setDeletedItem(victim);
    setItems((prev) => prev.slice(1));
    setState('optimistic_delete');
    pushLog(`Event: DELETE("${victim.label}") -> OPTIMISTIC_DELETE (Undo window open)`);
  };

  const handleUndo = () => {
    if (!deletedItem) return;
    setItems((prev) => [deletedItem, ...prev]);
    pushLog(`Event: UNDO -> restored "${deletedItem.label}" -> READY`);
    setDeletedItem(null);
    setState('ready');
  };

  const handleCommitDelete = () => {
    if (offline) {
      setState('offline_queued');
      pushLog('Event: COMMIT_WAIT -> OFFLINE_QUEUED (sync on reconnect)');
      return;
    }
    if (simulateFailure && deletedItem) {
      setItems((prev) => [deletedItem, ...prev]);
      setDeletedItem(null);
      setState('error_retry');
      pushLog('Event: DELETE_500 -> ROLLBACK item & enter ERROR_RETRY');
      return;
    }
    const nextEmpty = items.length === 0;
    setDeletedItem(null);
    setState(nextEmpty ? 'empty' : 'ready');
    pushLog(`Event: DELETE_ACK -> ${nextEmpty ? 'EMPTY' : 'READY'}`);
  };

  const handleCreateSample = () => {
    const newItem: Item = { id: String(Date.now()), label: 'New Contextual Interview Note' };
    setItems((prev) => [newItem, ...prev]);
    setState('ready');
    pushLog('Event: CREATE_ITEM -> READY (1+ items present)');
  };

  const reset = () => {
    setItems(INITIAL_ITEMS);
    setDeletedItem(null);
    setState('ready');
    setSimulateFailure(false);
    setOffline(false);
    setHistory(['Reset to READY (3 items loaded)']);
  };

  const nodes: { id: UiState; label: string; col: number; row: number }[] = [
    { id: 'loading', label: 'LOADING', col: 1, row: 1 },
    { id: 'ready', label: 'READY', col: 2, row: 1 },
    { id: 'empty', label: 'EMPTY', col: 3, row: 1 },
    { id: 'optimistic_delete', label: 'OPTIMISTIC', col: 2, row: 2 },
    { id: 'error_retry', label: 'ERROR_RETRY', col: 1, row: 2 },
    { id: 'offline_queued', label: 'OFFLINE_Q', col: 3, row: 2 },
  ];

  const transition = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="Explicit UI Statechart Simulator (No Impossible States)"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${simulateFailure ? 'danger-active' : ''}`}
            onClick={() => setSimulateFailure((v) => !v)}
          >
            503 Fault: {simulateFailure ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`step-btn ${offline ? 'danger-active' : ''}`}
            onClick={() => setOffline((v) => !v)}
          >
            <WifiOff size={12} /> Offline: {offline ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
        {/* Left: Statechart nodes */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Finite State Machine (Exactly One Active State)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem' }}>
            {nodes.map((n) => {
              const active = state === n.id;
              const isBad = n.id === 'error_retry' || n.id === 'offline_queued';
              const isWarn = n.id === 'loading' || n.id === 'optimistic_delete';
              const fg = isBad ? 'var(--danger)' : isWarn ? 'var(--warn)' : 'var(--ok)';
              const bg = active ? (isBad ? 'var(--danger-soft)' : isWarn ? 'var(--warn-soft)' : 'var(--ok-soft)') : 'var(--bg-subtle)';
              const bd = active ? fg : 'var(--border)';
              return (
                <div
                  key={n.id}
                  style={{
                    padding: '0.55rem 0.4rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `${active ? 2 : 1}px solid ${bd}`,
                    background: bg,
                    textAlign: 'center',
                    transition,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.73rem', fontWeight: active ? 700 : 500, color: active ? fg : 'var(--text-muted)' }}>
                    {n.label}
                  </div>
                  <div style={{ fontSize: '0.67rem', color: 'var(--text-faint)', marginTop: 2 }}>
                    {active ? 'ACTIVE' : 'idle'}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '0.7rem' }}>
            <div className="panel-box-title" style={{ textTransform: 'none', marginBottom: '0.35rem' }}>
              Trigger Valid Events
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              <button type="button" className="step-btn" onClick={handleRefresh} disabled={state === 'loading'}>
                <RefreshCw size={12} /> Fetch
              </button>
              {state === 'loading' && (
                <button type="button" className="step-btn primary" onClick={handleFetchResolve}>
                  Resolve Fetch
                </button>
              )}
              {(state === 'ready' || state === 'error_retry') && items.length > 0 && (
                <button type="button" className="step-btn" onClick={handleDeleteFirst}>
                  <Trash2 size={12} /> Optimistic Delete
                </button>
              )}
              {state === 'optimistic_delete' && (
                <>
                  <button type="button" className="step-btn active" onClick={handleUndo}>
                    <Undo2 size={12} /> Undo Delete
                  </button>
                  <button type="button" className="step-btn primary" onClick={handleCommitDelete}>
                    Commit Server ACK
                  </button>
                </>
              )}
              {(state === 'empty' || state === 'ready') && (
                <button type="button" className="step-btn" onClick={handleCreateSample}>
                  + Create Artifact
                </button>
              )}
              {state === 'offline_queued' && (
                <button
                  type="button"
                  className="step-btn active"
                  onClick={() => {
                    setOffline(false);
                    setState(items.length === 0 ? 'empty' : 'ready');
                    pushLog('Event: RECONNECT_FLUSH -> synced queued mutations');
                  }}
                >
                  Reconnect &amp; Sync
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Simulated UI Preview */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Rendered UI Surface (State: <span className="mono">{state}</span>)
          </div>

          {state === 'loading' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', padding: '0.4rem 0' }}>
              {[1, 2, 3].map((k) => (
                <div key={k} style={{ height: 28, borderRadius: 'var(--radius-xs)', background: 'var(--bg-muted)', opacity: 0.7 }} />
              ))}
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Skeleton preserves layout geometry (zero CLS). Click &ldquo;Resolve Fetch&rdquo;.
              </div>
            </div>
          )}

          {state === 'empty' && (
            <div style={{ textAlign: 'center', padding: '0.9rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
              <Inbox size={22} style={{ color: 'var(--text-faint)' }} />
              <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 4 }}>No research artifacts yet</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
                Empty states teach the first step instead of showing a blank box.
              </div>
            </div>
          )}

          {(state === 'ready' || state === 'optimistic_delete' || state === 'error_retry' || state === 'offline_queued') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {state === 'error_retry' && (
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.77rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <AlertTriangle size={14} /> Server 503 — previous snapshot preserved; failed delete rolled back.
                </div>
              )}
              {state === 'offline_queued' && (
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.77rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <WifiOff size={14} /> Offline — changes queued locally and will flush on reconnect.
                </div>
              )}
              {state === 'optimistic_delete' && deletedItem && (
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.77rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span>Deleted &ldquo;{deletedItem.label}&rdquo; (pending ACK)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>UNDO</span>
                </div>
              )}
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '0.42rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-subtle)',
                    fontSize: '0.8rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{item.label}</span>
                  <CheckCircle2 size={13} style={{ color: 'var(--ok)' }} />
                </div>
              ))}
              {items.length === 0 && (
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  List momentarily empty during optimistic grace window.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Transition log */}
      <div className="panel-box">
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          Event &amp; Guard Transition Log
        </div>
        <div className="mono" style={{ fontSize: '0.74rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {history.map((entry, idx) => (
            <div key={`${entry}-${idx}`} style={{ opacity: idx === 0 ? 1 : 0.72 }}>
              {idx === 0 ? '▸ ' : '  '}
              {entry}
            </div>
          ))}
        </div>
      </div>
    </CustomLab>
  );
}
