import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function DeclarativeVsImperativeSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Imperative step-by-step provisioning script versus Declarative Infrastructure as Code target-state convergence"
    >
      <defs>
        <marker id="iac-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="iac-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Imperative */}
      <rect x="14" y="10" width="398" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Imperative Provisioning (How-To Script)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Caller specifies exact execution sequence; fails on retries
      </text>

      {[
        { y: 62, title: '1. aws ec2 create-vpc --cidr 10.0.0.0/16', sub: 'Run 1 creates vpc-01a; Run 2 creates duplicate vpc-02b!' },
        { y: 108, title: '2. aws ec2 create-subnet --vpc vpc-01a', sub: 'Step crashes mid-run → orphaned VPC left behind' },
        { y: 154, title: '3. aws ec2 authorize-sg-ingress --port 443', sub: 'Security Group (SG) throws Duplicate unless guarded' },
      ].map((step, i) => (
        <g key={step.title}>
          <rect x="28" y={step.y} width="370" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x="38" y={step.y + 15} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {step.title}
          </text>
          <text x="38" y={step.y + 29} fontSize="8.6" fill="var(--text-secondary)">
            {step.sub}
          </text>
          {i < 2 && (
            <line
              x1="213"
              y1={step.y + 36}
              x2="213"
              y2={step.y + 45}
              stroke="var(--warn)"
              strokeWidth="1.6"
              markerEnd="url(#iac-arr-warn)"
            />
          )}
        </g>
      ))}

      <rect x="28" y="200" width="370" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="213" y="218" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Not Idempotent: f(f(S₀)) ≠ f(S₀) · Manual Rollback Needed
      </text>

      {/* Right: Declarative */}
      <rect x="428" y="10" width="398" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Declarative IaC (Desired Target State S*)
      </text>
      <text x="444" y="48" fontSize="9.6" fill="var(--text-muted)">
        Engine computes diff Δ = S* − S_live and converges safely
      </text>

      <rect x="444" y="62" width="174" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="531" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Desired Spec (S*)
      </text>
      <text x="531" y="96" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        1 VPC + 2 Subnets
      </text>
      <text x="531" y="110" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        + SG port 443
      </text>

      <rect x="636" y="62" width="174" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="723" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Live State (S_live)
      </text>
      <text x="723" y="96" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Observed via Cloud API
      </text>
      <text x="723" y="110" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        + Remote State Graph
      </text>

      <line x1="531" y1="120" x2="590" y2="144" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#iac-arr-ok)" />
      <line x1="723" y1="120" x2="664" y2="144" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#iac-arr-ok)" />

      <rect x="444" y="146" width="366" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="627" y="164" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Diff Engine: Plan = TopologicalSort(S* − S_live)
      </text>
      <text x="627" y="180" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Create missing subnet · Skip unchanged VPC · Update SG in-place
      </text>

      <rect x="444" y="200" width="366" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="218" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Idempotent Convergence: f(f(S₀)) = f(S₀) = S* (0 changes on re-run)
      </text>
    </svg>
  );
}

function ImmutableVsDriftSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Mutable in-place server patching causing configuration drift snowflakes versus Immutable Golden Image builds with Packer"
    >
      {/* Left: Mutable Snowflakes */}
      <rect x="14" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Mutable Servers → Configuration Drift ("Snowflakes")
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Long-lived VMs patched via SSH / Ansible over months
      </text>

      {[
        { x: 28, name: 'Node A (Day 180)', detail: 'OpenSSL 3.0.8', status: 'apt lock failed', tone: 'warn' },
        { x: 154, name: 'Node B (Day 180)', detail: 'OpenSSL 3.0.13', status: 'Manual hotfix', tone: 'danger' },
        { x: 280, name: 'Node C (Day 90)', detail: 'OpenSSL 3.0.11', status: 'Stale systemd', tone: 'warn' },
      ].map((n) => (
        <g key={n.name}>
          <rect
            x={n.x}
            y="62"
            width="118"
            height="92"
            rx="7"
            fill={n.tone === 'danger' ? 'var(--danger-soft)' : 'var(--warn-soft)'}
            stroke={n.tone === 'danger' ? 'var(--danger)' : 'var(--warn)'}
          />
          <text x={n.x + 59} y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.name}
          </text>
          <text x={n.x + 59} y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {n.detail}
          </text>
          <text x={n.x + 59} y="128" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={n.tone === 'danger' ? 'var(--danger)' : 'var(--warn)'}>
            {n.status}
          </text>
          <text x={n.x + 59} y="144" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            Cannot reproduce!
          </text>
        </g>
      ))}

      <rect x="28" y="168" width="370" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="213" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Scale-Out Cliff: New Autoscaled VM boots Day-0 image
      </text>
      <text x="213" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        12-min cloud-init apt upgrade fails when upstream mirror 503s
      </text>

      {/* Right: Immutable Packer Golden Image */}
      <rect x="428" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Immutable Golden Images (Packer CI Bake → Replace)
      </text>
      <text x="444" y="48" fontSize="9.5" fill="var(--text-muted)">
        Zero SSH in prod; patch = bake new signed AMI + replace fleet
      </text>

      {[
        { x: 444, title: '1. Packer Bake', sub: 'Install + CIS harden', foot: 'Tmp builder VM' },
        { x: 570, title: '2. Sign & Test', sub: 'ami-09f4 (sha256)', foot: 'SBOM + CVE scan' },
        { x: 696, title: '3. Fleet Replace', sub: 'Identical clones', foot: '22 s boot · 0 drift' },
      ].map((b) => (
        <g key={b.title}>
          <rect x={b.x} y="62" width="114" height="92" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={b.x + 57} y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.title}
          </text>
          <text x={b.x + 57} y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
            {b.sub}
          </text>
          <text x={b.x + 57} y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.foot}
          </text>
        </g>
      ))}

      <rect x="444" y="168" width="366" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Deterministic Fleet: Hash(Node A) == Hash(Node B) == Hash(Node N)
      </text>
      <text x="627" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Rollback = launch prior verified AMI ID; zero runtime pkg downloads
      </text>
    </svg>
  );
}

function TerraformDagSvg() {
  const nodes = [
    { id: 'vpc', x: 30, y: 92, w: 120, h: 48, lvl: 'L0', title: 'aws_vpc.core', sub: '10.20.0.0/16', tone: 'accent' },
    { id: 'subA', x: 205, y: 40, w: 146, h: 44, lvl: 'L1', title: 'aws_subnet.priv_a', sub: 'az-a · depends(vpc)', tone: 'ok' },
    { id: 'subB', x: 205, y: 102, w: 146, h: 44, lvl: 'L1', title: 'aws_subnet.priv_b', sub: 'az-b · depends(vpc)', tone: 'ok' },
    { id: 'igw', x: 205, y: 164, w: 146, h: 44, lvl: 'L1', title: 'aws_internet_gw', sub: 'depends(vpc)', tone: 'ok' },
    { id: 'nat', x: 408, y: 102, w: 158, h: 48, lvl: 'L2', title: 'aws_nat_gateway', sub: 'depends(subA, igw)', tone: 'purple' },
    { id: 'eks', x: 622, y: 102, w: 188, h: 48, lvl: 'L3', title: 'aws_eks_node_group', sub: 'depends(subA, subB, nat)', tone: 'warn' },
  ];

  const toneColor: Record<string, { fill: string; stroke: string }> = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
  };

  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Terraform 6-node resource dependency Directed Acyclic Graph showing topological levels L0 through L3 for parallel apply"
    >
      <defs>
        <marker id="dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Example: Terraform Resource Dependency Directed Acyclic Graph (DAG)
      </text>
      <text x="814" y="28" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Critical Path = 4 levels · L1 runs 3-way parallel
      </text>

      {/* Edges */}
      {[
        { x1: 150, y1: 112, x2: 203, y2: 62 },
        { x1: 150, y1: 116, x2: 203, y2: 124 },
        { x1: 150, y1: 122, x2: 203, y2: 186 },
        { x1: 351, y1: 62, x2: 406, y2: 118 },
        { x1: 351, y1: 186, x2: 406, y2: 134 },
        { x1: 351, y1: 124, x2: 620, y2: 122 },
        { x1: 566, y1: 126, x2: 620, y2: 126 },
      ].map((e, i) => (
        <line
          key={`dag-e-${i}`}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="var(--border-strong)"
          strokeWidth="1.7"
          markerEnd="url(#dag-arr)"
        />
      ))}

      {nodes.map((n) => {
        const c = toneColor[n.tone];
        return (
          <g key={n.id}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="7" fill={c.fill} stroke={c.stroke} strokeWidth="1.6" />
            <text x={n.x + 8} y={n.y + 15} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke}>
              {n.lvl}
            </text>
            <text x={n.x + n.w / 2} y={n.y + 24} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {n.title}
            </text>
            <text x={n.x + n.w / 2} y={n.y + 39} textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
              {n.sub}
            </text>
          </g>
        );
      })}

      <text x="24" y="218" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Destroy walks reverse topological order (L3 → L2 → L1 → L0). Cycles fail validation before any API call.
      </text>
    </svg>
  );
}

function TerraformVsCrossplaneSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of periodic Terraform CLI pipeline execution versus continuous Kubernetes Crossplane reconciliation"
    >
      {/* Left: Terraform Periodic */}
      <rect x="14" y="10" width="398" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Terraform: Point-in-Time CLI Push (CI/CD Run)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Reconciles ONLY when a human/CI triggers plan &amp; apply
      </text>

      <rect x="28" y="64" width="370" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="213" y="82" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t=0: terraform apply succeeds (State JSON == Cloud)
      </text>
      <text x="213" y="98" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        CI runner exits; zero background process monitors Cloud API
      </text>

      <rect x="28" y="118" width="370" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="213" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        t=2h: Operator edits Security Group in Console (DRIFT!)
      </text>
      <text x="213" y="152" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Drift stays invisible for hours/days until scheduled drift job
      </text>

      <rect x="28" y="172" width="370" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="213" y="194" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Strength: Mature providers, explicit human plan diff before mutation
      </text>

      {/* Right: Crossplane Continuous */}
      <rect x="428" y="10" width="398" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Crossplane: Continuous K8s Control Loop
      </text>
      <text x="444" y="48" fontSize="9.5" fill="var(--text-muted)">
        Kubernetes Custom Resource Definitions (CRDs) watch &amp; heal
      </text>

      <rect x="444" y="64" width="366" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="627" y="82" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Managed Resource CR stored in etcd (Desired Spec)
      </text>
      <text x="627" y="98" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        No separate State JSON file — etcd + live Cloud API are truth
      </text>

      <rect x="444" y="118" width="366" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="627" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Observe → Diff → Update Loop every ~60 s (Self-Healing)
      </text>
      <text x="627" y="152" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Manual console drift detected &amp; reverted automatically in 1 tick
      </text>

      <rect x="444" y="172" width="366" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="627" y="194" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Trade-off: Guard against auto-delete &amp; Cloud API limits
      </text>
    </svg>
  );
}

function BlueGreenVsCanarySvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Blue-Green instant 100 percent cutover versus Weighted Canary gradual traffic progression"
    >
      {/* Left: Blue-Green */}
      <rect x="14" y="10" width="398" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Blue-Green Deployment (2× Fleet · Instant LB Flip)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Two identical environments; Load Balancer swaps 0% ↔ 100%
      </text>

      <rect x="28" y="64" width="175" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="115" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Blue (v1.9) · 100% → 0%
      </text>
      <text x="115" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Kept warm as instant
      </text>
      <text x="115" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1-hop rollback target
      </text>

      <rect x="223" y="64" width="175" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="310" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Green (v2.0) · 0% → 100%
      </text>
      <text x="310" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Full smoke tests before
      </text>
      <text x="310" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        live user cutover
      </text>

      <rect x="28" y="148" width="370" height="60" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="213" y="167" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Trade-off: 2× Compute Peak + 100% Blast Radius at Cutover
      </text>
      <text x="213" y="185" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Shared DB requires Expand-and-Contract schema (no breaking DROP COLUMN)
      </text>

      {/* Right: Canary */}
      <rect x="428" y="10" width="398" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Progressive Canary (Weighted Shift + SLO Gate)
      </text>
      <text x="444" y="48" fontSize="9.5" fill="var(--text-muted)">
        Small slice exposed; automated telemetry gates each promotion
      </text>

      {[
        { x: 444, pct: '5%', label: 'Step 1 (5m)', sub: 'Check 5xx' },
        { x: 536, pct: '20%', label: 'Step 2 (10m)', sub: 'Check p99' },
        { x: 628, pct: '50%', label: 'Step 3 (15m)', sub: 'Burn rate' },
        { x: 720, pct: '100%', label: 'Promote', sub: 'Retire v1.9' },
      ].map((c) => (
        <g key={c.pct}>
          <rect x={c.x} y="64" width="84" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={c.x + 42} y="86" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {c.pct}
          </text>
          <text x={c.x + 42} y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
            {c.label}
          </text>
          <text x={c.x + 42} y="120" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
            {c.sub}
          </text>
        </g>
      ))}

      <rect x="444" y="148" width="366" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="167" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Blast Radius Bounded: 5% fault rate × 5% traffic = 0.25% total impact
      </text>
      <text x="627" y="185" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Note: Too little traffic (&lt; 5% at low QPS) starves statistical confidence!
      </text>
    </svg>
  );
}

export const iacAndGitOpsDeliveryTopic: Topic = {
  id: 'iac-gitops-delivery',
  number: '7.1',
  title: 'Infrastructure as Code, Immutable Images & GitOps Delivery',
  summary:
    'From declarative convergence and Packer Golden Images to Terraform dependency DAGs, remote state locking, Crossplane control loops, and automated ArgoCD canary rollbacks.',
  status: 'ready',
  sections: [
    {
      id: 'iac-declarative-vs-imperative-packer',
      number: '7.1.1',
      title: 'Declarative vs. Imperative IaC & Immutable Golden Images',
      depth: 'concept',
      summary:
        'Contrast order-dependent imperative scripts with idempotent declarative Infrastructure as Code (IaC), formalize configuration drift, and build deterministic Golden Images with HashiCorp Packer.',
      prerequisites: [
        'cloud-04-foundations (Ch 1: Control vs. Data Plane & Compute Isolation)',
        'cloud-02-k8s-control-plane (Ch 6: Level-Triggered Reconciliation & Admission)',
      ],
      terms: ['Infrastructure as Code (IaC)', 'Idempotency', 'Configuration Drift', 'Packer Golden Image'],
      slides: [
        {
          id: 'iac-imperative-vs-declarative',
          title: 'Declarative vs. Imperative Infrastructure as Code (IaC)',
          subtitle:
            'Why describing desired target state S* over Cloud Application Programming Interfaces (APIs) beats procedural scripts',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Declarative IaC models infrastructure as a mathematical convergence function f(S_live, S*) → S* that is idempotent under retries, whereas imperative scripts encode fragile step sequences.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DeclarativeVsImperativeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Idempotency Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Running a convergent declarative plan twice yields{' '}
                      <code>apply(apply(S_live, S*), S*) == S*</code> with zero redundant mutations. An imperative{' '}
                      <code>create-vpc</code> script either duplicates resources or aborts on retry after a partial
                      network timeout.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Reversing &amp; Auditing via Git
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With desired state <code>S*</code> committed to Git, reverting a bad Virtual Private Cloud (VPC)
                      route edit is a single <code>git revert</code> followed by a plan diff—whereas imperative bash
                      scripts require writing bespoke compensating teardown scripts.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every cloud control plane exposes imperative REST/gRPC APIs (<code>CreateVpc</code>,{' '}
                <code>RunInstances</code>). Declarative IaC tools (Terraform, OpenTofu, Crossplane, Pulumi) bridge
                those imperative APIs into an idempotent state-machine abstraction.
              </p>
              <Callout kind="invariant" title="Core Convergence Invariant">
                Declarative engines separate <em>what</em> topology must exist (<code>S*</code>) from <em>how</em> to
                reach it (<code>Plan = Diff(S*, S_live)</code>), guaranteeing safe re-entrancy after mid-apply network
                failures.
              </Callout>
            </>
          ),
          terms: ['Infrastructure as Code (IaC)', 'Idempotency'],
          references: [
            {
              label: 'Terraform Architecture & Declarative State Model',
              authors: 'HashiCorp',
              venue: 'developer.hashicorp.com/terraform/language',
            },
          ],
        },
        {
          id: 'iac-drift-and-immutable-packer',
          title: 'Configuration Drift vs. Immutable Golden Images (Packer)',
          subtitle:
            'Eliminating Secure Shell (SSH) snowflake servers by baking signed Amazon Machine Images (AMIs) with Software Bill of Materials (SBOM) & Common Vulnerabilities and Exposures (CVE) gates in Continuous Integration / Continuous Delivery (CI/CD)',
          tag: 'Concept · Immutable Infrastructure',
          fragments: 2,
          takeaway:
            'In-place OS patching creates un-reproducible snowflake hosts and scale-out failures; baking immutable Golden Images with Packer shifts package resolution from boot time to CI build time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ImmutableVsDriftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Mutable Drift &amp; Boot-Time Fragility
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose 40 Virtual Machines (VMs) are patched in-place over 6 months via SSH or pull-agents. If 3
                      hosts hit transient <code>apt</code> locks or manual hotfixes, fleet binaries diverge. Worse,
                      autoscaling during a traffic spike relies on external package repositories being reachable at boot.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Packer Bake-and-Replace Contract
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      HashiCorp Packer launches an ephemeral builder VM from a base Operating System (OS) image, runs
                      hardening and dependency installs once, snapshots a cryptographically tagged Golden AMI, and
                      terminates the builder. Production autoscaling groups simply clone that pre-baked block snapshot
                      in ~22 s.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of immutable infrastructure like functional programming for servers: instead of mutating a running
                VM in place, you construct a new immutable artifact (AMI or OCI container digest) and replace instances
                via rolling or Blue-Green replacement.
              </p>
              <Callout kind="pitfall" title="Mutable Boot-Script Outage Pattern">
                Never run <code>apt-get upgrade</code> or <code>curl | bash</code> inside EC2 <code>user_data</code> on
                production autoscaling groups. When an upstream apt mirror or GitHub release endpoint throttles during
                an AZ evacuation, new capacity fails health checks before joining the Load Balancer.
              </Callout>
            </>
          ),
          terms: ['Configuration Drift', 'Packer Golden Image', 'Immutable Infrastructure'],
          references: [
            {
              label: 'Immutable Infrastructure & HashiCorp Packer Workflow',
              authors: 'HashiCorp',
              venue: 'developer.hashicorp.com/packer/docs/intro',
            },
          ],
        },
        {
          id: 'iac-packer-build-walkthrough',
          title: 'Worked Pipeline: Baking & Signing a Hardened Golden AMI',
          subtitle:
            'Step-by-step Packer build lifecycle: base source validation, deterministic hardening, Software Bill of Materials (SBOM), and zero-SSH AMI rollout',
          tag: 'Mechanism · Build Pipeline',
          fragments: 0,
          takeaway:
            'A production Golden Image pipeline validates base image signatures, strips SSH keys and machine-id before snapshotting, and outputs an immutable AMI ID consumed by Terraform.',
          visual: (
            <CodeWalkthrough
              title="Packer Golden Image Build & Hardening Pipeline"
              filename="build-golden-ami.sh"
              language="bash"
              code={`# 1. Validate & initialize Packer plugins in CI (OIDC auth, no static keys)
packer init ./packer/ubuntu-eks-node.pkr.hcl
packer validate -var "git_sha=$GITHUB_SHA" ./packer/

# 2. Launch ephemeral builder VM, execute CIS hardening & pre-pull runtime deps
packer build -var "git_sha=$GITHUB_SHA" \\
  -var "subnet_id=subnet-private-build" \\
  ./packer/ubuntu-eks-node.pkr.hcl
# Inside provisioner: disable sshd, pin kernel sysctls, truncate /etc/machine-id

# 3. Read manifest output (ami-09f4c821a77e01b3d) & scan SBOM for critical CVEs
AMI_ID=$(jq -r '.builds[0].artifact_id' manifest.json | cut -d: -f2)
trivy vm --scanners vuln --exit-code 1 --severity CRITICAL "ami:$AMI_ID"

# 4. Promote AMI ID into Terraform vars via GitOps PR (zero in-place SSH!)
git commit -am "chore(ami): bump eks-node golden image to $AMI_ID"`}
              steps={[
                {
                  title: 'Initialize & bind immutable Git SHA',
                  lines: [1, 2, 3],
                  tag: 'PROVENANCE',
                  explanation:
                    'Every Golden Image is tagged with the exact Git commit SHA so operators can trace any running EC2 instance back to the exact kernel flags, packages, and CI run that produced it.',
                },
                {
                  title: 'Ephemeral builder VM + state cleanup',
                  lines: [5, 6, 7, 8, 9],
                  tag: 'ISOLATION',
                  explanation:
                    'Packer boots a temporary builder VM in an isolated build subnet, applies Center for Internet Security (CIS) OS hardening, disables sshd, and truncates /etc/machine-id and cloud-init caches so cloned nodes generate fresh identities.',
                },
                {
                  title: 'SBOM vulnerability gate before promotion',
                  lines: [11, 12, 13],
                  tag: 'SUPPLY CHAIN',
                  explanation:
                    'Before any workload can boot the image, CI extracts the AMI ID from Packer manifest.json and scans its EBS snapshot via trivy vm (requires ec2:DescribeImages, ebs:ListSnapshotBlocks, and ebs:GetSnapshotBlock IAM permissions; alternatively run trivy rootfs / inside the Packer builder), blocking promotion if critical CVEs exist.',
                },
                {
                  title: 'Immutable promotion via Git PR',
                  lines: [15, 16],
                  tag: 'ROLLOUT',
                  explanation:
                    'Updating the AMI ID in Git triggers a rolling instance refresh; old VMs are drained and terminated rather than patched in place.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 2: truncating <code>/etc/machine-id</code> and temporary SSH host keys during Packer cleanup is
                critical; otherwise every cloned node in the Auto Scaling Group shares identical systemd machine IDs and
                DHCP client identifiers.
              </p>
            </>
          ),
          terms: ['Software Bill of Materials (SBOM)', 'Packer Golden Image'],
        },
      ],
    },
    {
      id: 'terraform-dag-state-vs-crossplane',
      number: '7.1.2',
      title: 'Terraform Dependency DAG, State Locking & Crossplane Reconciliation',
      depth: 'mechanism',
      summary:
        'Construct Terraform’s Directed Acyclic Graph (DAG) for parallel topological execution, trace S3/DynamoDB remote state locking against concurrent apply races, and compare periodic Terraform drift checks with continuous Crossplane Kubernetes reconciliation.',
      prerequisites: ['Section 7.1.1 (Declarative IaC & State Diffing)'],
      terms: [
        'Directed Acyclic Graph (DAG)',
        'Remote State Locking',
        'ForceNew Replacement',
        'Crossplane Managed Resource',
      ],
      slides: [
        {
          id: 'terraform-dag-traversal',
          title: 'Terraform Resource Dependency DAG & Topological Parallelism',
          subtitle:
            'How HashiCorp Configuration Language (HCL) references build an execution Directed Acyclic Graph (DAG) across Virtual Private Cloud (VPC) and Elastic Kubernetes Service (EKS) resources',
          tag: 'Mechanism · Graph Scheduling',
          fragments: 2,
          takeaway:
            'Terraform infers implicit edges from attribute references, schedules independent siblings concurrently (default parallelism=10), and destroys in reverse topological order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TerraformDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Topological Levels (L0 → L3)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <code>aws_subnet.priv_a</code> references <code>aws_vpc.core.id</code>, Terraform inserts
                      edge <code>vpc → priv_a</code>. At <strong>L0</strong> only <code>vpc</code> runs. Once created,{' '}
                      <strong>L1</strong> fans out 3 concurrent API calls (<code>priv_a</code>, <code>priv_b</code>,{' '}
                      <code>igw</code>). <strong>L2</strong> (<code>aws_nat_gateway</code>) waits on both{' '}
                      <code>priv_a</code> and the Internet Gateway (IGW), and <strong>L3</strong> (EKS node group) waits
                      on Network Address Translation (NAT) routing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. ForcesNew &amp; create_before_destroy Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Immutable cloud attributes (like a subnet Classless Inter-Domain Routing (CIDR) block or RDS engine version) mark a resource{' '}
                      <code>-/+ ForcesNew</code>. By default Terraform executes <strong>destroy old → create new</strong>,
                      severing live traffic! Production modules must set{' '}
                      <code>lifecycle {'{ create_before_destroy = true }'}</code> and use <code>moved {'{}'}</code>{' '}
                      blocks when refactoring resource keys.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Terraform builds separate graphs for <code>plan</code>, <code>apply</code>, and <code>destroy</code>.
                If a resource reference forms a cycle (e.g., Security Group A allows SG B while SG B depends on SG A’s
                inline rule), Terraform rejects the graph before making any Cloud API calls—requiring separate{' '}
                <code>aws_vpc_security_group_ingress_rule</code> leaf nodes to break the cycle.
              </p>
            </>
          ),
          terms: ['Directed Acyclic Graph (DAG)', 'ForceNew Replacement'],
          references: [
            {
              label: 'Terraform Resource Graph & Lifecycle Rules',
              authors: 'HashiCorp',
              venue: 'developer.hashicorp.com/terraform/internals/graph',
            },
          ],
        },
        {
          id: 'terraform-state-locking-trace',
          title: 'Remote State Locking & 3-Way Drift Refresh Mechanics',
          subtitle:
            'Tracing Amazon Simple Storage Service (S3) + DynamoDB conditional locks and JavaScript Object Notation (JSON) state reconciliation across Relational Database Service (RDS) and VPC edits',
          tag: 'Internals · State Concurrency',
          fragments: 0,
          takeaway:
            'Remote state locking serializes writers via atomic conditional puts (avoiding split-brain state corruption), while refresh compares HCL Config, State JSON, and Live Cloud API.',
          visual: (
            <StateTrace
              title="Concurrent Terraform Apply + Out-of-Band Drift Trace"
              columns={['State / Lock Register', 'Observed Value', 'Transition']}
              steps={[
                {
                  label: '1. Steady State (t=0)',
                  summary:
                    'Remote S3 state serial=41 matches live RDS instance (sg-111, multi_az=true). DynamoDB LockID row is absent.',
                  state: {
                    'DynamoDB LockID': 'UNLOCKED (absent)',
                    'S3 State Serial': '41 (etag: 8a1f)',
                    'HCL Desired (S*)': 'rds.sg = sg-111',
                    'Live Cloud API': 'rds.sg = sg-111',
                    'Pipeline Status': 'Idle',
                  },
                },
                {
                  label: '2. Console Hotfix Drift',
                  summary:
                    'An on-call engineer manually attaches sg-999 in the AWS Console to unblock a partner IP. State JSON is now stale relative to reality.',
                  status: 'fault',
                  state: {
                    'DynamoDB LockID': 'UNLOCKED (absent)',
                    'S3 State Serial': '41 (stale!)',
                    'HCL Desired (S*)': 'rds.sg = sg-111',
                    'Live Cloud API': 'rds.sg = sg-999 (DRIFT)',
                    'Pipeline Status': 'Undetected Drift',
                  },
                },
                {
                  label: '3. CI Pipeline A Acquires Lock',
                  summary:
                    'CI Job A runs PutItem(..., ConditionExpression="attribute_not_exists(LockID)"). Pipeline B arrives 200 ms later and fails immediately with Lock Acquire Error instead of corrupting S3 serial 42.',
                  state: {
                    'DynamoDB LockID': 'LOCKED by CI-Job-A (sha:9c2e)',
                    'S3 State Serial': '41 (read-locked)',
                    'HCL Desired (S*)': 'rds.sg = sg-111',
                    'Live Cloud API': 'rds.sg = sg-999 (DRIFT)',
                    'Pipeline Status': 'CI-Job-B Rejected (409 Lock)',
                  },
                },
                {
                  label: '4. Refresh + Reconcile Plan',
                  summary:
                    'Job A refreshes State JSON from Cloud API (observes sg-999), compares against HCL Desired (sg-111), and proposes in-place update sg-999 → sg-111.',
                  state: {
                    'DynamoDB LockID': 'LOCKED by CI-Job-A',
                    'S3 State Serial': '41 → planning serial 42',
                    'HCL Desired (S*)': 'rds.sg = sg-111',
                    'Live Cloud API': 'Planned: ~ rds.sg (sg-999 → sg-111)',
                    'Pipeline Status': 'Awaiting Plan Approval',
                  },
                },
                {
                  label: '5. Commit State & Release Lock',
                  summary:
                    'Apply updates RDS back to sg-111, uploads S3 State serial=42 (versioned), and deletes DynamoDB LockID.',
                  status: 'ok',
                  state: {
                    'DynamoDB LockID': 'UNLOCKED (released)',
                    'S3 State Serial': '42 (etag: 3d09)',
                    'HCL Desired (S*)': 'rds.sg = sg-111',
                    'Live Cloud API': 'rds.sg = sg-111 (CONVERGED)',
                    'Pipeline Status': 'Converged & Unlocked',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why S3 alone was historically insufficient without DynamoDB (though S3 native conditional{' '}
                <code>If-None-Match</code> lockfiles were added in Terraform 1.10+): without atomic lock acquisition,
                two concurrent CI jobs read serial 41, create overlapping cloud resources, and whoever finishes last
                overwrites the state file—orphaning the other job’s resources forever.
              </p>
              <Callout kind="production" title="Terraform State Security Hazard">
                Remote <code>terraform.tfstate</code> JSON stores sensitive outputs and resource attributes (database
                passwords, private keys) in <strong>plaintext</strong> unless you enable client-side state encryption
                (OpenTofu 1.7+) or ephemeral write-only attributes (Terraform 1.10+/1.11+). Treat state buckets as
                Tier-0 KMS-encrypted secrets!
              </Callout>
            </>
          ),
          terms: ['Remote State Locking', 'Configuration Drift'],
        },
        {
          id: 'terraform-vs-crossplane-reconcile',
          title: 'Periodic CLI Push (Terraform) vs. Continuous Control Loops (Crossplane)',
          subtitle:
            'Closing the drift window using Kubernetes (K8s) Custom Resource Definitions (CRDs) vs. explicit human-gated DAG plans',
          tag: 'Mechanism · Control Loops',
          fragments: 2,
          takeaway:
            'Terraform excels at explicit human-reviewed infrastructure DAGs, while Crossplane turns cloud resources into level-triggered Kubernetes CRDs that continuously self-heal drift every ~60 s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TerraformVsCrossplaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Drift Window Comparison</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Terraform, drift introduced at <code>t=2h</code> persists until the next CI run (often 24 hours
                      or next PR). Crossplane controllers run continuously inside K8s, querying the Cloud API every
                      poll interval (~60 s) and immediately reverting unauthorized console edits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. When to Hybridize Both
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Many platform teams use <strong>Terraform</strong> for foundational Tier-0 layers (accounts,
                      VPCs, EKS clusters) where a human must inspect every <code>-/+</code> replacement, and{' '}
                      <strong>Crossplane</strong> for self-service application claims (app RDS databases, S3 buckets,
                      IAM roles) managed via ArgoCD alongside app Pods.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Warning on Crossplane at large scale: because every Managed Resource polls the Cloud API continuously,
                1,500 Crossplane CRDs polling every 60 s generate 25 Cloud API <code>Describe*</code> calls/s per
                controller—which can hit AWS/GCP per-account read rate limits unless you tune{' '}
                <code>--poll-interval</code> and enable watch-based provider caching.
              </p>
            </>
          ),
          terms: ['Crossplane Managed Resource', 'Custom Resource Definition (CRD)'],
          references: [
            {
              label: 'Crossplane Architecture & Continuous Reconciliation',
              authors: 'Crossplane Authors (CNCF)',
              venue: 'docs.crossplane.io/latest/concepts/managed-resources/',
            },
          ],
        },
        {
          id: 'check-iac-dag-state-drift',
          title: 'Diagnostic Check: Terraform State Locking & Refactoring',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Refactoring HCL resource addresses without moved {} blocks triggers ForcesNew destruction, and disabling state locks risks split-brain state overwrites.',
          visual: (
            <CheckQuestion
              scenario="A platform engineer renames `aws_subnet.app` to `aws_subnet.private_app` in HCL, keeps all CIDR/AZ fields identical, and runs `terraform apply -lock=false -auto-approve` in CI while a teammate's merge job is already applying changes to the same workspace."
              prompt="Which two failure modes occur simultaneously?"
              options={[
                {
                  id: 'a',
                  label: 'Terraform silently updates the key in State JSON with zero API calls, and S3 merges both state files',
                  detail: 'HCL key renames are cosmetic and S3 performs automatic JSON 3-way merges.',
                },
                {
                  id: 'b',
                  label: 'Terraform plans destroy+create on the live subnet (missing moved {}) AND both CI jobs race to overwrite State JSON',
                  detail: 'State tracks resources by HCL address; -lock=false disables mutual exclusion so last-writer-wins orphans resources.',
                },
                {
                  id: 'c',
                  label: 'Crossplane intercepts the apply webhook and converts the subnet into a Kubernetes CRD automatically',
                  detail: 'Terraform CLI delegates all resource mutations to Crossplane when -lock=false is set.',
                },
                {
                  id: 'd',
                  label: 'Packer rebuilds the VPC Golden AMI and blocks the second CI job via SBOM validation',
                  detail: 'Packer enforces workspace locking across Terraform state backends.',
                },
              ]}
              correctId="b"
              explanation="Terraform maps live cloud IDs using the HCL resource address in State JSON. Without a `moved { from = aws_subnet.app; to = aws_subnet.private_app }` block (or `terraform state mv`), renaming the key looks like deleting `aws_subnet.app` and creating `aws_subnet.private_app`—failing or tearing down downstream Elastic Network Interfaces (ENIs) / RDS subnets. Simultaneously, `-lock=false` bypasses DynamoDB/S3 conditional locking, allowing two concurrent applies to overwrite each other's state serial and orphan live infrastructure."
            />
          ),
          notes: (
            <>
              <p>
                Always inspect <code>terraform plan</code> for unexpected <code>-/+</code> or <code>-</code> actions,
                use <code>moved {'{}'}</code> blocks for module refactors, and never pass <code>-lock=false</code> in
                automated pipelines.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'progressive-delivery-argocd-gitops',
      number: '7.1.3',
      title: 'Progressive Delivery: Blue-Green, Canary & ArgoCD GitOps',
      depth: 'mechanism',
      summary:
        'Evaluate Blue-Green instant cutover against weighted Canary blast-radius bounds, trace pull-based Git Operations (GitOps) with ArgoCD and Argo Rollouts, and derive Service Level Objective (SLO) rollback math.',
      prerequisites: ['Section 7.1.2 (Declarative Control Loops)'],
      terms: ['Blue-Green Deployment', 'Canary Rollout', 'GitOps Pull Reconciliation', 'SLO Error Budget Burn'],
      slides: [
        {
          id: 'blue-green-vs-canary-mechanics',
          title: 'Blue-Green vs. Weighted Canary Progressive Delivery',
          subtitle:
            'Trading 2× peak capacity and instant Load Balancer (LB) cutover against bounded Canary blast radius and Service Level Objective (SLO) gating',
          tag: 'Mechanism · Traffic Shifting',
          fragments: 2,
          takeaway:
            'Blue-Green isolates preview validation at 2× capacity cost with a 100% cutover cliff; Canary shifts small traffic weights gradually so automated SLO probes cap user impact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BlueGreenVsCanarySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Blue-Green &amp; Schema Coupling</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because Green and Blue can both sit behind the LB during cutover or rollback, any shared SQL
                      database schema change must follow <strong>Expand-and-Contract</strong>: add nullable columns
                      first, deploy Green, and drop old columns only after Blue is permanently decommissioned.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Canary Blast-Radius Isolation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Canary shifts <code>5% → 20% → 50% → 100%</code> via Envoy/Gateway API weights. Even if{' '}
                      <code>v2.0</code> crashes on 100% of canary requests during Step 1, 95% of fleet traffic remains
                      healthy while the controller aborts and drains connections back to <code>v1.9</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Note one subtle failure mode of Blue-Green: if Green’s caches (Redis, local JVM JIT warmup, connection
                pools) are cold when the LB flips 0% → 100% instantaneously, Green can suffer a cold-cache thundering
                herd. Canaries warm caches organically as weight ramps up.
              </p>
            </>
          ),
          terms: ['Blue-Green Deployment', 'Canary Rollout'],
        },
        {
          id: 'gitops-pull-vs-push-sequence',
          title: 'Pull-Based GitOps (ArgoCD + Argo Rollouts) Automated Rollback',
          subtitle:
            'Why in-cluster Git Operations (GitOps) Argo Operations (ArgoCD) pulls remove cluster admin credentials from CI runners and query OpenTelemetry (OTel) Prometheus Query Language (PromQL) gates',
          tag: 'Mechanism · Pull Reconciliation',
          fragments: 0,
          takeaway:
            'Pull-based GitOps keeps cluster credentials inside the cluster boundary and turns Argo Rollouts into a closed-loop controller that promotes or aborts releases from live PromQL telemetry.',
          visual: (
            <SequenceDiagram
              title="ArgoCD GitOps Sync + Argo Rollouts Canary AnalysisRun"
              actors={[
                { id: 'git', label: 'Git Repo', sublabel: 'Signed Desired State' },
                { id: 'argo', label: 'ArgoCD', sublabel: 'In-Cluster Pull Agent' },
                { id: 'rollout', label: 'Argo Rollouts', sublabel: 'Weight & Mesh Controller' },
                { id: 'otel', label: 'OTel / Prom', sublabel: 'SLO Telemetry Gate' },
              ]}
              steps={[
                {
                  from: 'git',
                  to: 'argo',
                  label: 'ArgoCD polls / receives webhook for commit v2.4.0',
                  detail:
                    'Unlike push-based CI (which stores risky cluster-admin kubeconfigs in external runners), ArgoCD runs inside the cluster and pulls signed manifests outbound-only.',
                  kind: 'normal',
                },
                {
                  from: 'argo',
                  to: 'rollout',
                  label: 'Apply Rollout spec (steps: 5% → 20% → 100%)',
                  detail:
                    'ArgoCD reconciles Kubernetes resources to match Git HEAD and creates the new v2.4.0 ReplicaSet while keeping v2.3.9 active.',
                  kind: 'normal',
                },
                {
                  from: 'rollout',
                  to: 'rollout',
                  label: 'Shift Gateway API HTTPRoute weight to 20% canary',
                  detail:
                    '80% of live production requests continue hitting v2.3.9; 20% route to v2.4.0 Pods tagged with rollouts-pod-template-hash.',
                  cost: '20% slice',
                  kind: 'normal',
                },
                {
                  from: 'rollout',
                  to: 'otel',
                  label: 'AnalysisRun executes PromQL 5xx & p99 latency check',
                  detail:
                    'Every 30 s, AnalysisRun queries OTel metrics exported to Prometheus: rate(http_5xx[2m]) / rate(http_total[2m]) <= 0.005.',
                  cost: '30 s window',
                  kind: 'normal',
                },
                {
                  from: 'otel',
                  to: 'rollout',
                  label: 'FAULT: Canary 5xx = 4.2% (exceeds 0.5% SLO threshold)',
                  detail:
                    'Three consecutive failed measurements (or 1 hard failureLimit breach) mark the AnalysisRun Failed before traffic ever reaches 50%.',
                  kind: 'fault',
                },
                {
                  from: 'rollout',
                  to: 'rollout',
                  label: 'Automated Abort: Set canary weight → 0% & scale down v2.4',
                  detail:
                    'Argo Rollouts restores 100% traffic to v2.3.9 in < 15 s and surfaces Degraded status in ArgoCD without touching Git history prematurely.',
                  cost: '< 15 s drain',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the security boundary upgrade of Pull GitOps: in legacy Push CI/CD, a compromised CI plugin or
                malicious dependency in any build job could steal the production <code>kubeconfig</code>. With ArgoCD,
                external CI only writes an image digest or PR to Git; ArgoCD validates signatures and pulls inside the
                private VPC.
              </p>
              <Callout kind="production" title="Avoid Auto-Reverting Git in Loops">
                When Argo Rollouts aborts a canary, it pauses at <code>Degraded</code> with 0% canary traffic rather
                than pushing automated commits back to Git, avoiding infinite commit-sync feedback loops while keeping
                the stable ReplicaSet at 100%.
              </Callout>
            </>
          ),
          terms: ['GitOps Pull Reconciliation', 'ArgoCD', 'Argo Rollouts'],
          references: [
            {
              label: 'OpenGitOps Principles & Argo Rollouts Progressive Delivery',
              authors: 'CNCF Argo & OpenGitOps Working Group',
              venue: 'argo-rollouts.readthedocs.io/en/stable/',
            },
          ],
        },
        {
          id: 'canary-slo-error-budget-derivation',
          title: 'Automated Canary Sizing: Blast Radius & Statistical Sample Floor',
          subtitle:
            'Deriving fleet error-budget burn rate and minimum Queries Per Second (QPS) window to prevent blind promotions or high False Positive Rates (FPR) and shorten Mean Time to Detect (MTTD)',
          tag: 'Theory · SLO Math',
          fragments: 0,
          takeaway:
            'A 5% canary bounds fleet burn rate to 0.05× the bug rate, but low-QPS services require longer observation windows so random variance does not trigger false rollbacks.',
          visual: (
            <Derivation
              title="Canary Error-Budget Burn & Minimum Sample Window"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Fleet Error Impact Under Canary Weight w',
                  tex: 'E_{\\text{fleet}} = (1 - w)\\,e_{\\text{base}} + w\\,e_{\\text{canary}} \\;\\approx\\; w\\,e_{\\text{canary}} \\quad (e_{\\text{base}} \\ll e_{\\text{canary}})',
                  note: 'At w = 0.05 (5% weight), even a 10% buggy canary exposes only 0.5% of total users; at w = 0.20, impact jumps 4× to 2.0%.',
                },
                {
                  label: 'Monthly Error-Budget Burn Rate During Canary',
                  tex: '\\text{BurnRate} = \\frac{E_{\\text{fleet}}}{1 - \\text{SLO}} = \\frac{w\\,e_{\\text{canary}}}{1 - \\text{SLO}}',
                  note: 'For SLO = 99.9% (error budget 0.1% = 43.2 min/30 days), w = 0.05 with e_canary = 0.04 gives BurnRate = (0.05×0.04)/0.001 = 2×, burning 2 min of monthly budget per 1 min of canary.',
                },
                {
                  label: 'Minimum Sample Size N_min for Statistical Power',
                  tex: 'N_{\\text{min}} \\ge \\frac{z_{\\alpha/2}^2 \\, p(1 - p)}{\\Delta^2}, \\qquad T_{\\text{window}} \\ge \\frac{N_{\\text{min}}}{w \\cdot \\text{QPS}}',
                  note: 'To distinguish p = 1.5% error from a 0.5% baseline (Δ = 1.0%, z = 1.96), N_min ≈ 384 × 0.015 / 0.0001 ≈ 576 requests. At 20 QPS and w = 5% (1 req/s to canary), T_window must exceed 576 s (~10 min) — a 60 s window sees only 60 requests and suffers noisy FPR!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This derivation explains a classic production mistake: copying a 1-minute canary AnalysisRun interval from
                a 10,000 QPS checkout gateway onto a 5 QPS billing endpoint. At 5 QPS × 5% weight = 0.25 req/s (15
                requests/min), a single transient upstream timeout yields 1/15 = 6.7% failure rate and triggers false
                rollbacks (high FPR), or zero requests hit the bug and it promotes blindly!
              </p>
            </>
          ),
          terms: ['SLO Error Budget Burn', 'Statistical Power'],
          references: [
            {
              label: 'Site Reliability Workbook — Alerting on SLOs & Canarying',
              authors: 'Beyer, Murphy, Rensin, Kawahara & Thorne',
              venue: 'O’Reilly / Google SRE',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-progressive-delivery-rollback',
          title: 'Diagnostic Check: Progressive Delivery & Automated Rollback',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Low-QPS services require sufficient canary sample windows (or synthetic/shadow probing) and Expand-and-Contract DB migrations for safe rollback.',
          visual: (
            <CheckQuestion
              scenario="A payments service serves 40 QPS total with a 99.9% SLO. The team configures Argo Rollouts with a 5% first canary step (2 QPS to canary) and a 30-second AnalysisRun window checking 5xx <= 0.5%, while v2.0 runs a migration that drops the legacy `card_last4` column used by v1.9."
              prompt="Which diagnosis identifies BOTH the statistical canary flaw and the rollback hazard?"
              options={[
                {
                  id: 'a',
                  label: '30 s × 2 QPS = 60 requests (1 transient 500 = 1.67% false abort!), AND dropping `card_last4` breaks v1.9 on rollback',
                  detail: 'Need larger sample size / shadow traffic for statistical power and Expand-and-Contract DB migrations.',
                },
                {
                  id: 'b',
                  label: 'ArgoCD cannot pull manifests while a Pod is running, and Blue-Green always uses half the RAM of Canary',
                  detail: 'Blue-Green runs 0.5× capacity and ArgoCD requires push-mode kubeconfigs during rollbacks.',
                },
                {
                  id: 'c',
                  label: '60 requests guarantees 99.99% confidence, and dropping columns is safe as long as Packer rebuilt the AMI',
                  detail: 'AMI rebuilds synchronize live PostgreSQL schemas across versions automatically.',
                },
                {
                  id: 'd',
                  label: 'Canary weight 5% disables Envoy health checks so v2.0 never receives traffic until 100%',
                  detail: 'Weighted routing only activates on the final promotion step.',
                },
              ]}
              correctId="a"
              explanation="At 2 QPS over 30 s, the canary sees only 60 requests: a single transient 5xx flips the measured rate to 1/60 = 1.67% > 0.5% and causes noisy false rollbacks (or misses a 1% bug with ~55% probability). Meanwhile, if v2.0 drops `card_last4` before v1.9 is retired, rolling back traffic to v1.9 immediately crashes v1.9 SQL queries. Always separate schema Expand-and-Contract migrations from code rollouts and size canary windows to N_min."
            />
          ),
          notes: (
            <>
              <p>
                For low-QPS critical endpoints, pair longer canary steps with deterministic synthetic canary probes or
                traffic mirroring (shadowing read-only requests) before routing live customer traffic.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
