import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  CheckCircle2,
  Fingerprint,
  Lock,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'value-safe' | 'value-mutable' | 'entity';

interface MoneyItem {
  id: number;
  label: string;
  amount: number;
  currency: 'USD' | 'EUR';
  hashBucket: number;
}

interface EntityRecord {
  entityId: string;
  holder: string;
  balance: number;
  version: number;
}

function computeBucket(amount: number, currency: string): number {
  let h = 17;
  h = h * 31 + Math.trunc(amount);
  for (let i = 0; i < currency.length; i++) {
    h = h * 31 + currency.charCodeAt(i);
  }
  return Math.abs(h) % 8;
}

function computeEntityBucket(entityId: string): number {
  let h = 23;
  for (let i = 0; i < entityId.length; i++) {
    h = h * 31 + entityId.charCodeAt(i);
  }
  return Math.abs(h) % 8;
}

export function InvariantValueEntityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('value-safe');
  const [useSmartCtor, setUseSmartCtor] = useState(true);

  const [inputAmount, setInputAmount] = useState('100');
  const [inputCurrency, setInputCurrency] = useState<'USD' | 'EUR'>('USD');
  const [statusMsg, setStatusMsg] = useState(
    'Create or mutate objects to test invariant enforcement, equality, and HashSet bucket survival.'
  );
  const [statusTone, setStatusTone] = useState<'ok' | 'warn' | 'danger'>('ok');

  // Value object state stored inside a simulated 8-bucket HashSet
  const [items, setItems] = useState<MoneyItem[]>([
    {
      id: 1,
      label: 'Money(100, USD)',
      amount: 100,
      currency: 'USD',
      hashBucket: computeBucket(100, 'USD'),
    },
    {
      id: 2,
      label: 'Money(25, EUR)',
      amount: 25,
      currency: 'EUR',
      hashBucket: computeBucket(25, 'EUR'),
    },
  ]);
  const [nextId, setNextId] = useState(3);
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  // Entity state (identity-bearing)
  const [entityA, setEntityA] = useState<EntityRecord>({
    entityId: 'acct-1042',
    holder: 'Alice',
    balance: 500,
    version: 1,
  });
  const [entityB, setEntityB] = useState<EntityRecord>({
    entityId: 'acct-1042',
    holder: 'Alice (Renamed)',
    balance: 725,
    version: 2,
  });

  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bannerRef.current || reducedMotion) return;
    gsap.fromTo(
      bannerRef.current,
      { opacity: 0.45, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [statusMsg, reducedMotion]);

  const handleReset = () => {
    setItems([
      {
        id: 1,
        label: 'Money(100, USD)',
        amount: 100,
        currency: 'USD',
        hashBucket: computeBucket(100, 'USD'),
      },
      {
        id: 2,
        label: 'Money(25, EUR)',
        amount: 25,
        currency: 'EUR',
        hashBucket: computeBucket(25, 'EUR'),
      },
    ]);
    setNextId(3);
    setInputAmount('100');
    setInputCurrency('USD');
    setLookupResult(null);
    setEntityA({ entityId: 'acct-1042', holder: 'Alice', balance: 500, version: 1 });
    setEntityB({ entityId: 'acct-1042', holder: 'Alice (Renamed)', balance: 725, version: 2 });
    setStatusTone('ok');
    setStatusMsg('State reset to clean initial objects satisfying amount >= 0 and stable hash buckets.');
  };

  const handleCreateMoney = () => {
    const parsed = Number(inputAmount);
    if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
      setStatusTone('danger');
      setStatusMsg('Rejected: amount must be an integer (cents/minor units, never IEEE-754 float).');
      return;
    }
    if (useSmartCtor && parsed < 0) {
      setStatusTone('ok');
      setStatusMsg(
        `Smart constructor blocked Money(${parsed}, ${inputCurrency}). Invariant (amount >= 0) stayed intact.`
      );
      return;
    }
    if (!useSmartCtor && parsed < 0) {
      const bucket = computeBucket(parsed, inputCurrency);
      setItems((prev) => [
        ...prev,
        {
          id: nextId,
          label: `Money(${parsed}, ${inputCurrency})`,
          amount: parsed,
          currency: inputCurrency,
          hashBucket: bucket,
        },
      ]);
      setNextId((n) => n + 1);
      setStatusTone('danger');
      setStatusMsg(
        `Invariant VIOLATED! Raw constructor allowed negative Money(${parsed}, ${inputCurrency}) into memory.`
      );
      return;
    }

    const bucket = computeBucket(parsed, inputCurrency);
    const duplicate = items.find((x) => x.amount === parsed && x.currency === inputCurrency);
    if (duplicate) {
      setStatusTone('warn');
      setStatusMsg(
        `Structural equality match: Money(${parsed}, ${inputCurrency}) equals existing entry in bucket ${duplicate.hashBucket}. Set deduplicated it.`
      );
      return;
    }

    setItems((prev) => [
      ...prev,
      {
        id: nextId,
        label: `Money(${parsed}, ${inputCurrency})`,
        amount: parsed,
        currency: inputCurrency,
        hashBucket: bucket,
      },
    ]);
    setNextId((n) => n + 1);
    setStatusTone('ok');
    setStatusMsg(
      `Constructed valid Money(${parsed}, ${inputCurrency}) and placed in bucket ${bucket}.`
    );
  };

  const handleMutateFirstInPlace = () => {
    if (items.length === 0) return;
    if (mode === 'value-safe') {
      const original = items[0];
      const replacement: MoneyItem = {
        id: nextId,
        label: `Money(${original.amount + 50}, ${original.currency})`,
        amount: original.amount + 50,
        currency: original.currency,
        hashBucket: computeBucket(original.amount + 50, original.currency),
      };
      setItems((prev) => [...prev, replacement]);
      setNextId((n) => n + 1);
      setStatusTone('ok');
      setStatusMsg(
        `Immutable Value Object returned a NEW instance ${replacement.label} in bucket ${replacement.hashBucket}. Original stayed safely in bucket ${original.hashBucket}.`
      );
      return;
    }

    setItems((prev) =>
      prev.map((item, idx) =>
        idx === 0
          ? {
              ...item,
              amount: item.amount + 50,
              label: `Money(${item.amount + 50}, ${item.currency})`,
              // hashBucket intentionally stays STALE to demonstrate orphaned key bug!
            }
          : item
      )
    );
    const oldBucket = items[0].hashBucket;
    const newBucket = computeBucket(items[0].amount + 50, items[0].currency);
    setStatusTone('danger');
    setStatusMsg(
      `ORPHANED KEY BUG: Object mutated to ${items[0].amount + 50} ${items[0].currency}, so its new hash is bucket ${newBucket}, while it still sits inside bucket ${oldBucket}!`
    );
  };

  const handleLookupFirst = () => {
    if (items.length === 0) return;
    const target = items[0];
    const probeBucket = computeBucket(target.amount, target.currency);
    const found = probeBucket === target.hashBucket;
    if (found) {
      setLookupResult(
        `contains(${target.label}) probed bucket ${probeBucket} -> FOUND (matches stored bucket ${target.hashBucket}).`
      );
      setStatusTone('ok');
      setStatusMsg(`HashSet lookup succeeded in O(1) at bucket ${probeBucket}.`);
    } else {
      setLookupResult(
        `contains(${target.label}) probed bucket ${probeBucket} -> FALSE! Object is stranded in bucket ${target.hashBucket}.`
      );
      setStatusTone('danger');
      setStatusMsg(
        `Silent data loss: object IS in the set memory, yet set.contains(x) returned FALSE because hash shifted from ${target.hashBucket} to ${probeBucket}!`
      );
    }
  };

  const sameEntityId = entityA.entityId === entityB.entityId;
  const entityBucketA = computeEntityBucket(entityA.entityId);
  const entityBucketB = computeEntityBucket(entityB.entityId);

  return (
    <CustomLab
      title="Invariant, Value Object & Entity Hash-Contract Simulator"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={handleReset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
        <button
          type="button"
          className={`step-btn ${mode === 'value-safe' ? 'active' : ''}`}
          onClick={() => {
            setMode('value-safe');
            setLookupResult(null);
            setStatusTone('ok');
            setStatusMsg('Mode: Immutable Value Object. Edits create a new instance with a fresh hash.');
          }}
        >
          <Lock size={13} /> Immutable Value Object
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'value-mutable' ? 'danger-active' : ''}`}
          onClick={() => {
            setMode('value-mutable');
            setLookupResult(null);
            setStatusTone('warn');
            setStatusMsg('Mode: Mutable Value Object (Anti-Pattern). Mutate item #1 and then run Lookup.');
          }}
        >
          <Unlock size={13} /> Mutable Value (Buggy Hash)
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'entity' ? 'active' : ''}`}
          onClick={() => {
            setMode('entity');
            setStatusTone('ok');
            setStatusMsg('Mode: Entity (Identity Equality). Compare two snapshots sharing the same immutable ID.');
          }}
        >
          <Fingerprint size={13} /> Entity (Identity-Bearing)
        </button>
      </div>

      <div
        ref={bannerRef}
        className={`lab-banner ${
          statusTone === 'danger'
            ? 'lab-banner--danger'
            : statusTone === 'warn'
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
          {statusTone === 'danger' ? (
            <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : statusTone === 'warn' ? (
            <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          )}
          <span>{statusMsg}</span>
        </div>
      </div>

      {mode !== 'entity' ? (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">1. Constructor Guard &amp; Mutation Controls</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
                <input
                  type="checkbox"
                  checked={useSmartCtor}
                  onChange={(e) => setUseSmartCtor(e.target.checked)}
                />
                <span>
                  Enforce smart constructor invariant (<code>amount &gt;= 0</code>)
                </span>
              </label>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <input
                  type="number"
                  value={inputAmount}
                  onChange={(e) => setInputAmount(e.target.value)}
                  aria-label="Amount in minor units"
                  style={{
                    width: 105,
                    padding: '0.4rem 0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                  }}
                />
                <select
                  value={inputCurrency}
                  onChange={(e) => setInputCurrency(e.target.value as 'USD' | 'EUR')}
                  aria-label="Currency"
                  style={{
                    padding: '0.4rem 0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                  }}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
                <button type="button" className="step-btn primary" onClick={handleCreateMoney}>
                  <Plus size={13} /> Construct Money
                </button>
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Try constructing <code>-50 USD</code> with the smart constructor ON vs. OFF.
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '0.65rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <button type="button" className="step-btn" onClick={handleMutateFirstInPlace}>
                  {mode === 'value-safe' ? 'Add +50 (Return Copy)' : 'Mutate Item #1 (+50 in place)'}
                </button>
                <button type="button" className="step-btn" onClick={handleLookupFirst}>
                  Run set.contains(Item #1)
                </button>
              </div>

              {lookupResult && (
                <div
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    padding: '0.5rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {lookupResult}
                </div>
              )}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">2. Simulated 8-Bucket HashSet</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem' }}>
              {Array.from({ length: 8 }, (_, bucket) => {
                const occupants = items.filter((it) => it.hashBucket === bucket);
                return (
                  <div
                    key={bucket}
                    style={{
                      padding: '0.45rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: occupants.length > 0 ? 'var(--bg-subtle)' : 'var(--bg)',
                      minHeight: 48,
                    }}
                  >
                    <div
                      className="mono"
                      style={{ fontSize: '0.7rem', color: 'var(--text-faint)', marginBottom: '0.2rem' }}
                    >
                      Bucket [{bucket}]
                    </div>
                    {occupants.length === 0 ? (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>empty</div>
                    ) : (
                      occupants.map((occ) => {
                        const expected = computeBucket(occ.amount, occ.currency);
                        const orphaned = expected !== occ.hashBucket;
                        const invalid = occ.amount < 0;
                        return (
                          <div
                            key={occ.id}
                            className="mono"
                            style={{
                              fontSize: '0.73rem',
                              padding: '0.18rem 0.35rem',
                              borderRadius: 4,
                              marginTop: '0.2rem',
                              background:
                                orphaned || invalid ? 'var(--danger-soft)' : 'var(--ok-soft)',
                              border: `1px solid ${
                                orphaned || invalid ? 'var(--danger-border)' : 'var(--ok-border)'
                              }`,
                              color: orphaned || invalid ? 'var(--danger)' : 'var(--ok)',
                            }}
                          >
                            {occ.label}
                            {orphaned ? ` (wants [${expected}])` : ''}
                            {invalid ? ' (BAD INV!)' : ''}
                          </div>
                        );
                      })
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Snapshot A (Earlier State)</div>
            <div className="kv-list">
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>entityId (immutable)</span>
                <input
                  type="text"
                  value={entityA.entityId}
                  onChange={(e) => setEntityA((p) => ({ ...p, entityId: e.target.value }))}
                  className="mono"
                  style={{
                    width: 130,
                    padding: '0.2rem 0.4rem',
                    borderRadius: 4,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                  }}
                />
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>holder</span>
                <span className="mono">{entityA.holder}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>balance</span>
                <span className="mono">${entityA.balance}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>hash(entityId) bucket</span>
                <span className="mono">[{entityBucketA}]</span>
              </div>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Snapshot B (Later Mutable State)</div>
            <div className="kv-list">
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>entityId (immutable)</span>
                <input
                  type="text"
                  value={entityB.entityId}
                  onChange={(e) => setEntityB((p) => ({ ...p, entityId: e.target.value }))}
                  className="mono"
                  style={{
                    width: 130,
                    padding: '0.2rem 0.4rem',
                    borderRadius: 4,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                  }}
                />
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>holder</span>
                <span className="mono">{entityB.holder}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>balance</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span className="mono">${entityB.balance}</span>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setEntityB((p) => ({ ...p, balance: p.balance + 100, version: p.version + 1 }))}
                  >
                    +$100
                  </button>
                </div>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>hash(entityId) bucket</span>
                <span className="mono">[{entityBucketB}]</span>
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${sameEntityId ? 'lab-banner--ok' : 'lab-banner--warn'}`}
            style={{ gridColumn: '1 / -1' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
              {sameEntityId ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--warn)' }} />
              )}
              <span>
                <strong>A.equals(B) = {sameEntityId ? 'TRUE' : 'FALSE'}</strong> —{' '}
                {sameEntityId
                  ? `Even though holder and balance differ ($${entityA.balance} vs $${entityB.balance}), both represent the same Entity (${entityA.entityId}). Hash bucket [${entityBucketA}] stays stable across every balance update.`
                  : `Different IDs (${entityA.entityId} vs ${entityB.entityId}) represent distinct Entities even if all mutable fields matched.`}
              </span>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
