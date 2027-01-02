import { useMemo, useState } from 'react';
import { ArrowRightLeft, CheckCircle2, ShieldAlert, ShieldCheck, Waypoints } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'merkle' | 'trust' | 'intent';

function toyHash(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return ((h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0'));
}

interface BridgeModel {
  id: string;
  name: string;
  trust: string;
  latency: string;
  l1Gas: string;
  blastRadius: string;
  attack: string;
  tone: 'danger' | 'warn' | 'accent' | 'ok';
}

const BRIDGE_MODELS: BridgeModel[] = [
  {
    id: 'multisig',
    name: 'Externally Verified (5-of-9 Multisig)',
    trust: 'Honest 5/9 custodians',
    latency: '~10 sec – 2 min',
    l1Gas: '~65k gas',
    blastRadius: 'Total TVL drain (Ronin $625M)',
    attack: 'Steal 5 signer keys via phishing/RPC compromise.',
    tone: 'danger',
  },
  {
    id: 'optimistic',
    name: 'Optimistic Bridge (Watcher Window)',
    trust: '1-of-N honest watcher',
    latency: '30 min – 7 days',
    l1Gas: '~120k gas',
    blastRadius: 'High if all watchers censored',
    attack: 'Suppress fraud report during challenge window.',
    tone: 'warn',
  },
  {
    id: 'sync',
    name: 'Altair Sync Committee (512 BLS)',
    trust: '2/3 of 512 sampled validators',
    latency: '~12 min (finality)',
    l1Gas: '~350k–800k gas',
    blastRadius: 'Economic stake < full Ethereum set',
    attack: 'Bribe 342 committee members (~$50M–$1B+).',
    tone: 'accent',
  },
  {
    id: 'zk',
    name: 'ZK Light Client (SNARK Consensus)',
    trust: 'Full origin chain consensus + ZK math',
    latency: '~1–15 min',
    l1Gas: '~250k gas (O(1))',
    blastRadius: 'Verifier / circuit bug only',
    attack: 'Must break consensus OR find circuit soundness bug.',
    tone: 'ok',
  },
];

const INTENT_STEPS = [
  { title: '1. User Signs ERC-7683 Order', detail: 'Alice signs off-chain intent: "Sell 1 ETH on Arbitrum → Receive ≥ 2,990 USDC on Base before deadline." Zero bridge gas yet.' },
  { title: '2. Origin Escrow Locks Funds', detail: 'OriginSettler locks Alice’s 1 ETH until either a Solver proves delivery on Base or the deadline expires (auto-refund).' },
  { title: '3. Solver Fills Destination Immediately', detail: 'A competing Solver pays Alice 2,995 USDC out of its own Base inventory in ~2 seconds! Alice is done.' },
  { title: '4. Cross-Chain Proof Settles Escrow', detail: 'A batch proof (light client / canonical message) proves Base fill occurred. OriginSettler releases 1 ETH + fee spread to Solver.' },
];

export function BridgeLightClientVerifyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('merkle');

  // Merkle SPV state
  const [txAmount, setTxAmount] = useState('100');
  const [tamperSibling, setTamperSibling] = useState(false);

  // Trust comparator state
  const [selectedBridge, setSelectedBridge] = useState<string>('zk');

  // ERC-7683 intent state
  const [intentIdx, setIntentIdx] = useState(0);
  const [fraudFill, setFraudFill] = useState(false);

  const merkle = useMemo(() => {
    const leaf0 = toyHash('tx:bridge:alice:100');
    const leaf1 = toyHash('tx:swap:bob:50');
    const leaf2 = toyHash('tx:mint:carol:1');
    const leaf3 = toyHash('tx:stake:dave:32');
    const h01 = toyHash(leaf0 + leaf1);
    const h23 = toyHash(leaf2 + leaf3);
    const trustedRoot = toyHash(h01 + h23);

    const userLeaf = toyHash(`tx:bridge:alice:${txAmount}`);
    const sib1 = tamperSibling ? toyHash('tx:forged') : leaf1;
    const calc01 = toyHash(userLeaf + sib1);
    const calcRoot = toyHash(calc01 + h23);
    const valid = calcRoot === trustedRoot;
    return { leaf0, leaf1, h23, trustedRoot, userLeaf, sib1, calc01, calcRoot, valid };
  }, [txAmount, tamperSibling]);

  const model = BRIDGE_MODELS.find((m) => m.id === selectedBridge) ?? BRIDGE_MODELS[0];

  return (
    <CustomLab
      title="SPV Merkle Verifier · Bridge Trust Matrix · ERC-7683 Intent Flow"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'merkle' ? 'active' : ''}`} onClick={() => setTab('merkle')}>
            <ShieldCheck size={13} /> SPV Merkle Proof
          </button>
          <button type="button" className={`step-btn ${tab === 'trust' ? 'active' : ''}`} onClick={() => setTab('trust')}>
            <ShieldAlert size={13} /> Trust Models
          </button>
          <button type="button" className={`step-btn ${tab === 'intent' ? 'active' : ''}`} onClick={() => setTab('intent')}>
            <Waypoints size={13} /> ERC-7683 Intents
          </button>
        </div>
      }
    >
      {tab === 'merkle' && (
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">Relayer-Submitted Proof Inputs</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <label style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Claimed Deposit Amount (trusted tx = 100 ETH)</span>
                <div className="prim-controls">
                  {['100', '1000', '99999'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`step-btn ${txAmount === v ? (v === '100' ? 'active' : 'danger-active') : ''}`}
                      onClick={() => setTxAmount(v)}
                    >
                      {v} ETH
                    </button>
                  ))}
                </div>
              </label>
              <button
                type="button"
                className={`step-btn ${tamperSibling ? 'danger-active' : ''}`}
                onClick={() => setTamperSibling((t) => !t)}
              >
                Corrupt Merkle Sibling H(leaf1): {tamperSibling ? 'ON (Tampered)' : 'OFF (Honest)'}
              </button>
              <div className="kv-list mono" style={{ fontSize: '0.74rem', marginTop: '0.25rem' }}>
                <div className="kv-row"><span>Leaf hash</span><span>{merkle.userLeaf.slice(0, 12)}…</span></div>
                <div className="kv-row"><span>Sibling L1</span><span>{merkle.sib1.slice(0, 12)}…</span></div>
                <div className="kv-row"><span>Computed H01</span><span>{merkle.calc01.slice(0, 12)}…</span></div>
                <div className="kv-row"><span>Sibling H23</span><span>{merkle.h23.slice(0, 12)}…</span></div>
              </div>
            </div>
          </div>

          <div className={`panel-box ${merkle.valid ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div className="panel-box-title">Destination Light Client Verdict</div>
            <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
              <div className="kv-row"><span>Trusted Header Root</span><strong>{merkle.trustedRoot}</strong></div>
              <div className="kv-row"><span>Recomputed Root</span><strong style={{ color: merkle.valid ? 'var(--ok)' : 'var(--danger)' }}>{merkle.calcRoot}</strong></div>
            </div>
            <div style={{ marginTop: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.88rem', color: merkle.valid ? 'var(--ok)' : 'var(--danger)' }}>
              {merkle.valid ? <CheckCircle2 size={18} /> : <ShieldAlert size={18} />}
              {merkle.valid ? 'VALID: Mint authorized against finalized header!' : 'REJECTED: Root mismatch! Forged message blocked.'}
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Even changing a single digit (100 → 1000) avalanches the hash completely. Without compromising
              the origin header root itself, a relayer cannot forge a single transfer.
            </div>
          </div>
        </div>
      )}

      {tab === 'trust' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            {BRIDGE_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`step-btn ${selectedBridge === m.id ? (m.tone === 'danger' ? 'danger-active' : 'active') : ''}`}
                onClick={() => setSelectedBridge(m.id)}
              >
                {m.name.split(' (')[0]}
              </button>
            ))}
          </div>
          <div className={`panel-box ${model.tone === 'danger' ? 'lab-banner--danger' : model.tone === 'ok' ? 'lab-banner--ok' : model.tone === 'warn' ? 'lab-banner--warn' : ''}`}>
            <div className="panel-box-title">{model.name}</div>
            <div className="lab-grid-2">
              <div className="kv-list">
                <div className="kv-row"><span><strong>Trust Assumption</strong></span><span>{model.trust}</span></div>
                <div className="kv-row"><span><strong>Finality Latency</strong></span><span className="mono">{model.latency}</span></div>
                <div className="kv-row"><span><strong>L1 Verification Cost</strong></span><span className="mono">{model.l1Gas}</span></div>
              </div>
              <div className="kv-list">
                <div className="kv-row"><span><strong>Blast Radius</strong></span><span>{model.blastRadius}</span></div>
                <div className="kv-row"><span><strong>Primary Attack</strong></span><span>{model.attack}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'intent' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <button type="button" className={`step-btn ${fraudFill ? 'danger-active' : ''}`} onClick={() => setFraudFill((v) => !v)}>
              Simulate Malicious Solver (Underpays Alice): {fraudFill ? 'ON' : 'OFF'}
            </button>
            <div className="prim-controls">
              {INTENT_STEPS.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  className={`step-btn ${intentIdx === idx ? 'active' : ''}`}
                  onClick={() => setIntentIdx(idx)}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-box" style={{ transition: reducedMotion ? 'none' : 'all 0.2s ease' }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ArrowRightLeft size={13} /> {INTENT_STEPS[intentIdx].title}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {fraudFill && intentIdx >= 2
                ? intentIdx === 2
                  ? 'Malicious Solver only sends 2,500 USDC instead of ≥ 2,990 USDC on Base. DestinationSettler immediately REVERTS the underpayment!'
                  : 'Because no valid Base fill proof exists, OriginSettler REFUSES to release Alice’s 1 ETH. After deadline expiry, Alice reclaims her 1 ETH safely!'
                : INTENT_STEPS[intentIdx].detail}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
