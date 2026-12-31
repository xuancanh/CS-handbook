import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function BoundedContextVsDistributedMonolithSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Distributed Monolith sharing tables and synchronous RPC chains versus Clean Bounded Contexts communicating over versioned APIs and domain events"
    >
      <defs>
        <marker id="bc-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="bc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Distributed Monolith */}
      <rect x="14" y="10" width="394" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Distributed Monolith (Shared DB + Sync Chains)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Separate binaries, shared Database (DB) tables &amp; lockstep deploys
      </text>

      <rect x="34" y="68" width="146" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="107" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Orders Service
      </text>
      <text x="107" y="103" textAnchor="middle" fontSize="9.3" fill="var(--danger)">
        JOINs users_tbl
      </text>

      <rect x="242" y="68" width="146" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="315" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Billing Service
      </text>
      <text x="315" y="103" textAnchor="middle" fontSize="9.3" fill="var(--danger)">
        Sync RPC chain
      </text>

      <line x1="180" y1="90" x2="236" y2="90" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#bc-arr-bad)" />

      {/* Shared DB */}
      <rect x="58" y="152" width="306" height="46" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="211" y="172" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Monolith DB (orders_tbl + users_tbl)
      </text>
      <text x="211" y="188" textAnchor="middle" fontSize="9.4" fill="var(--warn)">
        1 ALTER TABLE breaks both services simultaneously
      </text>

      <line x1="107" y1="112" x2="155" y2="148" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#bc-arr-bad)" />
      <line x1="315" y1="112" x2="267" y2="148" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#bc-arr-bad)" />

      <text x="211" y="222" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--danger)">
        Network latency + lockstep releases + shared failure blast radius
      </text>

      {/* Right: Bounded Contexts */}
      <rect x="432" y="10" width="394" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="448" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Clean Bounded Contexts (Private State + Contracts)
      </text>
      <text x="448" y="50" fontSize="8.6" fill="var(--text-muted)">
        Private Data Definition Language (DDL); Google Remote Procedure Call (gRPC)
      </text>

      <rect x="452" y="68" width="150" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="527" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Orders Context
      </text>
      <text x="527" y="103" textAnchor="middle" fontSize="9.3" fill="var(--ok)">
        Emits OrderPlaced
      </text>

      <rect x="656" y="68" width="150" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="731" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Billing Context
      </text>
      <text x="731" y="103" textAnchor="middle" fontSize="9.3" fill="var(--accent)">
        Versioned gRPC API
      </text>

      <line x1="602" y1="90" x2="650" y2="90" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bc-arr-ok)" />

      {/* Private DBs */}
      <rect x="452" y="152" width="150" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="527" y="172" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Orders DB (Private)
      </text>
      <text x="527" y="188" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Zero cross-DB joins
      </text>

      <rect x="656" y="152" width="150" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="731" y="172" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Billing DB (Private)
      </text>
      <text x="731" y="188" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Independent DDL
      </text>

      <line x1="527" y1="112" x2="527" y2="148" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bc-arr-ok)" />
      <line x1="731" y1="112" x2="731" y2="148" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bc-arr-ok)" />

      <text x="629" y="222" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--ok)">
        Independent schema evolution, fault isolation &amp; team autonomy
      </text>
    </svg>
  );
}

function CompatibilityLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Schema compatibility modes showing Backward, Forward, and Full compatibility between Writer and Reader schema versions v1 and v2"
    >
      <defs>
        <marker id="compat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Card 1: Backward */}
      <rect x="14" y="12" width="260" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="144" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Backward Compatibility
      </text>
      <text x="144" y="53" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        New Reader (v2) reads Old Writer (v1)
      </text>

      <rect x="34" y="72" width="90" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="79" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Writer v1</text>
      <text x="79" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">older bytes</text>

      <rect x="164" y="72" width="90" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="209" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Reader v2</text>
      <text x="209" y="106" textAnchor="middle" fontSize="8.8" fill="var(--accent)">uses defaults</text>

      <line x1="124" y1="94" x2="158" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#compat-arr)" />

      <text x="144" y="146" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--text)">
        Deploy Order: Consumers FIRST
      </text>
      <text x="144" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        + Add optional field (default)
      </text>
      <text x="144" y="184" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        − Delete field only if v2 ignores
      </text>
      <text x="144" y="206" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Breaks if new field is required
      </text>

      {/* Card 2: Forward */}
      <rect x="290" y="12" width="260" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="420" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Forward Compatibility
      </text>
      <text x="420" y="53" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Old Reader (v1) reads New Writer (v2)
      </text>

      <rect x="310" y="72" width="90" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="355" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Writer v2</text>
      <text x="355" y="106" textAnchor="middle" fontSize="8.8" fill="var(--teal)">new tag #4</text>

      <rect x="440" y="72" width="90" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="485" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Reader v1</text>
      <text x="485" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">skips #4</text>

      <line x1="400" y1="94" x2="434" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#compat-arr)" />

      <text x="420" y="146" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--text)">
        Deploy Order: Producers FIRST
      </text>
      <text x="420" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        + Add field (v1 skips unknown tags)
      </text>
      <text x="420" y="184" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        − Never drop fields v1 requires
      </text>
      <text x="420" y="206" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Breaks if tag# reused or retyped
      </text>

      {/* Card 3: Full */}
      <rect x="566" y="12" width="260" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="696" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Full Compatibility
      </text>
      <text x="696" y="53" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Backward ∩ Forward (Any Deploy Order)
      </text>

      <rect x="586" y="72" width="220" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="696" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v1 ↔ v2 Mixed Canary Fleet
      </text>
      <text x="696" y="106" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Zero lockstep coordination
      </text>

      <text x="696" y="146" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--text)">
        Allowed Mutations Only:
      </text>
      <text x="696" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        + Add optional field w/ fresh tag#
      </text>
      <text x="696" y="184" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        − Remove only already-optional field
      </text>
      <text x="696" y="206" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reserve deleted tag numbers forever!
      </text>
    </svg>
  );
}

function ExpandContractDdlSvg() {
  const phases = [
    {
      num: 'Phase 1 · Expand',
      border: 'var(--accent)',
      bg: 'var(--accent-soft)',
      ddl: 'ADD phone_e164 NULL',
      lock: 'Metadata-only (ms)',
      v1: 'v1: R/W phone ✓',
      v2: 'v2: not deployed',
    },
    {
      num: 'Phase 2 · Dual-Write',
      border: 'var(--teal)',
      bg: 'var(--teal-soft)',
      ddl: 'Backfill 1k batches',
      lock: 'Row-level (no stall)',
      v1: 'v1: trigger fills e164',
      v2: 'v2: writes BOTH cols',
    },
    {
      num: 'Phase 3 · Cutover',
      border: 'var(--purple)',
      bg: 'var(--purple-soft)',
      ddl: 'NOT VALID → VALIDATE',
      lock: 'SHARE UPDATE EXCLUSIVE',
      v1: 'v1: drains to 0%',
      v2: 'v2: reads phone_e164',
    },
    {
      num: 'Phase 4 · Contract',
      border: 'var(--ok)',
      bg: 'var(--ok-soft)',
      ddl: 'DROP COLUMN phone',
      lock: 'Catalog drop only',
      v1: 'v1: 0 pods live',
      v2: 'v2: writes e164 only',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-phase Expand-Contract zero-downtime database Data Definition Language migration across rolling application deployments"
    >
      <defs>
        <marker id="ec-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {phases.map((p, idx) => {
        const x = 16 + idx * 206;
        return (
          <g key={p.num}>
            <rect x={x} y="14" width="190" height="190" rx="10" fill="var(--bg-elevated)" stroke={p.border} strokeWidth="1.8" />
            <rect x={x} y="14" width="190" height="32" rx="10" fill={p.bg} />
            <text x={x + 95} y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={p.border}>
              {p.num}
            </text>

            <text x={x + 95} y="66" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
              DDL / Migration Step
            </text>
            <rect x={x + 12} y="73" width="166" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={x + 95} y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.ddl}
            </text>

            <text x={x + 95} y="118" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
              Lock: <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-secondary)">{p.lock}</tspan>
            </text>

            <rect x={x + 12} y="130" width="166" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={x + 95} y="147" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.v1}
            </text>

            <rect x={x + 12} y="164" width="166" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x={x + 95} y="181" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
              {p.v2}
            </text>

            {idx < 3 && (
              <line x1={x + 190} y1="109" x2={x + 203} y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ec-arr)" />
            )}
          </g>
        );
      })}

      {/* Bottom Invariant Strip */}
      <rect x="16" y="216" width="808" height="36" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="238" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Invariant: Every schema change takes ≥ 2 deploys so App v1 and App v2 never observe an incompatible table
      </text>
    </svg>
  );
}

function MoneyUnitsTimeSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Contract invariants for Money and Physical Units using fixed-point minor units and explicit unit suffixes, and Time using UTC instants versus local IANA timezone wall-clocks across Daylight Saving Time transitions"
    >
      {/* Left: Money & Physical Units */}
      <rect x="14" y="10" width="396" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="212" y="33" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        1. Money &amp; Unit-Safe Schema Contracts
      </text>
      <text x="212" y="49" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Ban binary floating point &amp; ambiguous unitless scalars
      </text>

      <rect x="30" y="62" width="364" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="81" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        HAZARD: float64 price = 0.1 + 0.2 → 0.30000000000000004
      </text>
      <text x="42" y="99" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HAZARD: timeout = 30 (ms? sec? min?) → silent 1000× outage
      </text>
      <text x="42" y="113" fontSize="8.2" fill="var(--danger)">
        Rounding drift breaks ledger balance; unit mismatch breaks SLAs
      </text>

      <rect x="30" y="130" width="364" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="149" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SAFE: int64 amount_minor + string currency (ISO 4217)
      </text>
      <text x="42" y="166" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        USD=10⁻² (1999=$19.99) · JPY=10⁰ · KWD=10⁻³ · DECIMAL(19,4) FX
      </text>
      <text x="42" y="183" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        SAFE: timeout_ms / payload_bytes / google.protobuf.Duration
      </text>
      <text x="42" y="198" fontSize="8.2" fill="var(--text-secondary)">
        Explicit unit suffix + deterministic HALF_EVEN rounding mode
      </text>

      {/* Right: Time & Timezone Invariants */}
      <rect x="430" y="10" width="396" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="628" y="33" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        2. UTC Instant vs. Future Local Zoned Time
      </text>
      <text x="628" y="49" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Why &quot;+ 24 hours&quot; != &quot;same local time tomorrow&quot; across DST
      </text>

      <rect x="446" y="62" width="364" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="458" y="81" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        DST Jump (America/New_York Spring Forward):
      </text>
      <text x="458" y="98" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2026-03-08 01:30 EST + 86,400s = 2026-03-09 02:30 EDT!
      </text>
      <text x="458" y="113" fontSize="8.2" fill="var(--text-secondary)">
        23-hour day shifts naive +24h alarms &amp; billing cycles by 1 hour
      </text>

      <rect x="446" y="130" width="364" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="458" y="149" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Past/Instant: UTC TIMESTAMPTZ / RFC 3339 (...Z)
      </text>
      <text x="458" y="166" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Future Schedule: local_time + IANA tzid (&quot;America/New_York&quot;)
      </text>
      <text x="458" y="183" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Elapsed TTLs: CLOCK_MONOTONIC (immune to NTP leaps)
      </text>
      <text x="458" y="198" fontSize="8.2" fill="var(--text-secondary)">
        Resolve future wall-clocks via live tzdb at execution time
      </text>

      {/* Bottom Invariant */}
      <rect x="14" y="226" width="812" height="30" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="245" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Invariant: Fixed-point minor units for money · unit-suffixed fields · UTC for history, (wall_time, tzid) for future schedules
      </text>
    </svg>
  );
}

function DualWriteReconciliationSvg() {
  return (
    <svg
      viewBox="0 0 840 274"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Zero-downtime migration verification using App v2 dual-writes, asynchronous shadow reads, bounded backfill rate limiter with idempotent keyset cursors, and continuous online plus offline reconciliation"
    >
      <defs>
        <marker id="dw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dw-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Lane 1: Online Dual-Write & Shadow Reads */}
      <rect x="14" y="10" width="812" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Online Path: Dual-Write + Asynchronous Shadow Reads
      </text>
      <rect x="28" y="40" width="150" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="103" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        App v2 Router
      </text>
      <line x1="178" y1="56" x2="226" y2="56" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#dw-arr)" />
      <rect x="232" y="40" width="180" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="322" y="60" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Source (Authoritative R/W)
      </text>
      <line x1="412" y1="56" x2="462" y2="56" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#dw-arr-ok)" />
      <rect x="468" y="40" width="176" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="556" y="60" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Target (Shadow R/W)
      </text>
      <rect x="658" y="36" width="154" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="735" y="52" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Shadow Diff Metric
      </text>
      <text x="735" y="66" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Return Source; log diffs
      </text>

      {/* Lane 2: Bounded Zero-Downtime Backfill */}
      <rect x="14" y="92" width="812" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="28" y="112" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        2. Zero-Downtime Backfill: Chunked Idempotent Cursors + Adaptive Rate Limiter
      </text>
      <rect x="28" y="122" width="236" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="146" y="142" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Keyset Cursor: WHERE id &gt; $c LIMIT 1k
      </text>
      <line x1="264" y1="138" x2="304" y2="138" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#dw-arr)" />
      <rect x="310" y="122" width="230" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="425" y="142" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Rate Limiter (Lag &lt; 100ms, IOPS)
      </text>
      <line x1="540" y1="138" x2="580" y2="138" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#dw-arr-ok)" />
      <rect x="586" y="122" width="226" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="699" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fence: WHERE ver &lt; $src_ver
      </text>

      {/* Lane 3: Continuous Online + Offline Reconciliation */}
      <rect x="14" y="174" width="812" height="58" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="194" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Continuous Drift Repair: Online Event Reconciler + Offline Bulk Checksum Audit
      </text>
      <rect x="28" y="201" width="378" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="217" y="217" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Online Repair: CDC/Shadow mismatch → idempotent patch
      </text>
      <rect x="424" y="201" width="388" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="618" y="217" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Offline Audit: Read-replica range hash → 0 drift cutover gate
      </text>

      {/* Bottom Banner */}
      <rect x="14" y="238" width="812" height="28" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="256" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cutover Rule: Never switch primary reads until Shadow Read parity ≥ 99.999% AND Offline Reconciler reports 0 drift
      </text>
    </svg>
  );
}

export const boundariesContractsAndSchemasTopic: Topic = {
  id: 'boundaries-contracts-schemas',
  number: '3.1',
  title: 'Service Boundaries, API Contracts & Schema Evolution',
  summary:
    'Decompose domains without building a distributed monolith, choose between gRPC/Protobuf, REST, GraphQL, and event backbones, fix deep-pagination cliffs, and evolve wire schemas and database DDL with zero downtime.',
  status: 'ready',
  sections: [
    {
      id: 'domain-boundaries-api-styles',
      number: '3.1.1',
      title: 'Domain Boundaries, RPC Styles & Pagination Cliffs',
      depth: 'concept',
      summary:
        'Prevent distributed monoliths with Bounded Contexts, compare synchronous RPC (gRPC + Protobuf) vs. REST/GraphQL vs. async event backbones, and replace O(N) OFFSET pagination with O(log N) keyset cursors.',
      prerequisites: ['Chapter 2 (Capacity Planning, QPS/RPS & Tail-Latency Amplification)'],
      terms: [
        'Bounded Context',
        'Distributed Monolith',
        'Remote Procedure Call (RPC)',
        'Keyset / Cursor Pagination',
        'ISO 4217 Minor Units',
        'IANA Timezone (tzid)',
      ],
      slides: [
        {
          id: 'service-boundaries-distributed-monolith',
          title: 'Bounded Contexts vs. The Distributed Monolith Trap',
          subtitle:
            'Why splitting binaries without private Databases (DBs), Application Programming Interfaces (APIs), Google Remote Procedure Call (gRPC) contracts, and independent Data Definition Language (DDL) makes reliability worse',
          tag: 'Concept · Domain Boundaries',
          fragments: 2,
          takeaway:
            'A service boundary is a data-ownership and schema-evolution boundary: if two services share database tables or deploy in lockstep, you built a distributed monolith.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BoundedContextVsDistributedMonolithSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Smells of a Distributed Monolith
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Two microservices read/write the same Structured Query Language (SQL) tables, pass internal
                      database row models as Data Transfer Objects (DTOs), or require coordinated lockstep deployments
                      to keep Remote Procedure Call (RPC) chains passing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Clean Bounded Context Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every domain owns a private database and exposes only a versioned Application Programming Interface
                      (API) plus immutable domain events. Cross-domain queries use local read projections—never foreign
                      keys across service boundaries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A monolith with clean internal module interfaces often has <em>better</em> latency and atomicity than a
                prematurely split microservice fleet. When teams split services along technical layers ("auth-db-service",
                "user-repo-service") instead of <strong>Domain-Driven Design Bounded Contexts</strong> (Eric Evans,
                2003), every user request fans out across 5–10 synchronous network hops while still sharing underlying
                schema locks.
              </p>
              <p>
                Recall Ch 2’s Fan-Out Tail Amplification (<MathFormula tex="1 - (1-p)^k" />): turning an in-process
                function call (tens of nanoseconds) into a synchronous network RPC (milliseconds + serialization + tail
                retries) multiplies both latency and outage blast radius unless the boundary isolates failure domains
                and independent release cadences.
              </p>
              <Callout kind="invariant" title="Test Your Boundary Before Extracting a Service">
                Ask: "Can Team A ship 10 schema and code changes this week without notifying Team B?" If the answer is
                no—because Team B queries Team A’s tables directly or shares an unversioned library struct—keep it a
                modular monolith until the data boundary is enforced.
              </Callout>
            </>
          ),
          terms: ['Bounded Context', 'Distributed Monolith', 'Remote Procedure Call (RPC)'],
          references: [
            {
              label: 'Domain-Driven Design: Tackling Complexity in the Heart of Software',
              authors: 'Evans, E.',
              venue: 'Addison-Wesley',
              year: 2003,
            },
            {
              label: 'Building Microservices (2nd ed.)',
              authors: 'Newman, S.',
              venue: 'O’Reilly Media',
              year: 2021,
            },
          ],
        },
        {
          id: 'sync-rpc-rest-graphql-async',
          title: 'Contract Styles: gRPC/Protobuf vs. REST vs. GraphQL vs. Async Events',
          subtitle:
            'Comparing Google Remote Procedure Call (gRPC) + Protocol Buffers (Protobuf) over HTTP/2 against Representational State Transfer (REST), Graph Query Language (GraphQL), and event backbones',
          tag: 'Concept · API Protocols',
          fragments: 2,
          takeaway:
            'Use gRPC + Protobuf for internal service RPC, REST for cacheable public APIs, GraphQL as a client-aggregation Backend-for-Frontend (BFF), and async events for temporal decoupling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Wire Payload Size for an OrderSummary Record (Bytes, Lower = Less Serialization & Bandwidth)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Protobuf (gRPC over HTTP/2)',
                    sublabel: 'Binary field-tag varints, multiplexed streams, strict .proto contract',
                    value: 68,
                    displayValue: '68 B (1.0x)',
                    tone: 'ok',
                  },
                  {
                    label: 'JSON over REST (HTTP/1.1 or HTTP/2)',
                    sublabel: 'JavaScript Object Notation keys repeated per payload; CDN-cacheable GETs',
                    value: 245,
                    displayValue: '245 B (3.6x)',
                    tone: 'accent',
                  },
                  {
                    label: 'GraphQL Query + JSON Response',
                    sublabel: 'Client selects exact fields; prevents over-fetching on mobile clients',
                    value: 210,
                    displayValue: '210 B (varies)',
                    tone: 'purple',
                  },
                ]}
                footnote="gRPC uses Hypertext Transfer Protocol version 2 (HTTP/2) multiplexing + Protobuf binary framing; REST pairs with Content Delivery Networks (CDNs); GraphQL aggregates Backend-for-Frontend (BFF) views."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Synchronous RPC: REST vs. gRPC vs. GraphQL</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Representational State Transfer (REST)</strong> shines for public HTTP APIs needing browser
                      compatibility and Content Delivery Network (CDN) caching. <strong>gRPC + Protobuf</strong> cuts
                      internal Central Processing Unit (CPU) serialization cost and enforces typed deadlines.{' '}
                      <strong>Graph Query Language (GraphQL)</strong> suits Backend-for-Frontend (BFF) aggregation—never
                      raw unguarded database pass-throughs (N+1 query / depth attacks).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      When to Switch to an Async Event Backbone
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If the caller needs an immediate decision (e.g., auth check, inventory reserve), use{' '}
                      <strong>synchronous RPC</strong> with tight deadlines. If downstream side effects (emails,
                      search indexing, analytics) can tolerate milliseconds-to-seconds lag, emit an{' '}
                      <strong>asynchronous event</strong> so slow consumers never stall user checkout.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how each protocol optimizes a different bottleneck:
              </p>
              <ul>
                <li>
                  <strong>gRPC (HTTP/2 + Protobuf):</strong> Binary serialization skips parsing ASCII field names and
                  floating-point strings (often 3–5× smaller payloads and 5–10× less CPU than JavaScript Object Notation
                  (JSON)), while HTTP/2 multiplexes hundreds of concurrent RPC streams over one Transmission Control
                  Protocol (TCP) connection and propagates per-hop deadlines (<code>grpc-timeout</code>).
                </li>
                <li>
                  <strong>REST + OpenAPI:</strong> Ubiquitous HTTP status codes, idempotent <code>GET</code> caching via{' '}
                  <code>ETag</code> and <code>Cache-Control</code>, and zero special client proxies needed for external
                  partners.
                </li>
                <li>
                  <strong>GraphQL:</strong> Solves mobile over-fetching/under-fetching across heterogeneous clients, but
                  requires persisted queries, depth/complexity cost limits, and DataLoader batching to avoid exploding
                  downstream databases.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Architectural Styles and the Design of Network-based Software Architectures',
              authors: 'Fielding, R. T.',
              venue: 'UC Irvine PhD Dissertation (REST)',
              year: 2000,
            },
            {
              label: 'HTTP/2 Specification',
              authors: 'Thomson, M. & Benfield, C.',
              venue: 'IETF RFC 9113',
              year: 2022,
            },
          ],
        },
        {
          id: 'pagination-offset-vs-keyset',
          title: 'The Deep-Pagination Cliff: OFFSET vs. Keyset (Cursor) Pagination',
          subtitle:
            'Why SQL OFFSET 1,000,000 forces O(N) scans and skips/duplicates rows under live writes—and how Balanced Tree (B-Tree) cursors stay O(log N)',
          tag: 'Concept · List Contracts',
          takeaway:
            'Never expose raw SQL OFFSET in high-volume feed or list APIs: use an opaque Keyset Cursor encoding the last seen (sort_key, tiebreaker_id) for O(log N + K) index seeks.',
          visual: (
            <Derivation
              title="Latency & Correctness Cost: OFFSET Pagination vs. Keyset / Cursor Pagination"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Naive SQL OFFSET K Scans & Discards P·K Rows',
                  tex: '\\text{Cost}(\\text{OFFSET } P\\cdot K \\text{ LIMIT } K) = O(P\\cdot K + K) \\;\\text{heap/index tuples}',
                  note: 'PostgreSQL/MySQL must walk and count all P·K skipped index entries (and often check heap tuple visibility) before returning K=20 rows. Page 50,000 scans 1,000,000 rows!',
                },
                {
                  label: '2. Concurrent Insert Drift Causes Duplicate Rows Across Pages',
                  tex: '\\text{Page 1: } [r_1..r_{20}] \\xrightarrow{+1\\text{ new row at top}} \\text{OFFSET 20 skips } r_{20}\\text{? No—duplicates } r_{20}!',
                  note: 'If a new item inserts at the head while the user reads Page 1, every row shifts down by 1—so OFFSET 20 returns row r₂₀ a second time (and deletes silently skip rows).',
                },
                {
                  label: '3. Keyset / Seek Predicate Jumps Directly in B-Tree Index',
                  tex: '\\text{WHERE } (\\text{created\\_at}, \\text{id}) < (t_{\\text{last}}, \\text{id}_{\\text{last}}) \\;\\text{ORDER BY created\\_at DESC, id DESC LIMIT } K',
                  note: 'Using a composite Balanced Tree (B-Tree) index on (created_at DESC, id DESC), the database performs a binary tree seek in O(log N + K) regardless of page depth—and new inserts never duplicate seen rows.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the two traps when engineers implement cursor pagination:
              </p>
              <ol>
                <li>
                  <strong>Non-unique sort key:</strong> Seeking only on <code>WHERE created_at &lt; $t</code> silently
                  drops rows sharing the exact same timestamp! Always append a deterministic unique tiebreaker such as{' '}
                  <code>id</code> in a tuple comparison <code>(created_at, id) &lt; ($t, $id)</code>.
                </li>
                <li>
                  <strong>Leaking internal schema in cursors:</strong> Base64-encode and optionally HMAC-sign the
                  cursor token (e.g., <code>next_cursor=eyJ0IjoxNzAw...</code>) so clients treat it as an opaque token
                  rather than parsing SQL column names.
                </li>
              </ol>
              <Callout kind="production" title="When OFFSET Is Still Acceptable">
                Admin dashboards with small bounded tables (&lt; 5,000 rows) that truly require "Jump to Page 14" UI
                buttons can still use <code>OFFSET</code> with a hard max page cap (e.g., <code>max_offset = 1000</code>),
                whereas infinite-scroll feeds, webhooks, and export APIs must use Keyset Cursors.
              </Callout>
            </>
          ),
          terms: ['Keyset / Cursor Pagination'],
        },
        {
          id: 'money-units-and-time-invariants',
          title: 'Contract Value Invariants: Money, Units & Time/Timezone Semantics',
          subtitle:
            'Eliminating IEEE-754 floating-point ledger drift, unitless scalar disasters, and Daylight Saving Time (DST) scheduling bugs in schemas and APIs',
          tag: 'Staff · Contract Value Invariants',
          fragments: 2,
          takeaway:
            'Store money in integer minor units + ISO 4217 currency (or fixed DECIMAL), suffix every physical scalar with its unit, and separate UTC instants from future (local_time, IANA tzid) schedules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MoneyUnitsTimeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Fixed-Point Money &amp; Explicit Units</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Binary <code>float64</code> cannot represent base-10 decimals like <code>0.10</code> exactly,
                      breaking double-entry ledger invariants. Store <code>int64 amount_minor</code> +{' '}
                      <code>currency</code> (respecting currency exponents: <code>USD = 2</code>, <code>JPY = 0</code>,{' '}
                      <code>KWD = 3</code>) or fixed <code>DECIMAL(19, 4)</code> for sub-cent rates, and suffix every
                      scalar field with its unit (<code>timeout_ms</code>, <code>size_bytes</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. UTC Instant vs. Future Local Wall-Clock
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>&ldquo;24 hours from now&rdquo; != &ldquo;same local time tomorrow&rdquo;</strong> across
                      Daylight Saving Time (DST) transitions (a 23-hour or 25-hour day!). Store UTC{' '}
                      <code>instant</code> (<code>TIMESTAMPTZ</code>) for past events, <code>CLOCK_MONOTONIC</code> for
                      elapsed TTLs/leases, and <code>(local_wall_time, iana_tzid)</code> for future human schedules.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly two temporal rules prevent subtle production incidents:
              </p>
              <ul>
                <li>
                  <strong>Never convert future recurring schedules to UTC at write time:</strong> If a user schedules a
                  daily 09:00 AM alert in <code>America/Sao_Paulo</code> or <code>Europe/London</code> and the
                  government alters DST rules next month, a pre-computed UTC timestamp fires an hour early or late.
                  Storing <code>(&quot;09:00:00&quot;, &quot;Europe/London&quot;)</code> and resolving via current{' '}
                  <code>tzdb</code> keeps local wall-clock intent intact—while explicitly documenting how nonexistent
                  spring-forward times (<code>02:30</code>) and ambiguous fall-back times (<code>01:30</code> twice)
                  resolve.
                </li>
                <li>
                  <strong>Never subtract wall clocks for lease timeouts:</strong> Network Time Protocol (NTP) steps or
                  slew adjustments can jump <code>CLOCK_REALTIME</code> backward; always compute lease TTLs and rate-limit
                  windows using monotonic clocks.
                </li>
              </ul>
              <Callout kind="pitfall" title="Unitless Numbers & Rounding Drift Silently Corrupt Contracts">
                A caller passing <code>timeout: 5</code> expecting seconds to a server reading milliseconds silently
                triggers instant timeouts. Prefer typed Protobuf <code>google.protobuf.Duration</code> or explicit
                unit suffixes (<code>_ms</code>, <code>_bytes</code>, <code>_minor</code>), and specify deterministic
                rounding (<code>HALF_EVEN</code> / banker’s rounding) at currency-conversion boundaries.
              </Callout>
            </>
          ),
          terms: ['ISO 4217 Minor Units', 'IANA Timezone (tzid)'],
        },
      ],
    },
    {
      id: 'wire-serialization-compatibility',
      number: '3.1.2',
      title: 'Wire Formats, Field Tags & Compatibility Modes',
      depth: 'mechanism',
      summary:
        'Understand how Protocol Buffers (Protobuf) encode field numbers instead of names, derive Backward, Forward, and Full compatibility rules, and verify safe schema rollout orders.',
      prerequisites: ['Section 3.1.1 (API Protocols)'],
      terms: [
        'Protocol Buffers (Protobuf)',
        'Backward Compatibility',
        'Forward Compatibility',
        'Full Compatibility',
      ],
      slides: [
        {
          id: 'protobuf-wire-format-tags',
          title: 'Inside Protobuf Wire Format: Field Numbers, Varints & Unknown Fields',
          subtitle:
            'Why renaming a field in .proto is wire-safe while renumbering or changing its wire type corrupts payloads',
          tag: 'Mechanism · Binary Encoding',
          takeaway:
            'Protobuf identifies fields on the wire solely by (field_number << 3) | wire_type—never by field name—allowing older parsers to skip unrecognized tags safely.',
          visual: (
            <BitField
              title="Protobuf 1-Byte Tag Layout: (field_number << 3) | wire_type for field #2 (wire_type = 2 Length-Delimited)"
              wordWidthLabel="8-bit Variable-Length Integer (varint) Tag Byte = 0x12"
              defaultSelectedId="field-num"
              segments={[
                {
                  id: 'msb',
                  bits: '7',
                  name: 'MSB Continuation',
                  value: '0',
                  widthWeight: 1,
                  tone: 'purple',
                  description:
                    'Most Significant Bit (MSB) of every varint byte: 0 means this is the final byte; 1 means the next byte holds higher-order bits of field_number.',
                  hardwareEffect: 'Field numbers 1–15 fit in a single 1-byte tag; tags 16–2047 require 2 bytes.',
                },
                {
                  id: 'field-num',
                  bits: '6:3',
                  name: 'field_number (Tag ID)',
                  value: '0010 (2)',
                  widthWeight: 4,
                  tone: 'ok',
                  description:
                    '4-bit field identifier assigned in the .proto schema (e.g., string email = 2;). Field names like "email" are NEVER transmitted on the wire.',
                  hardwareEffect: 'Renaming "email" to "contact_email" keeps tag #2 identical on the wire—100% compatible!',
                },
                {
                  id: 'wire-type',
                  bits: '2:0',
                  name: 'wire_type',
                  value: '010 (2)',
                  widthWeight: 3,
                  tone: 'accent',
                  description:
                    'Tells an older reader how many bytes to skip if field_number is unknown: 0=Varint, 1=64-bit fixed, 2=Length-delimited (bytes/string/submessage), 5=32-bit fixed.',
                  hardwareEffect: 'Enables O(1) byte-skipping of unknown fields without needing the writer’s .proto file.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Contrast JSON with <strong>Protocol Buffers (Protobuf)</strong>: JSON repeats string keys (
                <code>"customer_id"</code>) inside every payload, so renaming a JSON field immediately breaks readers
                unless both names are dual-parsed. Protobuf strips all field names at compile time and emits a compact
                varint tag <code>(field_number &lt;&lt; 3) | wire_type</code>.
              </p>
              <p>
                That single bit-packing decision creates two ironclad evolution rules:
              </p>
              <ul>
                <li>
                  <strong>Never reuse a deleted field number:</strong> If field <code>3</code> used to be{' '}
                  <code>int32 legacy_tax_cents</code> and you delete it and later assign <code>3</code> to{' '}
                  <code>string coupon_code</code>, old messages still in Kafka queues will decode integers as malformed
                  UTF-8 strings! Mark deleted tags with <code>reserved 3;</code>.
                </li>
                <li>
                  <strong>Preserve unknown fields in proxies:</strong> Modern Protobuf parsers retain unknown field
                  bytes when re-serializing messages so intermediate routers don’t strip newer fields added by upstream
                  services.
                </li>
              </ul>
            </>
          ),
          terms: ['Protocol Buffers (Protobuf)'],
          references: [
            {
              label: 'Designing Data-Driven Applications (Ch. 4: Encoding and Evolution)',
              authors: 'Kleppmann, M.',
              venue: 'O’Reilly Media',
              year: 2017,
            },
            {
              label: 'Protocol Buffers Encoding Guide (Wire Format & Field Tags)',
              authors: 'Google LLC',
              venue: 'protobuf.dev Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'compatibility-modes-lattice',
          title: 'Schema Compatibility Modes: Backward, Forward & Full Compatibility',
          subtitle:
            'Why compatibility direction determines whether you deploy Producers first, Consumers first, or either order',
          tag: 'Mechanism · Compatibility Rules',
          fragments: 2,
          takeaway:
            'Backward compatibility lets new consumers read old payloads (deploy consumers first); Forward compatibility lets old consumers skip new fields (deploy producers first); Full compatibility allows arbitrary canary order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CompatibilityLatticeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Safe vs. Unsafe Mutations</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Adding an <strong>optional</strong> field with a default value and a fresh tag number is{' '}
                      <strong>Full-compatible</strong>. Adding a <strong>required</strong> field breaks Backward
                      compatibility (old payloads lack it); changing a field’s wire type (e.g., <code>int32</code> →{' '}
                      <code>string</code>) breaks both directions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Proto3 Subtle Trap: Implicit Zero Defaults
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Proto3, scalar fields default to <code>0</code> / <code>""</code> / <code>false</code> when
                      omitted on the wire—so a reader cannot distinguish "explicitly set to 0" from "omitted by v1
                      writer" unless the field uses explicit <code>optional</code> field presence!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how compatibility maps directly to deployment choreography across asynchronous Kafka/PubSub
                pipelines and synchronous RPC fleets:
              </p>
              <ul>
                <li>
                  <strong>If your schema registry enforces BACKWARD:</strong> You must upgrade all downstream{' '}
                  <strong>Consumers</strong> to <code>v2</code> before any Producer starts emitting <code>v2</code>.
                </li>
                <li>
                  <strong>If your schema registry enforces FORWARD:</strong> You can upgrade <strong>Producers</strong>{' '}
                  first—older Consumers ignore new fields until they roll forward.
                </li>
                <li>
                  <strong>If your schema registry enforces FULL (or FULL_TRANSITIVE):</strong> Rolling deploys and
                  canaries can upgrade Producers and Consumers in any order—and roll back safely!
                </li>
              </ul>
            </>
          ),
          terms: ['Backward Compatibility', 'Forward Compatibility', 'Full Compatibility'],
          references: [
            {
              label: 'Designing Data-Driven Applications (Ch. 4: Modes of Dataflow)',
              authors: 'Kleppmann, M.',
              venue: 'O’Reilly Media',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-api-pagination-compat',
          title: 'Diagnostic Check: Keyset Pagination & Protobuf Wire Compatibility',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          takeaway:
            'Full-compatible Protobuf evolution requires fresh reserved-safe tag numbers with optional fields, while deep chronological feeds require (timestamp, unique_id) keyset cursors.',
          visual: (
            <CheckQuestion
              scenario="An Orders feed uses Protobuf over gRPC. An engineer wants to (1) replace legacy field `int32 discount_pct = 4` with `string promo_code = 4` in one release, and (2) switch Page 10,000 pagination from `OFFSET 200000 LIMIT 20` to `WHERE created_at < $ts ORDER BY created_at DESC LIMIT 20`."
              prompt="Which two latent bugs will this change introduce in production under mixed v1/v2 traffic and concurrent order inserts?"
              options={[
                {
                  id: 'a',
                  label: 'JSON key renaming fails old v1 readers; B-Tree index scans force O(N) table locks',
                  detail: 'Protobuf sends ASCII field names on the wire while keyset queries lock pages.',
                },
                {
                  id: 'b',
                  label: 'Reusing tag #4 corrupts wire decoding; omitting tiebreaker id drops same-timestamp rows',
                  detail: 'Incompatible wire types fail parsing and non-unique cursor keys skip ties.',
                },
                {
                  id: 'c',
                  label: 'Proto3 optional fields break forward compatibility; OFFSET duplicates rows on deletes',
                  detail: 'Older v1 readers cannot skip unknown optional tags added in a v2 message.',
                },
                {
                  id: 'd',
                  label: 'Varint tags require field reordering; descending indexes disable HTTP/2 framing',
                  detail: 'Database sort order couples directly to transport-layer TCP packet framing.',
                },
              ]}
              correctId="b"
              explanation="Reusing Protobuf field tag #4 with a different wire type (Varint 0 -> Length-delimited 2) causes v1/v2 parsers to misinterpret bytes or throw wire-format errors; deleted tags must be marked `reserved 4;` and `promo_code` assigned a fresh tag (e.g., = 5). Meanwhile, keyset pagination on `created_at` alone silently skips ties whenever multiple orders share the same millisecond/microsecond; the cursor must compare the unique composite tuple `(created_at, id) < ($ts, $id)`."
            />
          ),
          notes: (
            <>
              <p>
                Notice why both bugs pass unit tests on a developer laptop (single version, low traffic with distinct
                timestamps) and explode only in production under rolling canary deploys and burst writes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'expand-contract-ddl-internals',
      number: '3.1.3',
      title: 'Zero-Downtime Database Migrations: Expand–Contract DDL',
      depth: 'internals',
      summary:
        'Eliminate rolling-deploy schema skew and PostgreSQL/MySQL table-lock outages using the 4-phase Expand–Contract Data Definition Language (DDL) pattern, batched backfills, and CONCURRENTLY / NOT VALID lock hygiene.',
      prerequisites: ['Section 3.1.2 (Compatibility Modes)'],
      terms: [
        'Expand–Contract Migration',
        'Data Definition Language (DDL)',
        'ACCESS EXCLUSIVE Lock',
        'Shadow Read',
        'Dual-Write Reconciliation',
      ],
      slides: [
        {
          id: 'expand-contract-ddl-pattern',
          title: 'The Expand–Contract Pattern: Why Database Migrations Need ≥ 2 Deploys',
          subtitle:
            'Bridging rolling application fleets with zero-downtime Data Definition Language (DDL) without ACCESS EXCLUSIVE locks or v1/v2 schema version skew',
          tag: 'Internals · Zero-Downtime DDL',
          fragments: 2,
          takeaway:
            'Never rename, drop, or enforce a strict NOT NULL constraint in a single deploy: Expand with a nullable column, Dual-Write + Batch Backfill, Cut over reads, then Contract.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ExpandContractDdlSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Single-Step RENAME / DROP Breaks Rolling Deploys
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      During a Kubernetes rolling update, <code>App v1</code> and <code>App v2</code> run simultaneously
                      for minutes. If DDL runs first, <code>v1</code> crashes on missing columns; if <code>v2</code>{' '}
                      deploys first, <code>v2</code> crashes on uncreated columns!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Hidden Lock Queue Disaster in PostgreSQL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even a fast 1 ms <code>ALTER TABLE</code> needing an <code>ACCESS EXCLUSIVE</code> lock queues
                      behind any long-running <code>SELECT</code>—and once queued, blocks <em>every subsequent</em>{' '}
                      read and write behind it until the slow query finishes! Always set{' '}
                      <code>SET lock_timeout = '2s'</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Data Definition Language (DDL) statements (<code>ALTER TABLE</code>, <code>CREATE INDEX</code>) interact
                with both application version skew and storage-engine lock queues:
              </p>
              <ul>
                <li>
                  <strong>Lock queue pileup:</strong> In PostgreSQL, if Transaction A holds an{' '}
                  <code>ACCESS SHARE</code> lock (a slow reporting <code>SELECT</code> running for 45 seconds) and
                  Transaction B requests <code>ACCESS EXCLUSIVE</code> (<code>ALTER TABLE</code>), B blocks waiting for
                  A. Now every fast <code>SELECT</code> / <code>INSERT</code> arriving after B must wait behind B—taking
                  down your API in 3 seconds even though B would take 1 millisecond once acquired!
                </li>
                <li>
                  <strong>Table rewrites:</strong> Older database versions rewrote the entire multi-terabyte heap on{' '}
                  <code>ADD COLUMN ... DEFAULT</code> or type widening (<code>INT → BIGINT</code>). Even on modern
                  PostgreSQL 11+ where constant defaults are metadata-only, changing column types or adding full-table{' '}
                  <code>CHECK</code> constraints still scans/rewrites unless split via <code>NOT VALID</code>.
                </li>
              </ul>
            </>
          ),
          terms: [
        'Expand–Contract Migration',
        'Data Definition Language (DDL)',
        'ACCESS EXCLUSIVE Lock',
        'Shadow Read',
        'Dual-Write Reconciliation',
      ],
        },
        {
          id: 'expand-contract-sql-walkthrough',
          title: 'Production PostgreSQL Expand–Contract & Non-Blocking Lock Hygiene',
          subtitle:
            'Step-by-step SQL commands using lock_timeout, throttled keyset backfill, CONCURRENTLY, and NOT VALID constraints',
          tag: 'Internals · SQL Execution',
          takeaway:
            'Combine lock_timeout guards, batched keyset backfills (avoiding WAL/replication lag spikes), CREATE INDEX CONCURRENTLY, and NOT VALID -> VALIDATE CONSTRAINT for zero-stall migrations.',
          visual: (
            <CodeWalkthrough
              title="Safe 4-Phase PostgreSQL Migration: users.phone → users.phone_e164"
              filename="expand_contract_phone.sql"
              language="sql"
              code={`-- Phase 1 (Expand): Guard lock wait + metadata-only nullable column
SET lock_timeout = '2s';
ALTER TABLE users ADD COLUMN phone_e164 TEXT;
CREATE INDEX CONCURRENTLY idx_users_phone_e164 ON users (phone_e164);

-- Phase 2 (Dual-Write & Throttled Keyset Backfill Loop — safe for sparse IDs / UUIDs)
WITH batch AS (
  SELECT id FROM users
  WHERE id > $last_id AND phone_e164 IS NULL
  ORDER BY id LIMIT 1000
)
UPDATE users u SET phone_e164 = normalize_e164(u.phone)
FROM batch b WHERE u.id = b.id;

-- Phase 3 (Non-Blocking Constraint Validation before Cutover)
SET lock_timeout = '2s';
ALTER TABLE users ADD CONSTRAINT chk_phone_e164_not_null
  CHECK (phone_e164 IS NOT NULL) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT chk_phone_e164_not_null;

-- Phase 4 (Contract after 100% App v2 & zero v1 traffic)
SET lock_timeout = '2s';
ALTER TABLE users DROP COLUMN phone;`}
              steps={[
                {
                  title: '1. Expand Without Blocking Traffic',
                  lines: [1, 2, 3, 4],
                  tag: 'Phase 1 · Expand',
                  explanation:
                    "SET lock_timeout = '2s' aborts the DDL safely instead of piling up Online Transaction Processing (OLTP) queries behind a slow reader. ADD COLUMN ... TEXT (nullable, no volatile default) is an instant catalog update, and CREATE INDEX CONCURRENTLY builds the index without blocking writes.",
                },
                {
                  title: '2. Dual-Write + Throttled 1k-Row Keyset Backfill',
                  lines: [6, 7, 8, 9, 10, 11, 12, 13],
                  tag: 'Phase 2 · Backfill',
                  explanation:
                    'Never run an unbounded UPDATE across 100M rows—or use id <= $last_id + 1000, which stalls on sparse IDs, deleted gaps, and UUIDs. Keyset batching (WHERE id > $last_id ORDER BY id LIMIT 1000) keeps WAL replication lag and autovacuum bounded while App v2 dual-writes both columns.',
                },
                {
                  title: '3. Two-Step NOT VALID Constraint Check',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'Phase 3 · Cutover',
                  explanation:
                    "Adding a constraint—even NOT VALID—still acquires a brief ACCESS EXCLUSIVE metadata lock, so always guard it with SET lock_timeout = '2s'. VALIDATE CONSTRAINT then scans existing rows under SHARE UPDATE EXCLUSIVE, letting reads and writes continue uninterrupted.",
                },
                {
                  title: '4. Contract After Legacy Fleet Drains',
                  lines: [21, 22, 23],
                  tag: 'Phase 4 · Contract',
                  explanation:
                    'Only after metrics confirm zero App v1 pods and zero queries referencing users.phone (and after a bake window for safe rollback), drop the legacy column with lock_timeout enabled.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle PostgreSQL detail in Phase 3: in PostgreSQL 12+, once a{' '}
                <code>CHECK (phone_e164 IS NOT NULL)</code> constraint is validated, PostgreSQL can even mark the column{' '}
                <code>NOT NULL</code> instantaneously without a second table scan!
              </p>
              <Callout kind="pitfall" title="Avoid CREATE INDEX CONCURRENTLY Inside a Transaction Block">
                <code>CREATE INDEX CONCURRENTLY</code> performs multiple MVCC snapshot passes and{' '}
                <strong>cannot</strong> run inside <code>BEGIN ... COMMIT</code>. Migration runners (Flyway, Liquibase,
                Alembic, Prisma) must mark this step non-transactional—and if it fails mid-build, it leaves behind an{' '}
                <code>INVALID</code> index that writes still maintain until you drop it!
              </Callout>
            </>
          ),
        },
        {
          id: 'dual-write-reconciliation-and-backfills',
          title: 'Dual-Write Reconciliation, Drift Repair & Zero-Downtime Backfills',
          subtitle:
            'Proving data parity across Phase 2 migrations using shadow reads, bounded backfill rate limiters, chunked idempotent cursors, and continuous reconcilers',
          tag: 'Staff · Migration Integrity',
          fragments: 2,
          takeaway:
            'Pair asynchronous shadow reads and throttled keyset backfill cursors (guarded by monotonic versions) with continuous online + offline reconciliation jobs before cutting over primary reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DualWriteReconciliationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Shadow Reads &amp; Version-Fenced Backfills</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      During Phase 2 dual-writes, <strong>Shadow Reads</strong> asynchronously compare{' '}
                      <code>Source</code> vs. <code>Target</code> responses and log field diffs without risking user
                      latency or errors. Backfill workers iterate <strong>chunked idempotent keyset cursors</strong>{' '}
                      (<code>WHERE id &gt; $c LIMIT 1000</code>) with monotonic fencing (
                      <code>WHERE target_ver &lt; $src_ver</code>) so a slow backfill never overwrites a newer live write!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Bounded Rate Limiters &amp; Dual Reconciliation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Gate backfill throughput with a <strong>bounded token-bucket rate limiter</strong> that reads
                      database <code>replica_lag_ms</code> and disk IOPS headroom—pausing automatically during peak
                      traffic. Combine an <strong>online drift repairer</strong> (fixing shadow-read mismatches in
                      seconds) with a periodic <strong>offline range-checksum reconciler</strong> across the full table.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Dual-writes and backfills fail in subtle ways even when every SQL query looks valid: a transient timeout
                writes to <code>Source</code> and misses <code>Target</code>, or a backfill reads row <code>42</code>{' '}
                at version <code>v1</code> just before a live user request bumps row <code>42</code> to <code>v2</code>,
                then the stale backfill overwrites <code>v2</code> back to <code>v1</code>!
              </p>
              <Callout kind="invariant" title="Staff Cutover Gate: Parity Proof + Instant Rollback">
                Never switch authoritative reads in Phase 3 until: (1) 100% shadow reads report{' '}
                <code>&le; 0.001%</code> unexplained mismatch rate, (2) the offline full-keyspace reconciler confirms{' '}
                <strong>0</strong> missing or drifted rows, and (3) dual-writing <em>backwards</em> into the old schema
                stays active during the bake window so a 1-flag rollback loses zero writes.
              </Callout>
            </>
          ),
          terms: ['Shadow Read', 'Dual-Write Reconciliation'],
        },
      ],
    },
  ],
};
