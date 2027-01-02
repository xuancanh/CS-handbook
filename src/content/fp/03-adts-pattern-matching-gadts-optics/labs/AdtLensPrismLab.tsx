import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Eye, PenLine, RotateCcw, Layers, CheckCircle2, AlertCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Payment =
  | { kind: 'Card'; last4: string; billingCity: string }
  | { kind: 'Cash' };

interface OrderState {
  id: string;
  customer: {
    name: string;
    payment: Payment;
  };
  totalCents: number;
}

const INITIAL_CARD: OrderState = {
  id: 'ORD-42',
  customer: {
    name: 'Ada Lovelace',
    payment: { kind: 'Card', last4: '4242', billingCity: 'London' },
  },
  totalCents: 12900,
};

const INITIAL_CASH: OrderState = {
  id: 'ORD-42',
  customer: {
    name: 'Ada Lovelace',
    payment: { kind: 'Cash' },
  },
  totalCents: 12900,
};

const CITIES = ['London', 'Zurich', 'Tokyo', 'Austin'];

// Composed Lens -> Lens -> Prism -> Lens optics operations (pure, immutable)
function viewBillingCity(order: OrderState): string | null {
  const pay = order.customer.payment;
  if (pay.kind === 'Card') return pay.billingCity;
  return null;
}

function overBillingCity(order: OrderState, fn: (city: string) => string): { next: OrderState; matched: boolean } {
  const pay = order.customer.payment;
  if (pay.kind !== 'Card') {
    return { next: order, matched: false };
  }
  return {
    matched: true,
    next: {
      ...order,
      customer: {
        ...order.customer,
        payment: {
          ...pay,
          billingCity: fn(pay.billingCity),
        },
      },
    },
  };
}

export function AdtLensPrismLab() {
  const { reducedMotion } = useSlidePlayback();
  const [original, setOriginal] = useState<OrderState>(INITIAL_CARD);
  const [updated, setUpdated] = useState<OrderState>(INITIAL_CARD);
  const [lastOp, setLastOp] = useState<string>('Initial immutable state loaded (Card variant active).');
  const [matched, setMatched] = useState<boolean>(true);
  const [cityIdx, setCityIdx] = useState<number>(1);
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outRef.current || reducedMotion) return;
    gsap.fromTo(
      outRef.current,
      { opacity: 0.55, y: 5 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [updated, lastOp, reducedMotion]);

  const handleToggleVariant = () => {
    const nextOrig = original.customer.payment.kind === 'Card' ? INITIAL_CASH : INITIAL_CARD;
    setOriginal(nextOrig);
    setUpdated(nextOrig);
    setMatched(true);
    setLastOp(`Switched sum-type variant to ${nextOrig.customer.payment.kind}. Original & updated reset.`);
  };

  const handleView = () => {
    const res = viewBillingCity(updated);
    if (res !== null) {
      setMatched(true);
      setLastOp(`preview(composedOptic, order)  ==>  Some("${res}")`);
    } else {
      setMatched(false);
      setLastOp(`preview(composedOptic, order)  ==>  None (Prism _Card did not match Cash!)`);
    }
  };

  const handleSetCity = () => {
    const nextCity = CITIES[cityIdx % CITIES.length];
    setCityIdx((i) => i + 1);
    const res = overBillingCity(updated, () => nextCity);
    setUpdated(res.next);
    setMatched(res.matched);
    if (res.matched) {
      setLastOp(`set(composedOptic, "${nextCity}", order) cloned only the 3 spine records; original stayed "${viewBillingCity(original)}"!`);
    } else {
      setLastOp(`set(composedOptic, "${nextCity}", order) was a safe NO-OP (Cash variant has no billingCity).`);
    }
  };

  const handleUpperCity = () => {
    const res = overBillingCity(updated, (c) => c.toUpperCase());
    setUpdated(res.next);
    setMatched(res.matched);
    if (res.matched) {
      setLastOp(`over(composedOptic, toUpper, order) transformed city immutably via Lens+Prism composition.`);
    } else {
      setLastOp(`over(composedOptic, toUpper, order) safely returned original Cash order unchanged.`);
    }
  };

  const handleReset = () => {
    setUpdated(original);
    setMatched(true);
    setLastOp('Reset updated snapshot back to original.');
  };

  const opticMatched = updated.customer.payment.kind === 'Card';

  return (
    <CustomLab
      title="Composed Optics Lab: Lens . Lens . Prism . Lens"
      badge="Immutable Updater"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={handleToggleVariant}>
            Switch Payment: {original.customer.payment.kind === 'Card' ? 'Card -> Cash' : 'Cash -> Card'}
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div
          className="panel-box"
          style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
        >
          <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
            <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
            Composed Optic Path
          </div>
          <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ padding: '0.15rem 0.45rem', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--accent-border)' }}>
              Lens: customer
            </span>
            <span>∘</span>
            <span style={{ padding: '0.15rem 0.45rem', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--accent-border)' }}>
              Lens: payment
            </span>
            <span>∘</span>
            <span style={{ padding: '0.15rem 0.45rem', borderRadius: 4, background: opticMatched ? 'var(--purple-soft)' : 'var(--danger-soft)', border: `1px solid ${opticMatched ? 'var(--purple-border)' : 'var(--danger-border)'}`, color: opticMatched ? 'var(--purple)' : 'var(--danger)' }}>
              Prism: _Card
            </span>
            <span>∘</span>
            <span style={{ padding: '0.15rem 0.45rem', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--accent-border)' }}>
              Lens: billingCity
            </span>
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Composing a <strong>Lens</strong> (product field) with a <strong>Prism</strong> (sum branch) automatically yields an{' '}
            <strong>Affine Traversal</strong> (0 or 1 focus — safe on both Card and Cash!).
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={handleView}>
            <Eye size={13} /> preview (read)
          </button>
          <button type="button" className="step-btn primary" onClick={handleSetCity}>
            <PenLine size={13} /> set next city
          </button>
          <button type="button" className="step-btn" onClick={handleUpperCity}>
            <PenLine size={13} /> over(toUpper)
          </button>
        </div>

        <div
          ref={outRef}
          className={`lab-banner ${matched ? 'lab-banner--ok' : 'lab-banner--warn'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}
        >
          {matched ? (
            <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          ) : (
            <AlertCircle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
          )}
          <span className="mono">{lastOp}</span>
        </div>

        <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Original Snapshot (Untouched!)</div>
            <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', lineHeight: 1.45, overflowX: 'auto' }}>
              {JSON.stringify(original, null, 2)}
            </pre>
          </div>
          <div className="panel-box" style={{ minWidth: 0, borderColor: updated === original ? 'var(--border-strong)' : 'var(--ok-border)' }}>
            <div className="panel-box-title" style={{ color: updated === original ? 'var(--text-muted)' : 'var(--ok)' }}>
              Updated Snapshot {updated === original ? '(same reference)' : '(new spine, shared leaves)'}
            </div>
            <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', lineHeight: 1.45, overflowX: 'auto' }}>
              {JSON.stringify(updated, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
