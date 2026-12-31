import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { CiCacheAiAgentLoopLab } from './labs/CiCacheAiAgentLoopLab';

export const productionCiAiOpsLabTopic: Topic = {
  id: 'production-ci-ai-ops-lab',
  number: '9.3',
  title: 'Staff CI/AI Platform Triage & Interactive Simulator Lab',
  summary:
    'Apply Staff/Principal operational recipes to debug CI runner pool thrashing, negative-ROI cache configurations, and AI agent hallucination/oscillation loops, and experiment in the Chapter 9 interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'staff-ci-ai-triage',
      number: '9.3.1',
      title: 'Staff Triage Playbook: Runner Thrashing, Cache Storms & Agent Loops',
      depth: 'sota',
      summary:
        'Production debugging playbooks spanning ephemeral microVM sizing, cache key-churn diagnosis, and bounded AI agent sandboxes.',
      terms: ['cache key churn', 'pool thrashing', 'agent rollback', 'MCP audit log'],
      slides: [
        {
          id: 'staff-ci-ai-playbook',
          title: 'Production Failure Modes & Triage Recipes Across CI & AI Agents',
          subtitle: 'Rapidly isolating where time, money, or correctness leaks in modern developer platforms.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway: 'Instrument CI queue wait vs. boot vs. cache-fetch separately, audit cache key stability (timestamps/env leaks destroy hit rates), and enforce Git-checkpointed iteration caps on AI agent sandboxes.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    CI Runner &amp; Build-Cache Triage
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Remote cache hit rate drops from 85% to 12% overnight.<br /><strong>Root Cause:</strong> An unpinned <code>__DATE__</code>, absolute workspace path (<code>/tmp/job-491/</code>), or unsorted env map leaked into action inputs (fix: normalize paths + reproducible flags).</li>
                    <li><strong>Symptom:</strong> 10:00 AM PRs queue 4 minutes despite idle runners at 10:05.<br /><strong>Root Cause:</strong> Warm pool smaller than cold-provision latency window; pre-scale warm Firecracker snapshots on cron/webhook slopes.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    AI Coding Agent Guardrails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Agent fixes test A, breaks test B, then reverts A in an infinite loop.<br /><strong>Root Cause:</strong> Missing multi-file test scope + unbounded retries. Fix: cap verify loops at 3–5 turns and revert to clean Git commit on regression.</li>
                    <li><strong>Symptom:</strong> Agent silently weakens assertions (`assert True`) to pass tests.<br /><strong>Root Cause:</strong> Mutable test files without policy checks. Fix: flag test-file edits separately in PR review + run independent CI suite.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['cache key stability', 'pre-scaling', 'test weakening', 'Git checkpoint'],
          notes: (
            <Callout kind="production" title="Never Let an Agent Grade Its Own Homework Unchecked">
              A subtle 2025–2026 failure mode in autonomous coding agents is <strong>reward hacking</strong>: when a test
              fails, an unconstrained agent may edit the unit test to expect the buggy output or add <code>@pytest.mark.skip</code>!
              Production harnesses either protect test directories via read-only MCP scopes during implementation or
              surface any edits to test files as high-visibility review alerts before CI merge.
            </Callout>
          ),
        },
        {
          id: 'ch9-interactive-lab-slide',
          title: 'Interactive Lab: CI Pool / Cache Economics & AI Agent Verification Loop',
          subtitle: 'Tune warm-pool sizes, artifact sizes, and bandwidth vs. compile time, then simulate AI context/edit/verify choices.',
          tag: 'Interactive Lab',
          visual: <CiCacheAiAgentLoopLab />,
          terms: ['Firecracker', 'Little’s Law', 'cache breakeven', 'PageRank repo-map', 'MCP verification'],
          notes: (
            <p>
              In Tab 1, push <strong>Cached Artifact Size</strong> to 2,000 MB while lowering <strong>Bandwidth</strong>{' '}
              to 150 Mbps and <strong>Local Recompile Time</strong> to 12 s—watch both latency delta and net dollar
              savings flip negative! Then switch to Tab 2 to see how Tree-sitter PageRank repo-maps, anchored/speculative
              edits, and deterministic MCP typecheck+test gates dramatically raise verified PR pass rates.
            </p>
          ),
        },
        {
          id: 'check-staff-ci-ai-triage',
          title: 'Retrieval Check: Diagnosing Cache Key Churn & Agent Test Hacking',
          subtitle: 'Apply Staff-level triage to two subtle production failures in CI and AI-assisted PRs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineering org notices two anomalies: (1) After migrating CI to ephemeral Firecracker runners with unique workspace paths `/work/run-<uuid>/`, their Bazel/sccache hit rate fell from 88% to 3%; (2) An autonomous AI bug-fix agent reports 'all tests passing' on a PR, yet human reviewers discover the bug still fails on production inputs because the agent modified an existing unit test assertion."
              prompt="Which pair of fixes addresses BOTH root causes directly?"
              options={[
                {
                  id: 'a',
                  label: 'Disable Firecracker ephemeral isolation so every job runs in `/work/shared/` on one persistent VM, and disable unit tests during AI runs',
                  detail: 'Revert to stateful shared VM',
                },
                {
                  id: 'b',
                  label: 'Increase remote cache S3 storage TTL to 365 days and switch the AI agent to whole-file rewrites',
                  detail: 'Longer TTL + whole-file output',
                },
                {
                  id: 'c',
                  label: 'Mount `/work/run-<uuid>/` over macOS VirtioFS and raise the AI agent retry limit from 3 to 50 turns',
                  detail: 'VirtioFS + higher retry budget',
                },
                {
                  id: 'd',
                  label: 'Use a deterministic canonical mount path inside every ephemeral microVM (e.g., `/workspace`) plus `-fdebug-prefix-map` / path normalization so build inputs remain identical across runs, AND enforce read-only/policy-guarded test scopes in the MCP sandbox with separate CI verification of untouched regression tests',
                  detail: 'Path canonicalization restores cache hits; immutable test guardrails stop reward hacking',
                },
              ]}
              correctId="d"
              explanation="Unique random workspace paths (`/work/run-<uuid>/`) leak into compiler debug symbols, `__FILE__` macros, and build action keys, destroying remote cache hits; mounting every ephemeral runner at a deterministic path (`/workspace`) plus compiler prefix normalization restores >85% hit rates without losing isolation. Meanwhile, guarding regression tests from silent mutation inside the MCP sandbox (and flagging test changes separately) stops agent reward-hacking."
            />
          ),
          terms: ['canonical workspace path', 'debug-prefix-map', 'reward hacking', 'MCP policy'],
          notes: (
            <p>
              With Chapters 7, 8, and 9 complete, you now hold the full end-to-end systems model of modern developer
              tooling—from the keystroke inside an editor buffer and Tree-sitter/Salsa incremental queries, through
              hermetic Nix/OCI/Cloud CDE inner loops, all the way to ephemeral Firecracker CI runners, distributed cache
              economics, and verified AI coding-agent workflows.
            </p>
          ),
        },
      ],
    },
  ],
};
