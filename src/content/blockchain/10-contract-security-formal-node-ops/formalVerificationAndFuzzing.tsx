import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, MetricChart } from '@/primitives';
import { ReentrancyInvariantSyncLab } from './labs/ReentrancyInvariantSyncLab';

const HANDLER_FUZZ_PYTHON = `# Stateful Invariant Testing Pattern (Foundry Handler Architecture)
class VaultHandler:
    def __init__(self, vault):
        self.vault = vault
        self.ghost_net_deposits = 0  # Ghost variable tracks ground truth!

    def deposit(self, amount):
        amount = max(1, min(amount, 10_000))  # Bound to realistic range
        self.vault.deposit(amount)
        self.ghost_net_deposits += amount

    def redeem(self, shares):
        shares = max(1, min(shares, self.vault.total_shares))
        if shares > 0:
            out = self.vault.redeem(shares)
            self.ghost_net_deposits -= out

# Invariant checked after EVERY single random step in a sequence:
def invariant_solvency(vault, handler):
    # Contract balance must ALWAYS cover all owed user value!
    assert vault.total_assets >= handler.ghost_net_deposits
    assert vault.total_shares == sum(vault.user_shares.values())`;

export const formalVerificationAndFuzzingTopic: Topic = {
  id: 'formal-verification-and-fuzzing',
  number: '10.2',
  title: 'Foundry Invariant Fuzzing & Formal Verification (Certora / Halmos)',
  summary:
    'Why happy-path unit tests miss catastrophic multi-step bugs, how stateful handler fuzzing with ghost variables breaks protocols automatically, and when to bring in SMT symbolic verification.',
  status: 'ready',
  sections: [
    {
      id: 'foundry-invariant-fuzzing',
      number: '10.2.1',
      title: 'Stateful Invariant Fuzzing With Foundry',
      depth: 'mechanism',
      summary:
        'Describe properties that must NEVER break — then let the fuzzer fire thousands of random adversarial call sequences and shrink the minimal failing trace.',
      terms: ['Stateless Fuzz', 'Stateful Invariant', 'Handler', 'Ghost Variable', 'Shrinking'],
      slides: [
        {
          id: 'fuzz-primer',
          title: 'Unit Tests vs. Stateless Fuzz vs. Stateful Invariant Fuzz',
          subtitle: 'Real DeFi hacks almost always require a weird 3–5 call sequence no human thought to write.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Unit Test</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Tests 1 hardcoded input (e.g. <code>deposit(100)</code>). Fast, readable — misses edge cases
                  like <code>1 wei</code>, overflows, and unexpected orderings.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Stateless Fuzz</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Feeds thousands of random inputs into 1 function. Catches rounding bugs and edge values,
                  but still misses multi-step state corruption.
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Stateful Invariant Fuzz</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Calls random sequences (<code>deposit → donate → redeem → swap</code>) and asserts global
                  conservation laws after <strong>every single step</strong>. Shrinks failures!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Why handlers matter:</strong> If you point a raw fuzzer straight at a vault contract,
              99% of random calls revert immediately on <code>insufficient balance</code> or invalid addresses.
              Wrapping calls in a <strong>Handler</strong> contract bounds inputs to valid actions so the fuzzer
              spends its budget exploring <em>deep interesting states</em>!
            </p>
          ),
        },
        {
          id: 'fuzz-code',
          title: 'Walkthrough: Handler + Ghost Variable Solvency Check',
          subtitle: 'Ghost variables act as a tiny independent reference ledger mirroring every legal action.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Stateful Invariant Fuzz Harness (Python Model of Foundry)"
              filename="vault_invariant.py"
              language="python"
              code={HANDLER_FUZZ_PYTHON}
              steps={[
                { title: 'Ghost variable', lines: [2, 5], explanation: 'Tracks the exact theoretical net deposits independently of the contract’s internal rounding math.' },
                { title: 'Bounded actions', lines: [7, 16], explanation: 'Using bound() keeps calls valid (avoiding useless revert spam) while still hitting extremes like 1 wei or max supply.' },
                { title: 'Global solvency invariant', lines: [19, 22], explanation: 'Checked after EVERY step! Even a 1-wei rounding leak or broken share sum triggers an immediate minimized counterexample.' },
              ]}
            />
          ),
          notes: <p>Start every audit suite with 3 core invariants: solvency, conservation of supply (<code>sum(bal) == totalSupply</code>), and monotonicity of rewards/fees.</p>,
        },
        {
          id: 'fuzz-q4',
          title: 'Check: Why Foundry Tests Use Handler Contracts',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do senior smart contract auditors route Foundry invariant fuzz calls through a `Handler` contract instead of firing raw random inputs directly at the target protocol?"
              options={[
                { id: 'a', label: 'Handlers bypass Solidity compiler overflow checks.' },
                { id: 'b', label: 'Foundry cannot call functions with `uint256` parameters directly.' },
                { id: 'c', label: 'Handlers disable all gas limits on Ethereum mainnet.' },
                { id: 'd', label: 'Bounding inputs and tracking ghost variables inside a Handler avoids wasting 99% of fuzz runs on trivial reverts, letting the fuzzer reach deep multi-step bug states.' },
              ]}
              correctId="d"
              explanation="Guided handler fuzzing keeps call sequences valid (e.g., redeeming <= owned shares) and maintains ghost reference state, dramatically increasing effective bug-finding depth."
            />
          ),
          notes: <p>Whenever a fuzzer fails an invariant, it automatically shrinks the sequence down to the shortest reproducible trace.</p>,
        },
      ],
    },
    {
      id: 'formal-certora-halmos',
      number: '10.2.2',
      title: 'Formal Verification (Certora / Halmos SMT) & Security Lab',
      depth: 'sota',
      summary:
        'When testing shows the presence of bugs and you want mathematical proof of their absence across ALL 2²⁵⁶ possible inputs.',
      terms: ['Formal Verification', 'SMT Solver', 'Z3', 'Certora CVL', 'Halmos', 'Symbolic Execution'],
      slides: [
        {
          id: 'smt-comparison',
          title: 'Fuzzing vs. Symbolic Execution & SMT Proofs',
          subtitle: 'Even 100 million fuzz samples can miss a single magic backdoor value (if x == 0xdeadbeef) — an SMT solver finds it instantly.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Input-Space Coverage & Engineering Cost"
                defaultScale="linear"
                items={[
                  { label: 'Unit Tests', sublabel: '10–50 hardcoded cases', value: 15, displayValue: 'Low coverage / Fast', tone: 'warn' },
                  { label: 'Stateful Invariant Fuzz (Foundry/Echidna)', sublabel: '10⁴–10⁶ random sequences', value: 65, displayValue: 'High practical coverage', tone: 'accent' },
                  { label: 'Bounded Symbolic / SMT (Halmos, Certora)', sublabel: 'ALL 2²⁵⁶ inputs up to loop bound k', value: 95, displayValue: 'Exhaustive (within bound)', tone: 'ok' },
                ]}
              />
              <Callout kind="research" title="How Certora & Halmos Work Under the Hood">
                Instead of executing concrete numbers like <code>amount = 42</code>, <strong>symbolic execution</strong>
                treats <code>amount</code> as an algebraic variable <code>α ∈ [0, 2²⁵⁶−1]</code>. It translates
                the contract&apos;s EVM bytecode and your invariant into mathematical logic formulas and asks an
                <strong> SMT solver (like Z3/CVC5)</strong>: <em>&ldquo;Does ANY α exist that breaks this rule?&rdquo;</em>
                If <strong>UNSAT</strong>, the rule is mathematically proven across all 2²⁵⁶ inputs!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Caveats to watch:</strong> SMT solvers can time out on heavy non-linear math or unbounded
              loops (requiring <em>loop unrolling</em> bounds or sound mathematical summaries). Always combine
              unit tests + Foundry fuzzing + SMT checks + manual peer audits — no single layer replaces the others!
            </p>
          ),
        },
        {
          id: 'sec-lab-slide',
          title: 'Interactive Lab: Reentrancy, Invariant Fuzzer & Reorg Indexer',
          subtitle: 'Watch a vulnerable vault drain via recursive callbacks, run a live 200-sequence invariant fuzzer, and test reorg recovery.',
          tag: 'Interactive Lab',
          visual: <ReentrancyInvariantSyncLab />,
          notes: (
            <p>
              Try all three tabs — notice how the live Invariant Fuzzer catches the exact ERC-4626 zero-share
              inflation bug in just a handful of random sequences, and see how a missing <code>parentHash</code>
              check silently corrupts an indexer database!
            </p>
          ),
        },
        {
          id: 'smt-q5',
          title: 'Check: Why SMT Solvers Catch Backdoors Fuzzers Miss',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Suppose a buggy function contains `if (secretKey == 0x9f3a...12b8) drainVault();`. Why does a symbolic SMT tool like Halmos or Certora immediately find this bug even when random fuzzing never hits it?"
              options={[
                { id: 'a', label: 'The SMT solver encodes the branch condition as a symbolic constraint over `secretKey` and solves directly for the exact satisfying value `0x9f3a...12b8` instead of guessing randomly.' },
                { id: 'b', label: 'SMT solvers brute-force all 2²⁵⁶ numbers sequentially on GPUs.' },
                { id: 'c', label: 'Certora reads private GitHub commit messages instead of bytecode.' },
                { id: 'd', label: 'Random fuzzers are unable to execute `if` statements.' },
              ]}
              correctId="a"
              explanation="Symbolic execution explores branch conditions algebraically; solving `secretKey == 0x9f3a...12b8` is trivial for an SMT solver, whereas random guessing has probability 2⁻²⁵⁶."
            />
          ),
          notes: <p>Together, Foundry fuzzing (fast, broad) and Halmos/Certora (exhaustive on critical invariants) form the modern DeFi verification stack.</p>,
        },
      ],
    },
  ],
};
