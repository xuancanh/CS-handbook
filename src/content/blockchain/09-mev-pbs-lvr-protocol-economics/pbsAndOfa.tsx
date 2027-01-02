import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MetricChart, SequenceDiagram } from '@/primitives';

export const pbsAndOfaTopic: Topic = {
  id: 'pbs-and-ofa',
  number: '9.2',
  title: 'Proposer-Builder Separation (MEV-Boost, ePBS) & OFAs',
  summary:
    'Separating who builds the highest-value block from who validates consensus: MEV-Boost relays, builder centralization risks, Order-Flow Auctions (MEV-Share), enshrined PBS (EIP-7732), and FOCIL inclusion lists.',
  status: 'ready',
  sections: [
    {
      id: 'pbs-mev-boost',
      number: '9.2.1',
      title: 'Proposer-Builder Separation (MEV-Boost & ePBS)',
      depth: 'concept',
      summary:
        'Why home stakers should never have to run HFT arbitrage infrastructure just to earn competitive validator rewards.',
      terms: ['PBS', 'MEV-Boost', 'Builder', 'Relay', 'Proposer', 'ePBS (EIP-7732)', 'Timing Game'],
      slides: [
        {
          id: 'pbs-primer',
          title: 'Why Ethereum Separated Block Building From Block Proposing',
          subtitle: 'If solo stakers lose block rewards to HFT staking pools, stake centralizes into a few datacenters.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Builder</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Specialized HFT actor combining public mempool, private user flow, and searcher bundles into
                  the most profitable block possible.
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Relay (Trusted Escrow)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Checks builder&apos;s block is valid &amp; truly pays the bid, sends ONLY the <strong>header</strong>
                  to the proposer so the proposer cannot steal the searcher&apos;s MEV!
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Proposer (Validator)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Even a Raspberry Pi home staker simply picks the highest-bid header, signs it blindly,
                  and earns full institutional-grade MEV yield.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Without a <strong>commit-reveal</strong> barrier (currently implemented via trusted MEV-Boost relays),
              a greedy proposer who saw a builder&apos;s raw transactions could simply copy the arbitrage trades and
              claim the profit without paying the builder&apos;s bid!
            </p>
          ),
        },
        {
          id: 'pbs-seq',
          title: 'MEV-Boost Blind Commit-Reveal Sequence',
          subtitle: '90%+ of Ethereum blocks flow through this out-of-protocol auction every 12 seconds.',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="MEV-Boost 12-Second Slot Auction"
              actors={[
                { id: 's', label: 'Searchers / OFA', sublabel: 'Send bundles' },
                { id: 'b', label: 'Block Builder', sublabel: 'Optimizes block' },
                { id: 'r', label: 'MEV-Boost Relay', sublabel: 'Escrow + validator' },
                { id: 'p', label: 'Proposer', sublabel: 'Home validator' },
              ]}
              steps={[
                { from: 's', to: 'b', label: 'Private bundles + bids', detail: 'Searchers submit atomic tx bundles privately (zero revert risk on losing bids).' },
                { from: 'b', to: 'r', label: 'submitBlock(payload, bid)', detail: 'Builder simulates block, checks payment to proposer feeRecipient, sends full payload to relay.' },
                { from: 'r', to: 'p', label: 'getHeader() → highest bid', detail: 'Relay strips transactions and returns ONLY block header + ETH bid amount (blind commit!).' },
                { from: 'p', to: 'r', label: 'submitBlindedBlock(sig)', detail: 'Proposer signs the header, committing to that exact block.' },
                { from: 'r', to: 'p', label: 'Reveal full payload → gossip', detail: 'Relay publishes the full block to the P2P network immediately.', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Enshrined PBS (ePBS / EIP-7732)</strong> aims to move this commit-reveal auction directly
              into Ethereum&apos;s consensus protocol — removing the need to trust centralized relays while also
              letting validators attest to headers before heavy execution payloads finish downloading.
            </p>
          ),
        },
        {
          id: 'pbs-q4',
          title: 'Check: Why MEV-Boost Sends Blinded Headers First',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In MEV-Boost, why does the relay withhold the block's transaction list from the proposer until AFTER the proposer signs the block header?"
              options={[
                { id: 'a', label: 'Proposers lack enough RAM to hold a 1 MB block.' },
                { id: 'b', label: 'Ethereum forbids sending transactions before EIP-4844 blobs.' },
                { id: 'c', label: 'Relays encrypt transactions permanently so nobody can ever see them.' },
                { id: 'd', label: 'To prevent the proposer from copying the builder’s profitable MEV/arbitrage bundles into its own block without paying the builder’s bid (stealing MEV).' },
              ]}
              correctId="d"
              explanation="Signing a blinded header commits the proposer to the builder's block atomically. If the proposer saw the plaintext transactions beforehand, it could unbundle and steal the arbitrage trades."
            />
          ),
          notes: <p>Equivocating (signing a second competing block for the same slot) is strictly slashable under Proof-of-Stake.</p>,
        },
      ],
    },
    {
      id: 'ofa-and-focil',
      number: '9.2.2',
      title: 'Order-Flow Auctions, Builder Dominance & FOCIL',
      depth: 'sota',
      summary:
        'Who captures the value of user transactions? How OFAs rebate MEV back to users, and how FOCIL defeats builder censorship.',
      terms: ['OFA', 'MEV-Share', 'MEV-Blocker', 'FOCIL', 'Censorship Resistance', 'Exclusive Order Flow'],
      slides: [
        {
          id: 'ofa-chart',
          title: 'Builder Market Concentration & Order-Flow Rebates',
          subtitle: 'Exclusive order flow creates a winner-take-most flywheel — just 2–3 builders produce ~85–90% of Ethereum blocks.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical MEV Value Flow Share (Illustrative Post-OFA vs. Classic)"
                defaultScale="linear"
                items={[
                  { label: 'Classic Public Mempool', sublabel: 'Retail user gets $0 rebate; searcher + validator split', value: 100, displayValue: '0% back to user', tone: 'danger' },
                  { label: 'MEV-Share / MEV-Blocker (OFA)', sublabel: 'Back-run auction rebates 70–90% to wallet user', value: 85, displayValue: '~85% back to user', tone: 'ok' },
                  { label: 'CoW Swap Batch Auction', sublabel: 'Eliminates intra-batch sandwiching entirely', value: 95, displayValue: 'Max surplus protection', tone: 'teal' },
                ]}
              />
              <Callout kind="research" title="FOCIL (Fork-Choice Enforced Inclusion Lists)">
                Because a handful of dominant builders can voluntarily censor specific transactions (e.g.,
                privacy tools or rival protocols), <strong>FOCIL</strong> assigns a random committee of validators
                each slot to publish small inclusion lists. Any block missing a listed transaction (when block
                space exists) is <strong>rejected by attesters</strong> in the fork-choice rule!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Timing games</strong> are another subtle PBS side-effect: proposers sometimes delay requesting
              a header by 1–2 seconds past the slot boundary to catch higher late-arriving builder bids — shrinking
              the safety margin for global attestations.
            </p>
          ),
        },
        {
          id: 'ofa-q5',
          title: 'Check: Core Purpose of Order-Flow Auctions (OFAs)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How does an Order-Flow Auction like MEV-Share protect everyday DeFi users compared to sending transactions to the public mempool?"
              options={[
                { id: 'a', label: 'It hides sensitive swap details while auctioning the right to back-run the trade to competing searchers, rebating the majority of extracted value back to the user.' },
                { id: 'b', label: 'It bans block builders from participating in MEV-Boost.' },
                { id: 'c', label: 'It removes the need to pay L1 base fees during congestion.' },
                { id: 'd', label: 'It forces every swap to settle on Solana instead of Ethereum.' },
              ]}
              correctId="a"
              explanation="OFAs internalize the MEV generated by a user's own trade: searchers bid competitively for harmless back-run opportunities, and up to ~90% of that bid flows back to the user."
            />
          ),
          notes: <p>Crucially, well-designed OFAs strictly disallow sandwich attacks while still permitting price-correcting back-runs.</p>,
        },
        {
          id: 'focil-q6',
          title: 'Check: Why FOCIL Complements PBS',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Even with MEV-Boost separating builders from proposers, why does Ethereum propose FOCIL (Fork-Choice Enforced Inclusion Lists)?"
              options={[
                { id: 'a', label: 'To speed up ERC-20 ABI decoding inside the EVM.' },
                { id: 'b', label: 'To replace KZG commitments on EIP-4844 blobs.' },
                { id: 'c', label: 'To compress L2 state diffs by 50%.' },
                { id: 'd', label: 'To guarantee censorship resistance: even if 2–3 dominant builders exclude a valid transaction, attesters reject blocks that omit transactions from a committee’s inclusion list.' },
              ]}
              correctId="d"
              explanation="Builder concentration creates censorship choke points. FOCIL distributes the power to force valid transactions into blocks across a decentralized committee of ordinary validators."
            />
          ),
          notes: <p>That restores Ethereum&apos;s credible neutrality while keeping efficient specialized block building intact.</p>,
        },
      ],
    },
  ],
};
