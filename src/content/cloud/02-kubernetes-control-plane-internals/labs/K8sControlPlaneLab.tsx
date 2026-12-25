import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'etcd-quota-nospace' | 'watch-relist-storm' | 'ebpf-vs-iptables';
type ChoiceId = 'a' | 'b' | 'c';
type RecoveryMode = 'none' | 'compact-only' | 'compact-defrag-disarm';
type DataplaneMode = 'iptables' | 'ebpf';

interface PredictOption {
  id: ChoiceId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  question: string;
  options: PredictOption[];
  correctChoice: ChoiceId;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'etcd-quota-nospace': {
    id: 'etcd-quota-nospace',
    shortLabel: '1. etcd 8 GiB Quota Wall',
    title: 'etcd bbolt Copy-on-Write B+tree & 8 GiB Quota Alarm',
    subtitle: 'Cluster running with --auto-compaction-retention=0 and --quota-backend-bytes=8 GiB',
    question:
      'Once etcd hits the 8 GiB backend quota and raises the NOSPACE alarm, why does running only etcdctl compact fail to restore cluster writes?',
    options: [
      { id: 'a', label: 'Compaction deletes old revisions in RAM, not on Raft followers' },
      { id: 'b', label: 'Compaction frees logical pages to bbolt freelist; file stays 8 GiB until defrag + alarm disarm' },
      { id: 'c', label: 'kube-apiserver caches writes locally until etcd snapshots complete' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Inspect the 3-node etcd cluster at revision 984,200 with heavy Lease and Secret churn. Select your prediction above before stepping through the failure.',
      'Without periodic compaction, every key mutation appends a new Copy-on-Write B+tree page in BoltDB (bbolt). The database file grows monotonically to the 8 GiB quota ceiling.',
      'At 8 GiB, etcd raises the cluster-wide NOSPACE alarm and rejects all mutating Raft writes (Pod scheduling, Lease heartbeats, EndpointSlices). Running compact alone only marks pages reusable inside the internal freelist—file size stays 8 GiB and the alarm stays armed.',
      'Verdict: Recovery requires compact (drop old MVCC revisions) -> defrag (rewrite a compact bbolt file) -> alarm disarm, prevented in production via --auto-compaction-retention.',
    ],
    verdictText:
      'bbolt allocates new CoW pages per revision; compact moves pages to the internal freelist, whereas defrag shrinks dbSize and alarm disarm re-enables Raft writes.',
  },
  'watch-relist-storm': {
    id: 'watch-relist-storm',
    shortLabel: '2. Watch Bookmark & 410 Storm',
    title: 'Informer Watch Cache, 410 Gone & Watch Bookmark Resumption',
    subtitle: '5,000-node cluster; etcd compacts revisions older than 5 minutes while kube-apiserver restarts',
    question:
      'When 5,000 node kubelets reconnect after a kube-apiserver restart without Watch Bookmarks on filtered watches, what triggers the control-plane outage?',
    options: [
      { id: 'a', label: 'Stale resourceVersion receives 410 Gone, forcing 5,000 simultaneous full LIST snapshots' },
      { id: 'b', label: 'etcd Raft loses leader election because kubelets hold open gRPC leases' },
      { id: 'c', label: 'kube-scheduler drops activeQ pods because Pod Status updates arrive out of order' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      'Each node kubelet watches only its own node Pods via a fieldSelector. If no Pod on Node-412 changed for 10 minutes, its local resourceVersion falls behind etcd compaction.',
      'When kube-apiserver restarts or its in-memory watch cache window shifts, kubelets reconnect with ?watch=1&resourceVersion=510000 (older than compacted revision 540000).',
      'Without Watch Bookmarks, etcd returns HTTP 410 Gone (too old resource version). All 5,000 Informer Reflectors fall back to unpaginated LIST calls, saturating kube-apiserver heap, Protobuf encoders, and API Priority and Fairness (APF) queues.',
      'Verdict: Setting allowWatchBookmarks=true emits lightweight BOOKMARK events with the latest cluster resourceVersion even when filtered objects have zero mutations.',
    ],
    verdictText:
      'Watch Bookmarks advance every client Reflector past etcd compaction windows, turning a 5,000-client O(N_objects) LIST storm into O(1) watch resumptions.',
  },
  'ebpf-vs-iptables': {
    id: 'ebpf-vs-iptables',
    shortLabel: '3. Cilium eBPF vs. iptables',
    title: 'Container Network Interface (CNI): iptables O(N) vs. Cilium eBPF O(1)',
    subtitle: 'Cluster scaling from 100 to 10,000 Kubernetes Services with frequent EndpointSlice churn',
    question:
      'At 10,000 Services, why does Cilium eBPF socket load balancing eliminate both per-packet O(N) chain latency and kube-proxy lock contention?',
    options: [
      { id: 'a', label: 'eBPF moves iptables rules into user-space Envoy proxies on every worker node' },
      { id: 'b', label: 'eBPF hooks connect() via bpf_sock_ops with O(1) hash maps, bypassing netfilter chains' },
      { id: 'c', label: 'eBPF disables Pod network namespaces so containers share the host loopback' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Compare a Pod calling ClusterIP 10.96.40.12:443 under standard kube-proxy iptables mode versus Cilium eBPF host-routing mode. Lock in your prediction first.',
      'In iptables mode, a packet crosses the Pod veth pair into the host netfilter PREROUTING hook and linearly walks KUBE-SERVICES and KUBE-SVC-* chains—O(N) rules as Service count grows.',
      'Every endpoint add/delete forces kube-proxy to re-run iptables-restore under the kernel xtables lock. By contrast, Cilium eBPF intercepts connect()/sendmsg() at the socket layer (cgroup/sock_addr) with an O(1) BPF hash map lookup directly to the backend Pod IP.',
      'Verdict: Socket-level eBPF translates ClusterIP -> Pod IP once at connection setup, avoiding per-packet NAT, netfilter conntrack contention, and O(N) iptables rule reloads.',
    ],
    verdictText:
      'At 10,000 Services, iptables traverses thousands of sequential rules (~40,000+ lines total); Cilium eBPF resolves Service VIPs in O(1) map lookups (~1-2 us).',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. Baseline Topology',
  '2. Observe Mechanism',
  '3. Explain & Guardrail',
] as const;

export function K8sControlPlaneLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('etcd-quota-nospace');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  const [recoveryMode, setRecoveryMode] = useState<RecoveryMode>('none');
  const [bookmarksEnabled, setBookmarksEnabled] = useState<boolean>(false);
  const [serviceCount, setServiceCount] = useState<100 | 2000 | 10000>(10000);
  const [dataplaneMode, setDataplaneMode] = useState<DataplaneMode>('iptables');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.k8s-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [
        step,
        presetId,
        recoveryMode,
        bookmarksEnabled,
        serviceCount,
        dataplaneMode,
        reducedMotion,
      ],
    }
  );

  const showMechanism = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctChoice;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // Derived metrics for Preset 1 (etcd quota)
  const etcdFileSizeGib =
    recoveryMode === 'compact-defrag-disarm' ? '1.9 GiB' : '8.0 GiB (Quota Hit)';
  const etcdLogicalUsed =
    recoveryMode === 'none' ? '7.9 GiB live+history' : '1.9 GiB live + 6.1 GiB freelist';
  const etcdAlarmActive = recoveryMode !== 'compact-defrag-disarm';

  // Derived metrics for Preset 3 (CNI eBPF vs iptables)
  const iptablesRules = serviceCount * 4 + 250;
  const cniLookupUs =
    dataplaneMode === 'ebpf'
      ? 1.4
      : serviceCount === 100
      ? 6.5
      : serviceCount === 2000
      ? 48.0
      : 215.0;
  const reloadMs =
    dataplaneMode === 'ebpf'
      ? '0.08 ms (O(1) map update)'
      : serviceCount === 100
      ? '18 ms'
      : serviceCount === 2000
      ? '340 ms'
      : '4,200 ms (xtables lock)';

  return (
    <CustomLab
      title="Kubernetes Control Plane & Dataplane Failure Simulator"
      badge="Interactive Lab · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setRecoveryMode('none');
              setBookmarksEnabled(false);
              setServiceCount(10000);
              setDataplaneMode('iptables');
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Step 0 POE Prediction Box (Question Stem Directly Above Predict Buttons) */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.45rem',
              marginBottom: '0.35rem',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <HelpCircle size={14} /> Predict Before Stepping:
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.question}
          </div>

          <div className="lab-grid-3">
            {preset.options.map((opt) => {
              const isChosen = prediction === opt.id;
              const isCorrect = showVerdict && opt.id === preset.correctChoice;
              const isWrong = showVerdict && isChosen && opt.id !== preset.correctChoice;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${isCorrect ? 'correct' : isWrong ? 'wrong' : ''}`}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.6rem',
                    borderColor: isChosen && !showVerdict ? 'var(--accent)' : undefined,
                    background: isChosen && !showVerdict ? 'var(--accent-soft)' : undefined,
                  }}
                  onClick={() => setPrediction(opt.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.77rem' }}>
                    <span className="check-opt-badge mono">{opt.id.toUpperCase()}</span>
                    <span style={{ fontWeight: 600 }}>{opt.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Controls + SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.45rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>

            {presetId === 'etcd-quota-nospace' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Action:
                </span>
                {(
                  [
                    { id: 'none', label: 'No Compaction' },
                    { id: 'compact-only', label: 'compact Only' },
                    { id: 'compact-defrag-disarm', label: 'compact + defrag + disarm' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`step-btn ${recoveryMode === item.id ? 'active' : ''}`}
                    onClick={() => setRecoveryMode(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {presetId === 'watch-relist-storm' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Watch Mode:
                </span>
                <button
                  type="button"
                  className={`step-btn ${!bookmarksEnabled ? 'danger-active' : ''}`}
                  onClick={() => setBookmarksEnabled(false)}
                >
                  No Bookmarks (410 Storm)
                </button>
                <button
                  type="button"
                  className={`step-btn ${bookmarksEnabled ? 'active' : ''}`}
                  onClick={() => setBookmarksEnabled(true)}
                >
                  allowWatchBookmarks=true
                </button>
              </div>
            )}

            {presetId === 'ebpf-vs-iptables' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Services:
                </span>
                {([100, 2000, 10000] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    className={`step-btn ${serviceCount === cnt ? 'active' : ''}`}
                    onClick={() => setServiceCount(cnt)}
                  >
                    {cnt.toLocaleString()}
                  </button>
                ))}
                <button
                  type="button"
                  className={`step-btn ${dataplaneMode === 'iptables' ? 'danger-active' : ''}`}
                  onClick={() => setDataplaneMode('iptables')}
                >
                  iptables
                </button>
                <button
                  type="button"
                  className={`step-btn ${dataplaneMode === 'ebpf' ? 'active' : ''}`}
                  onClick={() => setDataplaneMode('ebpf')}
                >
                  Cilium eBPF
                </button>
              </div>
            )}
          </div>

          {/* Preset 1 SVG: etcd 8 GiB Quota & bbolt CoW */}
          {presetId === 'etcd-quota-nospace' && (
            <svg
              viewBox="0 0 840 300"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="etcd Raft leader, BoltDB Copy-on-Write B+tree quota meter, and NOSPACE alarm recovery pipeline"
            >
              <defs>
                <marker id="k8s-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="k8s-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="k8s-lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Left Node: kube-apiserver */}
              <rect
                x="14"
                y="70"
                width="194"
                height="112"
                rx="10"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.7"
              />
              <text x="111" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                kube-apiserver
              </text>
              <text x="111" y="116" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
                Pod / Lease / Secret PUT
              </text>
              <rect x="26" y="132" width="170" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text
                x="111"
                y="153"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--ok)'}
              >
                {showDetail && etcdAlarmActive ? 'ERR: NOSPACE (Write Fail)' : '200 OK (Raft Commit)'}
              </text>

              {/* Connector 1 -> 2 with edge-label pill ABOVE connector */}
              <line
                x1="208"
                y1="126"
                x2="318"
                y2="126"
                stroke={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="2.2"
                strokeDasharray={showDetail && etcdAlarmActive ? '5 3' : undefined}
                markerEnd={showDetail && etcdAlarmActive ? 'url(#k8s-lab-arr-danger)' : 'url(#k8s-lab-arr-accent)'}
              />
              <rect
                x="215"
                y="92"
                width="96"
                height="20"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--accent-border)'}
              />
              <text
                x="263"
                y="105"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--accent)'}
              >
                {showDetail && etcdAlarmActive ? 'WRITES BLOCKED' : 'gRPC Put(k,v)'}
              </text>

              {/* Center Node: etcd Leader + bbolt storage */}
              <rect
                x="324"
                y="34"
                width="268"
                height="188"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="458" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                etcd Leader (bbolt member/snap/db)
              </text>
              <text x="458" y="75" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                Quota Ceiling: --quota-backend-bytes = 8 GiB
              </text>

              {/* Storage Bar */}
              <rect x="344" y="92" width="228" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <rect
                className="k8s-lab-anim"
                x="346"
                y="94"
                width={recoveryMode === 'compact-defrag-disarm' ? 62 : recoveryMode === 'compact-only' ? 62 : 224}
                height="28"
                rx="5"
                fill={recoveryMode === 'none' ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={recoveryMode === 'none' ? 'var(--danger)' : 'var(--ok)'}
              />
              {recoveryMode === 'compact-only' && (
                <rect
                  className="k8s-lab-anim"
                  x="410"
                  y="94"
                  width="160"
                  height="28"
                  rx="5"
                  fill="var(--warn-soft)"
                  stroke="var(--warn)"
                  strokeDasharray="4 2"
                />
              )}
              <text x="458" y="112" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {recoveryMode === 'compact-only'
                  ? '1.9G live | 6.1G internal freelist'
                  : recoveryMode === 'compact-defrag-disarm'
                  ? '1.9 GiB (defragged)'
                  : '8.0 GiB CoW B+tree pages'}
              </text>

              {/* Key metrics inside center box */}
              <rect x="344" y="138" width="228" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="354" y="156" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                dbSize on disk: {etcdFileSizeGib}
              </text>
              <text x="354" y="173" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Logical MVCC: {etcdLogicalUsed}
              </text>
              <text
                x="354"
                y="192"
                fontSize="9.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showDetail && etcdAlarmActive ? 'var(--danger)' : 'var(--ok)'}
              >
                Alarm: {showDetail && etcdAlarmActive ? 'NOSPACE (Read-Only Lock)' : 'NONE (Writes Healthy)'}
              </text>

              {/* Connector 2 -> 3 */}
              <line
                x1="592"
                y1="126"
                x2="664"
                y2="126"
                stroke={showMechanism ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="2"
                markerEnd="url(#k8s-lab-arr-ok)"
              />
              <rect x="598" y="92" width="60" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="628" y="105" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                3-Step Fix
              </text>

              {/* Right Node: Recovery Playbook */}
              <rect
                x="670"
                y="56"
                width="154"
                height="146"
                rx="10"
                fill="var(--bg-subtle)"
                stroke={recoveryMode === 'compact-defrag-disarm' ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="747" y="80" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                Recovery Sequence
              </text>
              <text x="684" y="104" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                1. etcdctl compact
              </text>
              <text x="684" y="120" fontSize="8.8" fill="var(--text-muted)">
                drops stale revisions
              </text>
              <text x="684" y="142" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
                2. etcdctl defrag
              </text>
              <text x="684" y="158" fontSize="8.8" fill="var(--text-muted)">
                shrinks db file on disk
              </text>
              <text x="684" y="180" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                3. alarm disarm
              </text>

              {/* Bottom summary bar */}
              <rect x="18" y="238" width="806" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="421" y="265" textAnchor="middle" fontSize="10.3" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? recoveryMode === 'compact-defrag-disarm'
                    ? 'Healthy: File compacted + defragged to 1.9 GiB and NOSPACE alarm disarmed.'
                    : recoveryMode === 'compact-only'
                    ? 'Trap: compact moved 6.1 GiB to internal freelist, but file size is still 8.0 GiB so NOSPACE stays armed!'
                    : 'Outage: Reads still succeed from Raft/bbolt, while all cluster mutations fail with NOSPACE.'
                  : 'Predict first above, then step forward or test Recovery Action buttons.'}
              </text>
            </svg>
          )}

          {/* Preset 2 SVG: Watch Bookmark vs 410 Gone Relist Storm */}
          {presetId === 'watch-relist-storm' && (
            <svg
              viewBox="0 0 840 300"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of 5000 kubelet informers hitting 410 Gone full LIST storm versus resuming cleanly with Watch Bookmarks"
            >
              <defs>
                <marker id="k8s-lab-bm-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="k8s-lab-bm-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Left: 5000 Kubelet Reflectors */}
              <rect
                x="18"
                y="46"
                width="210"
                height="168"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.6"
              />
              <text x="123" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                5,000 Node kubelets
              </text>
              <text x="123" y="90" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
                Filtered Watch: nodeName=node-i
              </text>
              <rect x="34" y="106" width="178" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="123" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {bookmarksEnabled ? 'Last RV = 549,990' : 'Last RV = 510,000 (stale!)'}
              </text>
              <text x="123" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
                {bookmarksEnabled ? 'Updated via BOOKMARK ticks' : 'No local Pod mutations for 10m'}
              </text>
              <rect x="34" y="160" width="178" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="123" y="184" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                etcd compacted &lt; 540,000
              </text>

              {/* Middle Connector (wide 160px gap with label pills clearly above & below lines) */}
              <line
                x1="228"
                y1="106"
                x2="394"
                y2="106"
                stroke={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
                markerEnd={showDetail && !bookmarksEnabled ? 'url(#k8s-lab-bm-danger)' : 'url(#k8s-lab-bm-ok)'}
              />
              <rect
                x="244"
                y="72"
                width="134"
                height="22"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
              />
              <text
                x="311"
                y="87"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
              >
                {bookmarksEnabled ? 'WATCH RV=549,990' : 'WATCH RV=510,000'}
              </text>

              <line
                x1="394"
                y1="160"
                x2="228"
                y2="160"
                stroke={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
                strokeDasharray="4 3"
                markerEnd={showDetail && !bookmarksEnabled ? 'url(#k8s-lab-bm-danger)' : 'url(#k8s-lab-bm-ok)'}
              />
              <rect
                x="244"
                y="170"
                width="134"
                height="22"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
              />
              <text
                x="311"
                y="185"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
              >
                {showDetail
                  ? bookmarksEnabled
                    ? '200 Watch Stream OK'
                    : '410 Gone -> FULL LIST'
                  : 'Reconnect Response'}
              </text>

              {/* Center: kube-apiserver Watch Cache */}
              <rect
                x="400"
                y="46"
                width="220"
                height="168"
                rx="10"
                fill={showDetail && !bookmarksEnabled ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={showDetail && !bookmarksEnabled ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="1.8"
              />
              <text x="510" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                kube-apiserver Cacher
              </text>
              <text x="510" y="90" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
                In-memory B-tree watch window
              </text>
              <rect x="416" y="106" width="188" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="510" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showDetail && !bookmarksEnabled ? '5,000 × LIST = 50 GB JSON/PB' : '5,000 × Watch Resume'}
              </text>
              <text x="510" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {showDetail && !bookmarksEnabled ? 'Heap OOM + APF 429 saturation' : 'Zero etcd LIST fallbacks'}
              </text>
              <rect x="416" y="160" width="188" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="510" y="184" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={bookmarksEnabled ? 'var(--ok)' : 'var(--danger)'}>
                {bookmarksEnabled ? 'BOOKMARK heartbeat active' : 'No BOOKMARK events sent'}
              </text>

              {/* Right: etcd */}
              <line
                x1="620"
                y1="130"
                x2="680"
                y2="130"
                stroke={showMechanism ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="2"
              />
              <rect x="686" y="68" width="136" height="124" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
              <text x="754" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                etcd MVCC
              </text>
              <text x="754" y="118" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Compacted: 540,000
              </text>
              <text x="754" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
                Head RV: 550,012
              </text>
              <text x="754" y="166" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                Single Watch feed
              </text>

              {/* Bottom summary */}
              <rect x="18" y="236" width="804" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="420" y="263" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? bookmarksEnabled
                    ? 'Protected: Bookmarks keep client RV=549,990 inside etcd window -> 0 relist storms on apiserver restart.'
                    : 'Storm: RV=510,000 < 540,000 triggers 410 Gone across 5,000 nodes -> concurrent full LIST thundering herd.'
                  : 'Predict first above, then toggle Watch Mode and step through the reconnect sequence.'}
              </text>
            </svg>
          )}

          {/* Preset 3 SVG: CNI iptables O(N) vs Cilium eBPF O(1) */}
          {presetId === 'ebpf-vs-iptables' && (
            <svg
              viewBox="0 0 840 300"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Packet datapath comparing O(N) iptables netfilter chain traversal with O(1) Cilium eBPF socket hash map bypass"
            >
              <defs>
                <marker id="k8s-lab-cni-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="k8s-lab-cni-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Pod Socket Source */}
              <rect x="18" y="64" width="166" height="128" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
              <text x="101" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Client Pod
              </text>
              <text x="101" y="112" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                connect(10.96.40.12)
              </text>
              <rect x="32" y="128" width="138" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="101" y="148" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {serviceCount.toLocaleString()} ClusterIPs
              </text>
              <text x="101" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {dataplaneMode === 'ebpf' ? 'cgroup/sock4 hook' : 'Pod netns -> eth0'}
              </text>

              {/* Connector 1 -> 2 with pill ABOVE */}
              <line
                x1="184"
                y1="128"
                x2="294"
                y2="128"
                stroke={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={dataplaneMode === 'ebpf' ? 'url(#k8s-lab-cni-ok)' : 'url(#k8s-lab-cni-danger)'}
              />
              <rect
                x="194"
                y="94"
                width="92"
                height="22"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}
              />
              <text
                x="240"
                y="108"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}
              >
                {dataplaneMode === 'ebpf' ? 'connect() hook' : 'veth -> netfilter'}
              </text>

              {/* Middle Lookup Stage */}
              <rect
                x="300"
                y="40"
                width="294"
                height="176"
                rx="10"
                fill={dataplaneMode === 'ebpf' ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                stroke={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="1.8"
              />
              <text x="447" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {dataplaneMode === 'ebpf' ? 'Cilium eBPF BPF_MAP_TYPE_HASH' : 'netfilter KUBE-SERVICES Chain'}
              </text>
              <rect x="318" y="82" width="258" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="447" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}>
                {dataplaneMode === 'ebpf'
                  ? `O(1) Hash Lookup (${cniLookupUs} us)`
                  : `O(N) Linear Walk: ~${iptablesRules.toLocaleString()} rules`}
              </text>
              <text x="447" y="124" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {dataplaneMode === 'ebpf'
                  ? 'Rewrites sockaddr -> 10.244.3.18 directly'
                  : `Per-packet DNAT + conntrack (${cniLookupUs} us)`}
              </text>
              <rect x="318" y="150" width="258" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="447" y="171" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Endpoint Update Cost: {reloadMs}
              </text>
              <text x="447" y="188" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {dataplaneMode === 'ebpf'
                  ? 'Incremental map syscall, zero packet drops'
                  : 'Monolithic iptables-restore blocks updates'}
              </text>

              {/* Connector 2 -> 3 with pill ABOVE */}
              <line
                x1="594"
                y1="128"
                x2="684"
                y2="128"
                stroke={dataplaneMode === 'ebpf' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={dataplaneMode === 'ebpf' ? 'url(#k8s-lab-cni-ok)' : 'url(#k8s-lab-cni-danger)'}
              />
              <rect x="602" y="94" width="76" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="640" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {dataplaneMode === 'ebpf' ? 'Direct TC/XDP' : 'DNAT Packet'}
              </text>

              {/* Backend Pod */}
              <rect x="690" y="64" width="134" height="128" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
              <text x="757" y="96" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Backend Pod
              </text>
              <text x="757" y="118" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                10.244.3.18:8443
              </text>
              <text x="757" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
                {dataplaneMode === 'ebpf' ? 'Zero host netfilter' : 'Post-conntrack'}
              </text>
              <text x="757" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {dataplaneMode === 'ebpf' ? 'TC redirect / sockmap' : 'veth bridge forward'}
              </text>

              {/* Bottom summary */}
              <rect x="18" y="236" width="806" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="421" y="263" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? dataplaneMode === 'ebpf'
                    ? `Cilium eBPF at ${serviceCount.toLocaleString()} Services: ${cniLookupUs} us O(1) connect() map lookup; ${reloadMs}.`
                    : `iptables at ${serviceCount.toLocaleString()} Services: ${cniLookupUs} us chain walk across ${iptablesRules.toLocaleString()} rules; reload ${reloadMs}.`
                  : 'Predict first above, then switch Service scale (100 / 2,000 / 10,000) and dataplane mode.'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (prediction === null || predictionMatched) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && prediction !== null && !predictionMatched && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Key Mechanism:</strong> {preset.verdictText}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted ${prediction.toUpperCase()} — answer is ${preset.correctChoice.toUpperCase()}`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
