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

type ScenarioId = 'openflow-megaflow' | 'b4-wan-te' | 'p4-parser-int';
type PredictionChoice = 'opt-a' | 'opt-b' | 'opt-c';
type OvsMode = 'exact-microflow' | 'megaflow-mask' | 'tc-flower-offload';
type TeMode = 'legacy-ecmp' | 'b4-mcf-wcmp';
type AsicMode = 'fixed-function' | 'p4-pisa';

interface ScenarioConfig {
  id: ScenarioId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictQuestion: string;
  options: { id: PredictionChoice; label: string }[];
  correctChoice: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  'openflow-megaflow': {
    id: 'openflow-megaflow',
    shortLabel: '1. OpenFlow & OVS Megaflow',
    title: 'OpenFlow Rule Lookup vs. OVS Megaflow Cache & SmartNIC Offload',
    subtitle: '10,000 new TCP flows (dst_port=443, random src_port) hitting host virtual switch',
    predictQuestion:
      'When 10,000 short-lived TCP flows (varying src_port) hit an OVS wildcard rule (dst_port=443 -> out:2), how are packet #1 and packets #2..N processed?',
    options: [
      { id: 'opt-a', label: 'All packets stay in kernel fast-path (0 misses)' },
      { id: 'opt-b', label: 'Packet #1 misses to ovs-vswitchd; Megaflow mask caches all 10k flows' },
      { id: 'opt-c', label: 'Every packet triggers a remote OpenFlow Packet-In' },
    ],
    correctChoice: 'opt-b',
    stepSummaries: [
      'Inspect the 3-tier OVS datapath: Kernel Datapath (openvswitch.ko), Userspace Classifier (ovs-vswitchd), and Remote SDN Controller. Pick your prediction above, then advance.',
      'Packet #1 of Flow 1 (src_port=41001, dst_port=443) misses the empty kernel cache and triggers a netlink upcall to ovs-vswitchd (or OpenFlow Packet-In if no rule is proactive).',
      'ovs-vswitchd computes the Tuple Space Search (TSS) wildcard mask: dst_port is exact (0xffff), but src_port is wildcarded (0x0000)! A single Megaflow entry covers all 10,000 flows.',
      'Verdict: Exact-match microflows thrash at 10,000 misses; Megaflows collapse 10,000 flows into 1 kernel entry (up to ~1-2 Mpps/core); SmartNIC TC flower offloads the masked rule directly to NIC hardware (>40 Gbps at ~0% host CPU).',
    ],
    verdictSummary:
      'Megaflow wildcard masking avoids per-flow upcalls; SmartNIC TC flower offloads the fast-path out of host CPU.',
  },
  'b4-wan-te': {
    id: 'b4-wan-te',
    shortLabel: '2. Google B4 WAN TE',
    title: 'Shortest-Path ECMP vs. B4 Multi-Commodity Flow Traffic Engineering',
    subtitle: 'WAN demand: App A (8 Gbps interactive) + App B (6 Gbps backup) from Site S1 to S2',
    predictQuestion:
      'Given direct link S1->S2 (10 Gbps) and indirect path S1->S3->S2 (10 Gbps), what happens under legacy IGP/ECMP vs. Google B4 centralized Multi-Commodity Flow LP?',
    options: [
      { id: 'opt-a', label: 'IGP/ECMP delivers all 14 Gbps across both paths automatically' },
      { id: 'opt-b', label: 'IGP/ECMP drops 4 Gbps on S1->S2 (S3 idle); B4 LP splits App B onto S1->S3->S2 (0 drops)' },
      { id: 'opt-c', label: 'B4 drops App A because centralized LP cannot use unequal weights' },
    ],
    correctChoice: 'opt-b',
    stepSummaries: [
      'Total offered demand from S1 to S2 is 14 Gbps (App A 8G + App B 6G), while the direct S1->S2 fiber only has 10 Gbps capacity. Path S1->S3->S2 is 2 hops (10 Gbps). Predict first.',
      'Under distributed OSPF/IS-IS + ECMP, every router picks strictly equal-cost shortest paths: 100% of both flows pin to the 1-hop S1->S2 link, leaving S1->S3->S2 at 0% utilization.',
      'S1->S2 saturates at 14G offered / 10G capacity (4 Gbps tail drop!). Meanwhile Google B4 solves a centralized Multi-Commodity Flow Linear Program (LP) and programs Weighted-ECMP (WCMP) group splits.',
      'Verdict: B4 keeps App A (8G) + 1.5G of App B on S1->S2 (9.5G = 95% util) and shifts 4.5G of App B onto S1->S3->S2 (45% util): 14/14 Gbps delivered with zero congestion and >95% bottleneck efficiency.',
    ],
    verdictSummary:
      'ECMP wastes non-shortest WAN capacity (~35-40% average util); B4/SWAN centralized MCF LP drives >95% utilization via WCMP tunnels.',
  },
  'p4-parser-int': {
    id: 'p4-parser-int',
    shortLabel: '3. P4 PISA & INT Telemetry',
    title: 'Fixed-Function ASIC vs. P4 Programmable Parser & Match-Action Pipeline',
    subtitle: 'Custom In-Band Network Telemetry (INT) header arriving at 100 Gbps switch silicon',
    predictQuestion:
      'When a packet carrying a new custom In-Band Network Telemetry (INT) header arrives at line rate, how do a Fixed-Function ASIC and a P4-programmable PISA chip behave?',
    options: [
      { id: 'opt-a', label: 'Fixed-function ASIC learns the new header schema via OpenFlow Packet-In' },
      { id: 'opt-b', label: 'Fixed-function ASIC cannot parse custom INT; P4 Parser extracts INT and MAU stamps hop telemetry at line rate' },
      { id: 'opt-c', label: 'P4 forwards every INT packet to the host Linux kernel for parsing' },
    ],
    correctChoice: 'opt-b',
    stepSummaries: [
      'A packet enters with [Ethernet | IPv4 (proto=0xFE) | INT_Shim | Hop_Stack | Payload]. Compare a hardwired Fixed-Function ASIC versus a Protocol-Independent Switch Architecture (PISA) programmed in P4_16.',
      'Fixed-Function ASIC: its hardware parser state machine is baked into silicon masks. It stops at IPv4 proto=0xFE and treats INT_Shim + Hop_Stack as opaque L4 payload—no match or telemetry stamp possible.',
      'P4 PISA Pipeline: Programmable Parser transitions on hdr.ipv4.protocol == 0xFE into state parse_int, extracting hdr.int_shim. Then Ingress/Egress Match-Action Units (MAU) push (switch_id, ingress_port, qdepth_ns) into the INT stack.',
      'Verdict: P4 Deparser re-serializes the updated header stack in deterministic nanosecond pipeline stages (zero CPU involvement), enabling line-rate telemetry without waiting 4 years for new switch silicon.',
    ],
    verdictSummary:
      'Fixed-function parsers freeze protocol support at tape-out; P4 PISA separates parser/MAU/deparser logic from silicon so new headers & INT deploy via software.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Initial Lookup / Route',
  '3. Pipeline Action',
  '4. Verdict & Metrics',
] as const;

export function SdnPipelineAndTeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('openflow-megaflow');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  const [ovsMode, setOvsMode] = useState<OvsMode>('megaflow-mask');
  const [teMode, setTeMode] = useState<TeMode>('b4-mcf-wcmp');
  const [asicMode, setAsicMode] = useState<AsicMode>('p4-pisa');

  const containerRef = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[scenarioId];

  const handleSelectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sdn-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, scenarioId, ovsMode, teMode, asicMode, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === scenario.correctChoice;

  // Derived metrics for Scenario 1 (OVS)
  const ovsMetrics =
    ovsMode === 'exact-microflow'
      ? { upcalls: '10,000 upcalls (100% miss)', cpu: '94% Host CPU', pps: '0.4 Mpps/core' }
      : ovsMode === 'megaflow-mask'
      ? { upcalls: '1 upcall (99.99% hit)', cpu: '28% Host CPU', pps: '2.1 Mpps/core' }
      : { upcalls: '1 setup -> HW eSwitch', cpu: '<2% Host CPU', pps: '59.5 Mpps (40G)' };

  // Derived metrics for Scenario 2 (B4 TE)
  const teLink12 = teMode === 'legacy-ecmp' ? 14.0 : 9.5;
  const teLink13 = teMode === 'legacy-ecmp' ? 0.0 : 4.5;
  const teDropped = teMode === 'legacy-ecmp' ? 4.0 : 0.0;

  return (
    <CustomLab
      title="Interactive Lab: OpenFlow/OVS Megaflows, B4 WAN TE & P4 PISA Pipeline"
      badge="Step-0 POE · 3 Scenarios"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Tabs + Sub-mode Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${scenarioId === id ? 'active' : ''}`}
                onClick={() => handleSelectScenario(id)}
              >
                {SCENARIOS[id].shortLabel}
              </button>
            ))}
          </div>

          {scenarioId === 'openflow-megaflow' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Datapath:
              </span>
              {(
                [
                  ['exact-microflow', 'Exact Microflow'],
                  ['megaflow-mask', 'Megaflow Mask'],
                  ['tc-flower-offload', 'SmartNIC TC flower'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${ovsMode === m ? 'active' : ''}`}
                  onClick={() => setOvsMode(m)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {scenarioId === 'b4-wan-te' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Controller:
              </span>
              {(
                [
                  ['legacy-ecmp', 'IGP / Shortest-Path ECMP'],
                  ['b4-mcf-wcmp', 'Google B4 MCF LP (WCMP)'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${teMode === m ? 'active' : ''}`}
                  onClick={() => setTeMode(m)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {scenarioId === 'p4-parser-int' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Switch Silicon:
              </span>
              {(
                [
                  ['fixed-function', 'Fixed-Function ASIC'],
                  ['p4-pisa', 'P4 PISA Programmable'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${asicMode === m ? 'active' : ''}`}
                  onClick={() => setAsicMode(m)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Step Pills */}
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

        {/* Prediction Question Stem Directly Above Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {scenario.predictQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {scenario.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
              gap: '0.35rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {scenario.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {scenario.subtitle}
            </span>
          </div>

          {scenarioId === 'openflow-megaflow' && (
            <svg
              viewBox="0 0 840 240"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Open vSwitch Megaflow cache vs exact-match microflow vs SmartNIC TC flower hardware offload"
            >
              <defs>
                <marker id="sdn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="sdn-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="sdn-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
                </marker>
                <marker id="sdn-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Outer Hardware / Kernel / Userspace Zones */}
              <rect x="12" y="14" width="214" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="119" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
                NIC / SmartNIC Hardware
              </text>

              <rect x="242" y="14" width="290" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="387" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
                Linux Kernel (openvswitch.ko)
              </text>

              <rect x="548" y="14" width="280" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="688" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
                Userspace (ovs-vswitchd)
              </text>

              {/* Incoming Burst */}
              <rect
                x="28"
                y="54"
                width="182"
                height="58"
                rx="8"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="1.6"
                className="sdn-lab-anim"
              />
              <text x="119" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                10,000 TCP Flows
              </text>
              <text x="119" y="92" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                src_port=41001..51000
              </text>
              <text x="119" y="105" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
                dst_port=443 (40 Gbps)
              </text>

              {/* SmartNIC TC flower box */}
              <rect
                x="28"
                y="138"
                width="182"
                height="72"
                rx="8"
                fill={ovsMode === 'tc-flower-offload' && step >= 2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                stroke={ovsMode === 'tc-flower-offload' && step >= 2 ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth={ovsMode === 'tc-flower-offload' && step >= 2 ? 2 : 1.4}
                className="sdn-lab-anim"
              />
              <text x="119" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                SmartNIC eSwitch
              </text>
              <text x="119" y="177" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {ovsMode === 'tc-flower-offload' ? 'TC flower HW match!' : 'DMA to host RX ring'}
              </text>
              <text x="119" y="196" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={ovsMode === 'tc-flower-offload' ? 'var(--ok)' : 'var(--text-muted)'}>
                {ovsMode === 'tc-flower-offload' ? 'Fast-Path: 59.5 Mpps -> VF' : 'Host CPU runs OVS'}
              </text>

              {/* Kernel Megaflow Box */}
              <rect
                x="262"
                y="54"
                width="250"
                height="86"
                rx="8"
                fill={
                  step >= 2 && ovsMode === 'megaflow-mask'
                    ? 'var(--ok-soft)'
                    : step >= 1 && ovsMode === 'exact-microflow'
                    ? 'var(--danger-soft)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  step >= 2 && ovsMode === 'megaflow-mask'
                    ? 'var(--ok)'
                    : step >= 1 && ovsMode === 'exact-microflow'
                    ? 'var(--danger)'
                    : 'var(--accent)'
                }
                strokeWidth="1.7"
                className="sdn-lab-anim"
              />
              <text x="387" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {ovsMode === 'exact-microflow' ? 'Exact Microflow Table' : 'Megaflow Mask Cache'}
              </text>
              <text x="387" y="95" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {ovsMode === 'exact-microflow'
                  ? 'Key: (src_ip, dst_ip, src_port, 443)'
                  : 'Mask: (src_port=0x0000, dst_port=0xffff)'}
              </text>
              <text
                x="387"
                y="114"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={ovsMode === 'exact-microflow' ? 'var(--danger)' : 'var(--ok)'}
              >
                {step === 0
                  ? 'Status: Ready (predict behavior)'
                  : ovsMode === 'exact-microflow'
                  ? 'MISS on every new src_port (10k misses!)'
                  : step === 1
                  ? 'Flow #1 MISS -> Netlink Upcall'
                  : 'Flow #2..10,000 HIT 1 Megaflow!'}
              </text>

              {/* Kernel Output Action Pill */}
              <rect x="262" y="152" width="250" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="387" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Action: output:veth2 (Pod / VM)
              </text>
              <text x="387" y="189" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {ovsMetrics.pps} · {ovsMetrics.cpu}
              </text>
              <text x="387" y="204" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {ovsMetrics.upcalls}
              </text>

              {/* Userspace Classifier Box */}
              <rect
                x="568"
                y="54"
                width="240"
                height="94"
                rx="8"
                fill={step >= 1 && ovsMode === 'exact-microflow' ? 'var(--warn-soft)' : 'var(--purple-soft)'}
                stroke={step >= 1 && ovsMode === 'exact-microflow' ? 'var(--warn)' : 'var(--purple)'}
                strokeWidth="1.6"
                className="sdn-lab-anim"
              />
              <text x="688" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                OpenFlow TSS Classifier
              </text>
              <text x="688" y="95" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Rule Prio 100: tcp,tp_dst=443
              </text>
              <text x="688" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Computes minimal match mask
              </text>
              <text x="688" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                {step >= 2 ? 'Installs mask via Netlink / TC' : 'Waits for kernel miss upcall'}
              </text>

              {/* Controller Box */}
              <rect x="568" y="162" width="240" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="688" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                SDN Controller (OVN / ONOS)
              </text>
              <text x="688" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Proactive FlowMod (0 Packet-In stalls)
              </text>

              {/* Arrows */}
              {ovsMode === 'tc-flower-offload' ? (
                <line x1="119" y1="112" x2="119" y2="134" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#sdn-arr-ok)" />
              ) : (
                <line x1="210" y1="83" x2="258" y2="83" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#sdn-arr)" />
              )}

              {step >= 1 && ovsMode !== 'tc-flower-offload' && (
                <path
                  d="M 512 78 L 564 78"
                  fill="none"
                  stroke={ovsMode === 'exact-microflow' ? 'var(--danger)' : 'var(--warn)'}
                  strokeWidth="2"
                  strokeDasharray={ovsMode === 'exact-microflow' ? undefined : '4 2'}
                  markerEnd={ovsMode === 'exact-microflow' ? 'url(#sdn-arr-danger)' : 'url(#sdn-arr-warn)'}
                />
              )}
              {step >= 2 && (
                <path
                  d="M 564 116 L 516 116"
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2"
                  markerEnd="url(#sdn-arr-ok)"
                />
              )}
            </svg>
          )}

          {scenarioId === 'b4-wan-te' && (
            <svg
              viewBox="0 0 840 246"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Google B4 Multi-Commodity Flow WAN traffic engineering vs shortest-path ECMP"
            >
              <defs>
                <marker id="b4-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="b4-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="b4-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Top Controller Strip */}
              <rect x="200" y="10" width="440" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
              <text x="420" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
                {teMode === 'legacy-ecmp'
                  ? 'Distributed OSPF / IS-IS (Per-Hop Shortest Path Only)'
                  : 'B4 Central TE Server (Multi-Commodity Flow LP -> OpenFlow WCMP)'}
              </text>
              <text x="420" y="44" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {teMode === 'legacy-ecmp'
                  ? 'Ignores traffic matrix; pins 100% of S1->S2 demand onto 1-hop link'
                  : 'Tunnels: App A (8G) + App B (1.5G) via S1->S2 | App B (4.5G) via S1->S3->S2'}
              </text>

              {/* Direct Link S1 -> S2 */}
              <line
                x1="168"
                y1="108"
                x2="668"
                y2="108"
                stroke={step >= 2 && teDropped > 0 ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth={step >= 2 ? 4 : 2.2}
                markerEnd={step >= 2 && teDropped > 0 ? 'url(#b4-arr-danger)' : 'url(#b4-arr-ok)'}
                className="sdn-lab-anim"
              />

              {/* Direct Link Label Pill (strictly above line, clear of nodes) */}
              <rect
                x="280"
                y="68"
                width="280"
                height="30"
                rx="6"
                fill={step >= 2 && teDropped > 0 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={step >= 2 && teDropped > 0 ? 'var(--danger)' : 'var(--ok)'}
              />
              <text
                x="420"
                y="87"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={step >= 2 && teDropped > 0 ? 'var(--danger)' : 'var(--ok)'}
              >
                {step === 0
                  ? 'Direct S1->S2: Cap 10 Gbps (1 hop)'
                  : `S1->S2 Load: ${teLink12.toFixed(1)} / 10.0 Gbps (${Math.round((teLink12 / 10) * 100)}%)`}
              </text>

              {/* Indirect Path S1 -> S3 -> S2 */}
              <line
                x1="150"
                y1="130"
                x2="348"
                y2="188"
                stroke={step >= 2 && teLink13 > 0 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={step >= 2 && teLink13 > 0 ? 3 : 1.6}
                strokeDasharray={teLink13 === 0 ? '5 4' : undefined}
                markerEnd={step >= 2 && teLink13 > 0 ? 'url(#b4-arr-accent)' : undefined}
                className="sdn-lab-anim"
              />
              <line
                x1="490"
                y1="188"
                x2="688"
                y2="130"
                stroke={step >= 2 && teLink13 > 0 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={step >= 2 && teLink13 > 0 ? 3 : 1.6}
                strokeDasharray={teLink13 === 0 ? '5 4' : undefined}
                markerEnd={step >= 2 && teLink13 > 0 ? 'url(#b4-arr-accent)' : undefined}
                className="sdn-lab-anim"
              />

              {/* Site S1 */}
              <rect x="24" y="76" width="140" height="68" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
              <text x="94" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Site S1 (Src)
              </text>
              <text x="94" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                App A: 8.0 Gbps
              </text>
              <text x="94" y="131" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                App B: 6.0 Gbps
              </text>

              {/* Site S2 */}
              <rect x="676" y="76" width="140" height="68" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
              <text x="746" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Site S2 (Dst)
              </text>
              <text x="746" y="117" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 && teDropped > 0 ? 'var(--danger)' : 'var(--ok)'}>
                {step < 2 ? 'Demand: 14.0G' : `Rx: ${(14 - teDropped).toFixed(1)} Gbps`}
              </text>
              <text x="746" y="133" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={teDropped > 0 && step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step < 2 ? 'Awaiting path' : teDropped > 0 ? `Dropped: ${teDropped.toFixed(1)}G!` : '0.0 Gbps drop'}
              </text>

              {/* Transit Site S3 */}
              <rect x="348" y="168" width="144" height="58" rx="10" fill="var(--bg-elevated)" stroke={teLink13 > 0 && step >= 2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.6" />
              <text x="420" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Transit Site S3
              </text>
              <text x="420" y="209" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={teLink13 > 0 && step >= 2 ? 'var(--accent)' : 'var(--text-muted)'}>
                {step < 2 ? '2-hop Cap: 10G' : `Load: ${teLink13.toFixed(1)} / 10G (${Math.round((teLink13 / 10) * 100)}%)`}
              </text>
            </svg>
          )}

          {scenarioId === 'p4-parser-int' && (
            <svg
              viewBox="0 0 840 236"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of fixed-function switch ASIC vs P4 PISA programmable parser, MAU stages, and deparser"
            >
              <defs>
                <marker id="p4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="p4-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Incoming Packet Header Strip */}
              <rect x="14" y="12" width="812" height="42" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="26" y="37" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                WIRE PACKET:
              </text>
              {[
                { x: 112, w: 110, label: 'Ethernet', tone: 'accent' as const },
                { x: 228, w: 138, label: 'IPv4 (proto=0xFE)', tone: 'accent' as const },
                { x: 372, w: 150, label: 'INT_Shim (custom)', tone: asicMode === 'p4-pisa' ? ('purple' as const) : ('danger' as const) },
                { x: 528, w: 150, label: 'INT_Hop_Stack', tone: asicMode === 'p4-pisa' ? ('ok' as const) : ('danger' as const) },
                { x: 684, w: 128, label: 'TCP/UDP Payload', tone: 'accent' as const },
              ].map((hdr) => (
                <g key={hdr.label}>
                  <rect
                    x={hdr.x}
                    y={19}
                    width={hdr.w}
                    height={28}
                    rx={5}
                    fill={`var(--${hdr.tone}-soft)`}
                    stroke={`var(--${hdr.tone})`}
                    strokeWidth="1.4"
                  />
                  <text x={hdr.x + hdr.w / 2} y={37} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {hdr.label}
                  </text>
                </g>
              ))}

              {/* Stage 1: Parser */}
              <rect
                x="20"
                y="76"
                width="230"
                height="136"
                rx="10"
                fill={step >= 1 && asicMode === 'fixed-function' ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                stroke={step >= 1 && asicMode === 'fixed-function' ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="1.7"
                className="sdn-lab-anim"
              />
              <text x="135" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                1. {asicMode === 'fixed-function' ? 'Fixed Hardware Parser' : 'P4 Programmable Parser'}
              </text>
              <text x="135" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {asicMode === 'fixed-function'
                  ? 'ROM FSM: Eth -> IPv4 -> stop!'
                  : 'select(ipv4.protocol) {'}
              </text>
              <text x="135" y="137" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill={asicMode === 'fixed-function' ? 'var(--danger)' : 'var(--purple)'}>
                {asicMode === 'fixed-function'
                  ? '0xFE unknown -> opaque payload'
                  : '  0xFE: parse_int_shim; }'}
              </text>
              <text x="135" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={asicMode === 'fixed-function' ? 'var(--danger)' : 'var(--ok)'}>
                {step === 0
                  ? 'Awaiting packet arrival'
                  : asicMode === 'fixed-function'
                  ? 'Cannot extract INT fields!'
                  : 'PHV populated with hdr.int'}
              </text>

              <line x1="250" y1="144" x2="296" y2="144" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#p4-arr)" />

              {/* Stage 2: Match-Action Units */}
              <rect
                x="302"
                y="76"
                width="266"
                height="136"
                rx="10"
                fill={step >= 2 && asicMode === 'p4-pisa' ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                stroke={step >= 2 && asicMode === 'p4-pisa' ? 'var(--ok)' : 'var(--purple)'}
                strokeWidth="1.7"
                className="sdn-lab-anim"
              />
              <text x="435" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                2. Match–Action Units (MAU)
              </text>
              <text x="435" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Stage 0: ipv4_lpm (TCAM/SRAM)
              </text>
              <text x="435" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill={asicMode === 'p4-pisa' ? 'var(--ok)' : 'var(--text-muted)'}>
                {asicMode === 'p4-pisa'
                  ? 'Stage 1: int_transit.push_hop('
                  : 'Stage 1: Fixed L2/L3 tables only'}
              </text>
              <text x="435" y="155" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill={asicMode === 'p4-pisa' ? 'var(--ok)' : 'var(--text-muted)'}>
                {asicMode === 'p4-pisa' ? '  sw_id=7, qdepth=42us)' : '(No INT metadata register access)'}
              </text>
              <text x="435" y="184" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={asicMode === 'p4-pisa' ? 'var(--ok)' : 'var(--warn)'}>
                {step < 2
                  ? 'Pending MAU execution'
                  : asicMode === 'p4-pisa'
                  ? 'Line-rate SRAM/ALU update (0 CPU!)'
                  : 'Forwards blindly without INT stamp'}
              </text>

              <line x1="568" y1="144" x2="614" y2="144" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#p4-arr-ok)" />

              {/* Stage 3: Deparser */}
              <rect
                x="620"
                y="76"
                width="200"
                height="136"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.6"
                className="sdn-lab-anim"
              />
              <text x="720" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                3. Deparser &amp; TX
              </text>
              <text x="720" y="122" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                emit(hdr.ethernet)
              </text>
              <text x="720" y="139" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                emit(hdr.ipv4)
              </text>
              <text x="720" y="156" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill={asicMode === 'p4-pisa' ? 'var(--ok)' : 'var(--text-muted)'}>
                {asicMode === 'p4-pisa' ? 'emit(hdr.int_hop[+1])' : 'opaque payload bytes'}
              </text>
              <text x="720" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                {step >= 3 ? 'Deterministic ~1 us ASIC pass' : 'Packet serialization'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div
          className={`lab-banner ${
            !showVerdict ? '' : scenarioId === 'b4-wan-te' && teDropped > 0 ? 'lab-banner--warn' : 'lab-banner--ok'
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (
                scenarioId === 'b4-wan-te' && teDropped > 0 ? (
                  <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {scenario.stepSummaries[step]}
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
                  <strong>Takeaway:</strong> {scenario.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Your prediction differed — review Step 2-3'}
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
