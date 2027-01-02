import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GitBranch, Grid3X3, Play, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'expression' | 'statemachine';

type ParadigmId = 'oop' | 'visitor' | 'adt' | 'algebra';

interface ParadigmSpec {
  id: ParadigmId;
  name: string;
  tagline: string;
  addVariantOldFiles: number;
  addVariantNewFiles: number;
  addVariantStaticSafe: boolean;
  addOpOldFiles: number;
  addOpNewFiles: number;
  addOpStaticSafe: boolean;
  dispatchCostNs: string;
  summary: string;
}

const PARADIGMS: ParadigmSpec[] = [
  {
    id: 'oop',
    name: 'OOP Subtyping',
    tagline: 'Interface methods on each node class',
    addVariantOldFiles: 0,
    addVariantNewFiles: 1,
    addVariantStaticSafe: true,
    addOpOldFiles: 4,
    addOpNewFiles: 0,
    addOpStaticSafe: true,
    dispatchCostNs: '1.8 ns (vtable)',
    summary: 'Open for new data variants (Lit, Add, Mul, Div). Adding a new operation forces edits across every concrete class.',
  },
  {
    id: 'visitor',
    name: 'Visitor Pattern',
    tagline: 'Double dispatch via accept(v) / visitX()',
    addVariantOldFiles: 4,
    addVariantNewFiles: 1,
    addVariantStaticSafe: true,
    addOpOldFiles: 0,
    addOpNewFiles: 1,
    addOpStaticSafe: true,
    dispatchCostNs: '3.9 ns (2× vtable)',
    summary: 'Inverts OOP: easy to add operations (Eval, Pretty, TypeCheck), painful to add data variants because Visitor lists every node.',
  },
  {
    id: 'adt',
    name: 'Closed ADT + match',
    tagline: 'Rust enum / Java sealed + exhaustive switch',
    addVariantOldFiles: 4,
    addVariantNewFiles: 0,
    addVariantStaticSafe: true,
    addOpOldFiles: 0,
    addOpNewFiles: 1,
    addOpStaticSafe: true,
    dispatchCostNs: '0.9 ns (jump table)',
    summary: 'Zero boilerplate and cache-friendly inline enum layout. Compiler guarantees exhaustiveness, yet adding a variant hits every match.',
  },
  {
    id: 'algebra',
    name: 'Object Algebras',
    tagline: 'Generic factory interface ExprAlg<E>',
    addVariantOldFiles: 0,
    addVariantNewFiles: 1,
    addVariantStaticSafe: true,
    addOpOldFiles: 0,
    addOpNewFiles: 1,
    addOpStaticSafe: true,
    dispatchCostNs: '2.4 ns (interface)',
    summary: 'Solves both axes in nominal OOP without modifying existing code: extend ExprAlg for new variants, implement it for new operations.',
  },
];

const BASE_VARIANTS = ['Lit', 'Add', 'Neg'];
const EXTRA_VARIANTS = ['Mul', 'Pow'];
const BASE_OPS = ['eval', 'print'];
const EXTRA_OPS = ['countNodes', 'typeCheck'];

type OrderState = 'Draft' | 'Authorized' | 'Paid' | 'Shipped' | 'Cancelled' | 'Refunded';
type OrderEvent = 'authorize' | 'capture' | 'ship' | 'cancel' | 'refund';

interface TransitionRule {
  from: OrderState;
  event: OrderEvent;
  to: OrderState;
  guard: string;
  guardCheck: (ctx: { paymentOk: boolean; hasStock: boolean; withinWindow: boolean }) => boolean;
  action: string;
}

const TRANSITION_TABLE: TransitionRule[] = [
  {
    from: 'Draft',
    event: 'authorize',
    to: 'Authorized',
    guard: 'paymentOk && hasStock',
    guardCheck: (c) => c.paymentOk && c.hasStock,
    action: 'reserveInventory() + holdFunds()',
  },
  {
    from: 'Draft',
    event: 'cancel',
    to: 'Cancelled',
    guard: 'always',
    guardCheck: () => true,
    action: 'releaseDraft()',
  },
  {
    from: 'Authorized',
    event: 'capture',
    to: 'Paid',
    guard: 'paymentOk',
    guardCheck: (c) => c.paymentOk,
    action: 'captureFunds() + emit OrderPaid',
  },
  {
    from: 'Authorized',
    event: 'cancel',
    to: 'Cancelled',
    guard: 'always',
    guardCheck: () => true,
    action: 'voidHold() + releaseInventory()',
  },
  {
    from: 'Paid',
    event: 'ship',
    to: 'Shipped',
    guard: 'hasStock',
    guardCheck: (c) => c.hasStock,
    action: 'createShipment() + emit OrderShipped',
  },
  {
    from: 'Paid',
    event: 'refund',
    to: 'Refunded',
    guard: 'withinWindow',
    guardCheck: (c) => c.withinWindow,
    action: 'issueRefund() + restock()',
  },
  {
    from: 'Shipped',
    event: 'refund',
    to: 'Refunded',
    guard: 'withinWindow',
    guardCheck: (c) => c.withinWindow,
    action: 'createRma() + issueRefund()',
  },
];

const ALL_STATES: OrderState[] = ['Draft', 'Authorized', 'Paid', 'Shipped', 'Cancelled', 'Refunded'];
const ALL_EVENTS: OrderEvent[] = ['authorize', 'capture', 'ship', 'cancel', 'refund'];

export function ExpressionProblemStateLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('expression');

  // Expression Problem state
  const [paradigmId, setParadigmId] = useState<ParadigmId>('oop');
  const [addedVariants, setAddedVariants] = useState<string[]>([]);
  const [addedOps, setAddedOps] = useState<string[]>([]);
  const [lastAction, setLastAction] = useState<string>('Baseline: 3 AST variants × 2 operations.');

  // State machine state
  const [orderState, setOrderState] = useState<OrderState>('Draft');
  const [paymentOk, setPaymentOk] = useState(true);
  const [hasStock, setHasStock] = useState(true);
  const [withinWindow, setWithinWindow] = useState(true);
  const [stateImpl, setStateImpl] = useState<'table' | 'classes'>('table');
  const [trace, setTrace] = useState<{ msg: string; tone: 'ok' | 'danger' | 'warn' }[]>([
    { msg: 'Initialized order in state Draft (0 transitions applied).', tone: 'ok' },
  ]);

  const cardRef = useRef<HTMLDivElement>(null);
  const paradigm = PARADIGMS.find((p) => p.id === paradigmId) ?? PARADIGMS[0];

  const allVariants = [...BASE_VARIANTS, ...addedVariants];
  const allOps = [...BASE_OPS, ...addedOps];

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [mode, paradigmId, orderState, reducedMotion]);

  const toggleVariant = (v: string) => {
    setAddedVariants((prev) => {
      const exists = prev.includes(v);
      const next = exists ? prev.filter((x) => x !== v) : [...prev, v];
      setLastAction(
        exists
          ? `Removed variant ${v}.`
          : `Added variant ${v}: ${
              paradigm.addVariantOldFiles === 0
                ? '0 existing files modified (open extension!).'
                : `${paradigm.addVariantOldFiles} existing files must be edited.`
            }`
      );
      return next;
    });
  };

  const toggleOp = (op: string) => {
    setAddedOps((prev) => {
      const exists = prev.includes(op);
      const next = exists ? prev.filter((x) => x !== op) : [...prev, op];
      setLastAction(
        exists
          ? `Removed operation ${op}.`
          : `Added operation ${op}: ${
              paradigm.addOpOldFiles === 0
                ? '0 existing files modified (open extension!).'
                : `${paradigm.addOpOldFiles} existing files must be edited.`
            }`
      );
      return next;
    });
  };

  const fireEvent = (ev: OrderEvent) => {
    const rule = TRANSITION_TABLE.find((r) => r.from === orderState && r.event === ev);
    if (!rule) {
      setTrace((prev) => [
        {
          msg: `REJECTED (${orderState}, ${ev}): no row in transition table — state stays ${orderState}.`,
          tone: 'danger',
        },
        ...prev.slice(0, 5),
      ]);
      return;
    }
    const ok = rule.guardCheck({ paymentOk, hasStock, withinWindow });
    if (!ok) {
      setTrace((prev) => [
        {
          msg: `GUARD FAILED (${orderState}, ${ev}) [${rule.guard}] — state stays ${orderState}.`,
          tone: 'warn',
        },
        ...prev.slice(0, 5),
      ]);
      return;
    }
    setOrderState(rule.to);
    setTrace((prev) => [
      {
        msg: `${rule.from} --[${ev}]--> ${rule.to} | action: ${rule.action}`,
        tone: 'ok',
      },
      ...prev.slice(0, 5),
    ]);
  };

  const resetAll = () => {
    if (mode === 'expression') {
      setAddedVariants([]);
      setAddedOps([]);
      setLastAction('Reset to baseline 3 variants × 2 operations.');
    } else {
      setOrderState('Draft');
      setPaymentOk(true);
      setHasStock(true);
      setWithinWindow(true);
      setTrace([{ msg: 'Reset order to Draft.', tone: 'ok' }]);
    }
  };

  const cellNeedsEdit = (variant: string, op: string) => {
    const isNewVar = addedVariants.includes(variant);
    const isNewOp = addedOps.includes(op);
    if (paradigm.id === 'oop' && isNewOp && !isNewVar) return true;
    if ((paradigm.id === 'visitor' || paradigm.id === 'adt') && isNewVar && !isNewOp) return true;
    return false;
  };

  const cellCountEdited = allVariants.reduce(
    (acc, v) => acc + allOps.filter((o) => cellNeedsEdit(v, o)).length,
    0
  );

  const actions = (
    <>
      <button
        type="button"
        className={`step-btn ${mode === 'expression' ? 'active' : ''}`}
        onClick={() => setMode('expression')}
      >
        <Grid3X3 size={13} /> Expression Problem
      </button>
      <button
        type="button"
        className={`step-btn ${mode === 'statemachine' ? 'active' : ''}`}
        onClick={() => setMode('statemachine')}
      >
        <GitBranch size={13} /> State vs Table
      </button>
      <button type="button" className="step-btn" onClick={resetAll}>
        <RotateCcw size={13} /> Reset
      </button>
    </>
  );

  return (
    <CustomLab title="Expression Problem & State Machine Sandbox" badge="Interactive Lab" actions={actions}>
      <div ref={cardRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {mode === 'expression' ? (
          <>
            <div className="step-pills">
              {PARADIGMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${paradigmId === p.id ? 'active' : ''}`}
                  onClick={() => setParadigmId(p.id)}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Add AST Data Variants (Rows)</div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.45rem' }}>
                  {EXTRA_VARIANTS.map((v) => {
                    const active = addedVariants.includes(v);
                    return (
                      <button
                        key={v}
                        type="button"
                        className={`step-btn ${active ? 'active' : ''}`}
                        onClick={() => toggleVariant(v)}
                      >
                        {active ? '−' : '+'} {v}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Add Operations (Columns)</div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.45rem' }}>
                  {EXTRA_OPS.map((op) => {
                    const active = addedOps.includes(op);
                    return (
                      <button
                        key={op}
                        type="button"
                        className={`step-btn ${active ? 'active' : ''}`}
                        onClick={() => toggleOp(op)}
                      >
                        {active ? '−' : '+'} {op}()
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: 'left',
                        padding: '0.45rem 0.6rem',
                        borderBottom: '1px solid var(--border-strong)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      Variant \ Op
                    </th>
                    {allOps.map((op) => (
                      <th
                        key={op}
                        style={{
                          padding: '0.45rem 0.6rem',
                          borderBottom: '1px solid var(--border-strong)',
                          color: addedOps.includes(op) ? 'var(--accent)' : 'var(--text)',
                        }}
                      >
                        {op}()
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allVariants.map((variant) => {
                    const isNewVar = addedVariants.includes(variant);
                    return (
                      <tr key={variant}>
                        <td
                          style={{
                            padding: '0.45rem 0.6rem',
                            borderBottom: '1px solid var(--border)',
                            fontWeight: 700,
                            color: isNewVar ? 'var(--teal)' : 'var(--text)',
                          }}
                        >
                          {variant}
                        </td>
                        {allOps.map((op) => {
                          const isNewOp = addedOps.includes(op);
                          const edited = cellNeedsEdit(variant, op);
                          const brandNew = isNewVar || isNewOp;
                          const bg = edited
                            ? 'var(--danger-soft)'
                            : brandNew
                            ? 'var(--ok-soft)'
                            : 'var(--bg-subtle)';
                          const fg = edited
                            ? 'var(--danger)'
                            : brandNew
                            ? 'var(--ok)'
                            : 'var(--text-secondary)';
                          const label = edited
                            ? 'EDIT OLD'
                            : brandNew
                            ? 'NEW ONLY'
                            : 'UNCHANGED';
                          return (
                            <td
                              key={`${variant}-${op}`}
                              style={{
                                textAlign: 'center',
                                padding: '0.45rem 0.6rem',
                                borderBottom: '1px solid var(--border)',
                                background: bg,
                                color: fg,
                                fontWeight: 650,
                              }}
                            >
                              {label}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Existing Cells Reopened</div>
                <div
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: cellCountEdited > 0 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {cellCountEdited}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {cellCountEdited === 0 ? 'Zero existing code edited' : 'Requires modifying existing files'}
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Typical Dispatch</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {paradigm.dispatchCostNs}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{paradigm.tagline}</div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Status</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {lastAction}
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.55rem 0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {cellCountEdited > 0 ? (
                <ShieldAlert size={15} color="var(--danger)" />
              ) : (
                <ShieldCheck size={15} color="var(--ok)" />
              )}
              <span>
                <strong>{paradigm.name}:</strong> {paradigm.summary}
              </span>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${stateImpl === 'table' ? 'active' : ''}`}
                  onClick={() => setStateImpl('table')}
                >
                  Transition Table ({TRANSITION_TABLE.length} rows)
                </button>
                <button
                  type="button"
                  className={`step-pill ${stateImpl === 'classes' ? 'active' : ''}`}
                  onClick={() => setStateImpl('classes')}
                >
                  State Pattern ({ALL_STATES.length} classes × {ALL_EVENTS.length} methods)
                </button>
              </div>
              <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                Current State:{' '}
                <strong style={{ color: 'var(--accent)' }}>{orderState}</strong>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Guard Flags</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem', fontSize: '0.8rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={paymentOk} onChange={(e) => setPaymentOk(e.target.checked)} />
                    <span>paymentOk = {String(paymentOk)}</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={hasStock} onChange={(e) => setHasStock(e.target.checked)} />
                    <span>hasStock = {String(hasStock)}</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={withinWindow} onChange={(e) => setWithinWindow(e.target.checked)} />
                    <span>withinWindow = {String(withinWindow)}</span>
                  </label>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Dispatch Event</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                  {ALL_EVENTS.map((ev) => {
                    const rule = TRANSITION_TABLE.find((r) => r.from === orderState && r.event === ev);
                    return (
                      <button
                        key={ev}
                        type="button"
                        className={`step-btn ${rule ? 'primary' : ''}`}
                        onClick={() => fireEvent(ev)}
                      >
                        <Play size={12} /> {ev}()
                      </button>
                    );
                  })}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                  {stateImpl === 'table'
                    ? 'O(1) table lookup: missing rows fail closed with explicit rejection.'
                    : `6 concrete classes × 5 methods = 30 handlers (23 boilerplate throw/no-op stubs).`}
                </div>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0.4rem 0.55rem', borderBottom: '1px solid var(--border-strong)' }}>From</th>
                    <th style={{ textAlign: 'left', padding: '0.4rem 0.55rem', borderBottom: '1px solid var(--border-strong)' }}>Event</th>
                    <th style={{ textAlign: 'left', padding: '0.4rem 0.55rem', borderBottom: '1px solid var(--border-strong)' }}>Guard</th>
                    <th style={{ textAlign: 'left', padding: '0.4rem 0.55rem', borderBottom: '1px solid var(--border-strong)' }}>To</th>
                    <th style={{ textAlign: 'left', padding: '0.4rem 0.55rem', borderBottom: '1px solid var(--border-strong)' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSITION_TABLE.map((row) => {
                    const isCurrentFrom = row.from === orderState;
                    const guardOk = row.guardCheck({ paymentOk, hasStock, withinWindow });
                    return (
                      <tr
                        key={`${row.from}-${row.event}`}
                        style={{
                          background: isCurrentFrom
                            ? guardOk
                              ? 'var(--ok-soft)'
                              : 'var(--warn-soft)'
                            : 'transparent',
                        }}
                      >
                        <td style={{ padding: '0.35rem 0.55rem', borderBottom: '1px solid var(--border)', fontWeight: isCurrentFrom ? 700 : 400 }}>
                          {row.from}
                        </td>
                        <td style={{ padding: '0.35rem 0.55rem', borderBottom: '1px solid var(--border)', color: 'var(--accent)' }}>
                          {row.event}
                        </td>
                        <td style={{ padding: '0.35rem 0.55rem', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                          {row.guard}
                        </td>
                        <td style={{ padding: '0.35rem 0.55rem', borderBottom: '1px solid var(--border)', fontWeight: 650 }}>
                          {row.to}
                        </td>
                        <td style={{ padding: '0.35rem 0.55rem', borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                          {row.action}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="panel-box">
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={13} /> Transition Audit Log
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', marginTop: '0.35rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
                {trace.map((item, idx) => (
                  <div
                    key={`${idx}-${item.msg}`}
                    style={{
                      color:
                        item.tone === 'danger'
                          ? 'var(--danger)'
                          : item.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)',
                    }}
                  >
                    {item.msg}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
