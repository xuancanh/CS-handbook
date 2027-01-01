import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { CrawlerPageRankSimHashLab } from './labs/CrawlerPageRankSimHashLab';

function PageRankGraphSvg() {
  return (
    <svg
      viewBox="0 0 840 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="4-node directed web graph with dangling node D and corresponding column-stochastic transition matrix M"
    >
      <defs>
        <marker id="ir5-pr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir5-pr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        4-Node Web Graph &amp; Column-Stochastic Transition Matrix M (d+(D) = 0 Dangling Node)
      </text>

      {/* Left: Graph */}
      <rect x="28" y="48" width="380" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Node A */}
      <circle cx="96" cy="94" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="96" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A
      </text>

      {/* Node B */}
      <circle cx="218" cy="78" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="218" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        B
      </text>

      {/* Node C */}
      <circle cx="218" cy="176" r="24" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="218" y="180" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C
      </text>

      {/* Node D (Dangling) */}
      <circle cx="348" cy="176" r="24" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="348" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D
      </text>
      <text x="348" y="191" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        d+=0
      </text>

      {/* Edges: A -> B, A -> C, B -> C, C -> A, C -> D */}
      <line x1="120" y1="90" x2="191" y2="81" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ir5-pr-accent)" />
      <line x1="115" y1="110" x2="195" y2="162" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ir5-pr-accent)" />
      <line x1="218" y1="103" x2="218" y2="149" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ir5-pr-accent)" />
      <path d="M 196 184 Q 112 200 94 120" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ir5-pr-accent)" />
      <line x1="243" y1="176" x2="321" y2="176" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#ir5-pr-warn)" />

      {/* Right: Transition Matrix M */}
      <rect x="424" y="48" width="388" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="440" y="70" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Raw Matrix M (Column u = Out-Links, Column Sum = 1 or 0)
      </text>
      <text x="446" y="96" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {'      from A    from B    from C    from D'}
      </text>
      <text x="446" y="118" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'to A [ 0.00     0.00      0.50      0.00 ]'}
      </text>
      <text x="446" y="138" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'to B [ 0.50     0.00      0.00      0.00 ]'}
      </text>
      <text x="446" y="158" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'to C [ 0.50     1.00      0.00      0.00 ]'}
      </text>
      <text x="446" y="178" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        {'to D [ 0.00     0.00      0.50      0.00 ]'}
      </text>
      <text x="440" y="200" fontSize="9.4" fill="var(--danger)" fontWeight="600">
        Column D sums to 0 (mass leak!) -&gt; replace with 1/N + teleport alpha=0.85
      </text>
    </svg>
  );
}

function PprVsGlobalSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Global PageRank uniform teleport vector versus Personalized and Topic-Sensitive PageRank biased teleportation"
    >
      <rect x="12" y="10" width="816" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Teleportation Vector v: Global PageRank vs. Personalized (PPR) &amp; Topic-Sensitive (TSPR)
      </text>

      {/* Left: Global PageRank */}
      <rect x="28" y="50" width="248" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="152" y="72" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Global PageRank
      </text>
      <text x="152" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        v = [1/N, 1/N, ..., 1/N]
      </text>
      <text x="152" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Single query-independent vector
      </text>
      <text x="152" y="140" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        computed once offline
      </text>
      <text x="152" y="176" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Blind to user/topic context
      </text>

      {/* Middle: Personalized PageRank */}
      <rect x="296" y="50" width="248" height="150" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="420" y="72" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Personalized PageRank (PPR)
      </text>
      <text x="420" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        v = e_s  (or seed subset S)
      </text>
      <text x="420" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Random surfer always teleports
      </text>
      <text x="420" y="140" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        back to trusted seeds S
      </text>
      <text x="420" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Powers TrustRank &amp; Graph RAG!
      </text>

      {/* Right: Topic-Sensitive PageRank */}
      <rect x="564" y="50" width="248" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="688" y="72" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Topic-Sensitive (TSPR)
      </text>
      <text x="688" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        r(q) = sum_k w_k(q) * r^(k)
      </text>
      <text x="688" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Offline: K=16 topic vectors r^(k)
      </text>
      <text x="688" y="140" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Online: linear blend via w_k(q)
      </text>
      <text x="688" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Linearity avoids per-query walk!
      </text>
    </svg>
  );
}

function HitsBipartiteSvg() {
  return (
    <svg
      viewBox="0 0 840 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Kleinberg HITS mutual reinforcement between Hub pages and Authority pages on a query-specific Base Set"
    >
      <defs>
        <marker id="ir5-hits-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir5-hits-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Hyperlink-Induced Topic Search (HITS, Kleinberg 1999): Mutual Hub &amp; Authority Reinforcement
      </text>

      {/* Left: Query Root & Base Set */}
      <rect x="28" y="54" width="210" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="133" y="76" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        1. Query-Time Subgraph
      </text>
      <text x="133" y="100" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Root Set R (top-200 lexical)
      </text>
      <text x="133" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + 1-hop in/out neighbors
      </text>
      <text x="133" y="144" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        = Base Set V_q (~2K nodes)
      </text>
      <text x="133" y="178" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Adjacency matrix A over V_q
      </text>

      <line x1="240" y1="126" x2="282" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir5-hits-accent)" />

      {/* Middle: Hubs */}
      <rect x="288" y="54" width="212" height="146" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="394" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Hubs (h = A a)
      </text>
      <text x="394" y="100" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Curated directories &amp; lists
      </text>
      <text x="394" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        h(u) = sum_&#123;u-&gt;v&#125; a(v)
      </text>
      <text x="394" y="150" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Eigenvector of A A^T
      </text>
      <text x="394" y="178" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Good hubs point to top authorities
      </text>

      {/* Mutual reinforcement arrows */}
      <line x1="502" y1="104" x2="578" y2="104" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir5-hits-accent)" />
      <line x1="578" y1="150" x2="502" y2="150" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir5-hits-ok)" />
      <text x="540" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        O-step
      </text>
      <text x="540" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        I-step
      </text>

      {/* Right: Authorities */}
      <rect x="584" y="54" width="228" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="698" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Authorities (a = A^T h)
      </text>
      <text x="698" y="100" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Canonical primary sources
      </text>
      <text x="698" y="122" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        a(v) = sum_&#123;u-&gt;v&#125; h(u)
      </text>
      <text x="698" y="150" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Eigenvector of A^T A
      </text>
      <text x="698" y="178" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Normalize ||a||_2 = ||h||_2 = 1
      </text>
    </svg>
  );
}

const MINHASH_LSH_CURATION_CODE = `def tune_minhash_lsh_band_threshold(b: int = 14, r: int = 8) -> float:
    # FineWeb / DataComp-LM style MinHashLSH: sig_len = b * r = 112 hashes
    # Candidate pair collides in >= 1 band with prob: 1 - (1 - J^r)^b
    return (1.0 / b) ** (1.0 / r)  # ~0.719 Jaccard inflection point

def dedup_commoncrawl_dump(docs_shingles: list[set[int]], b: int = 14, r: int = 8):
    # Per-dump MinHashLSH (avoids global over-pruning across 96 dumps)
    buckets: list[dict[tuple[int, ...], list[int]]] = [{} for _ in range(b)]
    keep_doc_ids: list[int] = []
    for doc_id, shingles in enumerate(docs_shingles):
        sig = compute_minhash_sig(shingles, num_hashes=b * r)
        is_dup = False
        for band in range(b):
            key = tuple(sig[band * r : (band + 1) * r])
            if key in buckets[band]:
                is_dup = True  # Union-Find / exact Jaccard verify in prod
            buckets[band].setdefault(key, []).append(doc_id)
        if not is_dup:
            keep_doc_ids.append(doc_id)
    return keep_doc_ids`;

export const linkAnalysisPageRankAndSotaTopic: Topic = {
  id: 'link-analysis-pagerank-and-sota',
  number: '6.2',
  title: 'Link Analysis: PageRank, HITS, Adversarial SEO & AI Data Pipelines',
  summary:
    'Formalize Random Surfer PageRank with dangling-node correction and alpha=0.85 teleportation, compare Personalized PageRank and Kleinberg HITS, defeat link spam with TrustRank, and curate 100T-token LLM pre-training datasets.',
  status: 'ready',
  sections: [
    {
      id: 'random-surfer-markov-and-pagerank',
      number: '6.2.1',
      title: 'Random Surfer Markov Model, Dead Ends, Spider Traps & Power Iteration',
      depth: 'concept',
      summary:
        'Build PageRank from the Random Surfer Markov chain, diagnose dangling-node rank leaks and spider-trap rank sinks, and prove geometric convergence under alpha = 0.85.',
      prerequisites: ['6.1.1'],
      terms: [
        'Random Surfer Model',
        'Column-Stochastic Matrix',
        'Dangling Node (Dead End)',
        'Spider Trap (Link Graph)',
        'Damping Factor (alpha = 0.85)',
        'Power Iteration',
      ],
      slides: [
        {
          id: 'pagerank-random-surfer-basics',
          title: 'PageRank Markov Model: Dead Ends, Spider Traps & Teleportation',
          subtitle:
            'Modeling link authority as the stationary distribution of a Random Surfer on directed graph G = (V, E), fixed with dangling-mass redistribution and damping factor alpha = 0.85',
          tag: 'Concept · Link Authority',
          fragments: 2,
          takeaway:
            'Pure r = M r fails on Dead Ends (probability leaks to 0) and Spider Traps (sinks capture 100% of rank); stochastic dangling redistribution + alpha = 0.85 teleportation makes the chain ergodic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PageRankGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Two Fatal Matrix Bugs in Naive r = M r
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      (a) <strong>Dead Ends (Dangling Nodes)</strong> have out-degree <MathFormula tex="d^+(D) = 0" />,
                      creating an all-zero column in <MathFormula tex="M" /> that drains total probability mass toward 0.
                      (b) <strong>Spider Traps</strong> are sink subgraphs with no outbound links (e.g.,{' '}
                      <code>D -&gt; D</code>) that swallow 100% of the web&apos;s stationary rank!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Google Matrix &amp; Teleportation (alpha = 0.85)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With damping factor <MathFormula tex="\alpha = 0.85" />, the surfer follows a random out-link (or
                      teleports uniformly if hitting a dangling node <MathFormula tex="u \in \mathcal{D}" />); with
                      probability <MathFormula tex="1 - \alpha = 0.15" />, the surfer jumps uniformly to any of the{' '}
                      <MathFormula tex="N" /> pages (where <MathFormula tex="M" /> is transition matrix,{' '}
                      <MathFormula tex="r_t" /> is the rank vector at step <MathFormula tex="t" />, and{' '}
                      <MathFormula tex="\mathbf{1}" /> is the all-ones vector):
                    </p>
                    <div style={{ marginTop: '0.35rem' }}>
                      <MathFormula
                        tex="r_{t+1} = \alpha\left(M r_t + \frac{\sum_{u \in \mathcal{D}} r_t(u)}{N}\mathbf{1}\right) + \frac{1 - \alpha}{N}\mathbf{1}"
                        display
                      />
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-node graph on the left and its transition matrix <MathFormula tex="M" /> on the right
                to see how PageRank models web authority:
              </p>
              <ul>
                <li>
                  <strong>Reading Matrix <MathFormula tex="M" />:</strong> Each column represents outgoing links from a
                  page. Node <code>A</code> links to <code>B</code> and <code>C</code> (<MathFormula tex="d^+(A)=2" />),
                  so column <code>A</code> puts <code>0.50</code> in row <code>B</code> and <code>0.50</code> in row{' '}
                  <code>C</code>. Node <code>D</code> has zero out-links (<MathFormula tex="d^+(D)=0" />)—so column{' '}
                  <code>D</code> is all zeros, leaking 100% of any authority reaching <code>D</code>!
                </li>
                <li>
                  <strong>Two Fixes (<MathFormula tex="\mathcal{D}" /> Redistribution + <MathFormula tex="\alpha = 0.85" />):</strong>{' '}
                  First, any authority trapped at dangling nodes <MathFormula tex="u \in \mathcal{D}" /> is split
                  equally across all <MathFormula tex="N" /> pages. Second, teleporting uniformly with probability{' '}
                  <MathFormula tex="1 - \alpha = 0.15" /> prevents closed sink loops (<em>spider traps</em>) from
                  hoarding 100% of rank. (Note: in Crawling 6.1.1, &quot;spider trap&quot; meant infinite URL generators;
                  here in Link Analysis, it means a graph sink with no outward links.)
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Anatomy of a Large-Scale Hypertextual Web Search Engine',
              authors: 'Brin, S., & Page, L.',
              venue: 'Computer Networks and ISDN Systems, 30(1–7), pp. 107–117',
              year: 1998,
            },
            {
              label: 'The PageRank Citation Ranking: Bringing Order to the Web',
              authors: 'Page, L., Brin, S., Motwani, R., & Winograd, T.',
              venue: 'Stanford InfoLab Technical Report 1999-66',
              year: 1999,
            },
          ],
        },
        {
          id: 'pagerank-ergodic-derivation-and-trace',
          title: 'Hand-Traceable Power Iteration & Perron–Frobenius Convergence',
          subtitle:
            'Tracing exact 4-node vectors across iterations t = 0..30 and proving O(|E|) linear contraction rate alpha^t using Compressed Sparse Row (CSR) edge storage',
          tag: 'Theory · Convergence Proof',
          fragments: 2,
          takeaway:
            'Teleportation makes the Google matrix strictly positive, so Perron–Frobenius guarantees a unique stationary vector and Power Iteration contracts by alpha = 0.85 every step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="4-Node Power Iteration: Naive M r (Leaks!) vs. Damped Stochastic alpha = 0.85"
                columns={['Metric / Node', 'Value (Naive vs. Damped)', 'Step Transition']}
                steps={[
                  {
                    label: 't = 0 (Uniform Init)',
                    summary: 'Initialize r_0 = [0.2500, 0.2500, 0.2500, 0.2500] across N = 4 nodes.',
                    status: 'normal',
                    state: {
                      'Naive [A, B, C, D]': '[0.2500, 0.2500, 0.2500, 0.2500]',
                      'Naive Sum': '1.0000',
                      'Damped [A, B, C, D]': '[0.2500, 0.2500, 0.2500, 0.2500]',
                      'Damped Sum': '1.0000',
                    },
                  },
                  {
                    label: 't = 1 (First Hop)',
                    summary:
                      'Node D receives 0.5*r(C) and drops all incoming mass on the next step under Naive M r; Damped redistributes alpha*r(D)/4 + (1-alpha)/4.',
                    status: 'normal',
                    state: {
                      'Naive [A, B, C, D]': '[0.1250, 0.1250, 0.3750, 0.1250]',
                      'Naive Sum': '0.7500 (25% leaked!)',
                      'Damped [A, B, C, D]': '[0.1969, 0.1969, 0.4094, 0.1969]',
                      'Damped Sum': '1.0000',
                    },
                  },
                  {
                    label: 't = 2 (D Leaks)',
                    summary:
                      'C is fed by both A and B, while Naive total probability falls to 0.6250.',
                    status: 'fault',
                    state: {
                      'Naive [A, B, C, D]': '[0.1875, 0.0625, 0.1875, 0.1875]',
                      'Naive Sum': '0.6250 (draining)',
                      'Damped [A, B, C, D]': '[0.2533, 0.1630, 0.3304, 0.2533]',
                      'Damped Sum': '1.0000',
                    },
                  },
                  {
                    label: 't = 10 (Collapse)',
                    summary:
                      'By step 10, Naive M r has lost 93.3% of total mass; Damped PageRank is within 10^-4 of stationarity.',
                    status: 'fault',
                    state: {
                      'Naive [A, B, C, D]': '[0.0164, 0.0100, 0.0242, 0.0164]',
                      'Naive Sum': '0.0669 (collapsed)',
                      'Damped [A, B, C, D]': '[0.2340, 0.1866, 0.3454, 0.2340]',
                      'Damped Sum': '1.0000',
                    },
                  },
                  {
                    label: 't = 30 (Converged)',
                    summary:
                      'Damped PageRank converges cleanly to [0.2340, 0.1867, 0.3453, 0.2340] (Node C wins via A and B links).',
                    status: 'ok',
                    state: {
                      'Naive [A, B, C, D]': '[0.0001, 0.0000, 0.0001, 0.0001]',
                      'Naive Sum': '0.0003',
                      'Damped [A, B, C, D]': '[0.2340, 0.1867, 0.3453, 0.2340]',
                      'Damped Sum': '1.0000',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Theorem: Ergodicity & Geometric Convergence of Power Iteration"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Construct the irreducible, aperiodic Google matrix G',
                      tex: 'G = \\alpha \\tilde{M} + \\frac{1 - \\alpha}{N}\\mathbf{1}\\mathbf{1}^T, \\quad \\tilde{M}_{vu} = \\begin{cases} M_{vu} & d^+(u) &gt; 0 \\\\ 1/N & d^+(u) = 0 \\end{cases}',
                      note: 'Where G = Google matrix, M_tilde = dangling-fixed stochastic matrix, alpha = 0.85, and N = total pages. Every entry G_vu >= (1-alpha)/N > 0.',
                    },
                    {
                      label: 'Invoke Perron–Frobenius Theorem',
                      tex: '\\lambda_1(G) = 1, \\quad |\\lambda_2(G)| \\le \\alpha = 0.85 &lt; 1',
                      note: 'Where lambda_1, lambda_2 are the top eigenvalues of G. Guarantees a unique unit-sum stationary vector r* with eigenvalue 1.',
                    },
                    {
                      label: 'L1 contraction bound per power iteration',
                      tex: '\\|r_{t+1} - r^*\\|_1 = \\|G(r_t - r^*)\\|_1 \\le \\alpha\\|r_t - r^*\\|_1 \\le \\alpha^t\\|r_0 - r^*\\|_1',
                      note: 'Where ||.||_1 is L1 vector error. With alpha = 0.85, 50 sparse matrix-vector passes shrink error by 0.85^50 ≈ 2.96 x 10^-4—far faster than O(N^3) inversion!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Sparse Power Iteration Scales to 10B Nodes
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Never materialize the dense <MathFormula tex="10^{10} \times 10^{10}" /> teleport matrix{' '}
                    <MathFormula tex="G" />! Keep <MathFormula tex="M" /> in{' '}
                    <strong>Compressed Sparse Row (CSR)</strong> / edge-list format (<MathFormula tex="|E| \approx 15 N" />
                    ), compute <MathFormula tex="\alpha M r_t" /> by streaming edges, and add the scalar{' '}
                    <code>(alpha * dangling_sum + 1 - alpha) / N</code> to every node in <MathFormula tex="O(N + |E|)" />{' '}
                    time per iteration.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the <code>StateTrace</code> from <MathFormula tex="t=0" /> to <MathFormula tex="t=30" />{' '}
                above and compare the two vectors side by side:
              </p>
              <ul>
                <li>
                  <strong>Naive <MathFormula tex="M r" /> (Collapses):</strong> At <MathFormula tex="t=1" />, total
                  probability drops to <code>0.7500</code>; by <MathFormula tex="t=30" />, total mass shrinks to{' '}
                  <code>0.0003</code> because Node <code>D</code> leaks every drop of authority it receives!
                </li>
                <li>
                  <strong>Damped Stochastic (<MathFormula tex="\alpha=0.85" />):</strong> Total sum stays locked at{' '}
                  <code>1.0000</code> on every step and converges to <code>[0.2340, 0.1867, 0.3453, 0.2340]</code>—putting
                  Node <code>C</code> on top because both <code>A</code> and <code>B</code> link to <code>C</code>.
                  Notice the implementation trick: you never add <MathFormula tex="N" /> fake edges per dangling node—just
                  sum <code>dangling_sum</code> over <code>out_degree == 0</code> nodes and add scalar{' '}
                  <code>alpha * dangling_sum / N</code> to all nodes in <MathFormula tex="O(N)" />!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-pagerank-markov',
          title: 'Diagnostic Check: Dangling Mass Conservation & Convergence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Damping factor alpha controls both convergence speed (alpha^t) and resistance to sink components, while dangling mass must be redistributed explicitly to conserve L1 probability.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements PageRank on a 10M-page crawl graph using alpha = 0.85 and formula r_next = 0.85 * (M @ r) + 0.15 / N, forgetting to redistribute dangling-node mass (30% of crawled pages are Portable Document Format (PDF) files or leaves with out_degree = 0)."
              prompt="What observable symptom appears in the L1 norm ||r||_1 after 40 power iterations, and how does fixing it affect runtime?"
              options={[
                {
                  id: 'a',
                  label: 'The L1 norm grows toward 1.30 because dangling nodes reflect mass back to their parents',
                  detail: 'Dangling nodes have zero column entries in M, so they subtract mass rather than adding it.',
                },
                {
                  id: 'b',
                  label: 'The L1 norm shrinks below 1.0 (converging around ~0.20 instead of 1.00); accumulating dangling_sum / N restores sum = 1.00 in O(N) time with zero extra edges',
                  detail: 'Without dangling redistribution, each step loses 0.85 * dangling_mass; a scalar broadcast fixes it.',
                },
                {
                  id: 'c',
                  label: 'Power iteration diverges to Not-a-Number (NaN) unless you invert (I - alpha * M) via O(N^3) Gaussian elimination',
                  detail: 'Spectral radius <= 0.85 guarantees convergence even when sub-stochastic—just to a scaled vector.',
                },
                {
                  id: 'd',
                  label: 'Increasing alpha from 0.85 to 0.999 speeds up convergence from 50 passes to 5 passes',
                  detail: 'Error shrinks as alpha^t, so alpha = 0.999 converges ~160x SLOWER than alpha = 0.85.',
                },
              ]}
              correctId="b"
              explanation="When 30% of pages are dangling leaves, M is sub-stochastic: 0.85 * (M @ r) drops 0.85 * sum_{u in D} r(u) every iteration, depressing the fixed-point total mass well below 1.0. Summing r(u) over out_degree==0 nodes and adding 0.85 * dangling_sum / N to every node preserves ||r||_1 = 1.000 in O(N) time without adding fake edges."
            />
          ),
          notes: (
            <p>
              Watch out for Option D in interviews: higher <code>alpha</code> (closer to 1.0) means <em>slower</em>{' '}
              convergence (<MathFormula tex="0.99^{50} \approx 0.605" /> vs. <MathFormula tex="0.85^{50} \approx 0.0003" />)
              and stronger vulnerability to spider traps!
            </p>
          ),
        },
      ],
    },
    {
      id: 'personalized-pagerank-and-hits',
      number: '6.2.2',
      title: 'Personalized PageRank, Topic-Sensitive Vectors & Kleinberg HITS',
      depth: 'mechanism',
      summary:
        'Specialize teleportation via Personalized PageRank and Topic-Sensitive linearity, contrast PageRank with Kleinberg HITS (Hubs and Authorities), and diagnose Topic Drift and TKC cliques.',
      prerequisites: ['6.2.1'],
      terms: [
        'Personalized PageRank (PPR)',
        'Topic-Sensitive PageRank (TSPR)',
        'Hyperlink-Induced Topic Search (HITS)',
        'Hub and Authority Scores',
        'Tightly Knit Community (TKC) Effect',
      ],
      slides: [
        {
          id: 'personalized-and-topic-sensitive-pagerank',
          title: 'Personalized PageRank (PPR) & Topic-Sensitive Linearity',
          subtitle:
            'Replacing uniform teleportation with a biased seed vector v—and using exact linearity to blend K offline topic scores at query time for search, Graph Neural Networks (GNN), and Retrieval-Augmented Generation (RAG)',
          tag: 'Mechanism · Biased Random Walks',
          fragments: 2,
          takeaway:
            'Because Personalized PageRank is linear in its teleport vector v, Topic-Sensitive PageRank precomputes K = 16 topic vectors offline and blends them at query time in microseconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PprVsGlobalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Haveliwala (2002) Linearity Proof</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Solve <MathFormula tex="(I - \alpha \tilde{M}) r_v = (1 - \alpha) v" /> (where <MathFormula tex="I" />{' '}
                      is identity matrix, <MathFormula tex="v" /> is the teleport vector, and <MathFormula tex="r_v" />{' '}
                      is the resulting authority vector). Because <MathFormula tex="(I - \alpha \tilde{M})^{-1}" /> is
                      linear, any weighted mix <MathFormula tex="v = \sum_{k=1}^K w_k v^{(k)}" /> yields{' '}
                      <MathFormula tex="r_v = \sum_{k=1}^K w_k r^{(k)}" /> with <strong>zero</strong> online walks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Modern AI &amp; Graph Uses of PPR
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Beyond web search, PPR anchors <strong>Graph Neural Network (GNN)</strong> message diffusion,
                      social &quot;Who-To-Follow&quot; recommendations, and multi-hop{' '}
                      <strong>Retrieval-Augmented Generation (RAG)</strong> over entity knowledge graphs (e.g.,{' '}
                      <code>HippoRAG</code>), where query entities form seed vector <MathFormula tex="v" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three columns in the SVG above to see how changing a single vector <MathFormula tex="v" />{' '}
                transforms PageRank from a static global score into a personalized or topic-aware signal:
              </p>
              <ul>
                <li>
                  <strong>Global vs. PPR:</strong> Global PageRank teleports uniformly (<MathFormula tex="v_i = 1/N" />).
                  Personalized PageRank (<code>PPR</code>) teleports exclusively back to a trusted seed set{' '}
                  <MathFormula tex="S" /> (or single node <MathFormula tex="e_s" />), measuring proximity to{' '}
                  <MathFormula tex="S" />.
                </li>
                <li>
                  <strong>TSPR Linearity (Haveliwala, 2002):</strong> Precomputing <MathFormula tex="K = 16" /> topic
                  PageRank vectors <MathFormula tex="r^{(k)}" /> offline lets a query like <code>&quot;jaguar&quot;</code>{' '}
                  blend <MathFormula tex="w_{\text{Cars}} r^{(\text{Cars})} + w_{\text{Bio}} r^{(\text{Bio})}" /> in
                  microseconds at query time—mathematically identical to running a fresh graph walk!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Topic-Sensitive PageRank',
              authors: 'Haveliwala, T. H.',
              venue: 'Proceedings of the 11th International Conference on World Wide Web (WWW), pp. 517–526',
              year: 2002,
            },
          ],
        },
        {
          id: 'kleinberg-hits-hubs-authorities',
          title: "Kleinberg's HITS: Hubs, Authorities, SVD & TKC Vulnerability",
          subtitle:
            'Query-time bipartite reinforcement (h = A a, a = A^T h), Singular Value Decomposition (SVD) duality, and Topic Drift / Tightly Knit Community (TKC) failures',
          tag: 'Mechanism · HITS vs. PageRank',
          fragments: 2,
          takeaway:
            'HITS computes query-specific Hubs and Authorities via A A^T and A^T A eigenvectors, trading offline O(1) PageRank lookup for online Base-Set latency and TKC spam vulnerability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HitsBipartiteSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. PageRank vs. HITS Trade-Offs</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>PageRank</strong> assigns 1 global score offline (fast lookup, resilient to small local
                      cliques, needs lexical/dense score fusion). <strong>HITS</strong> runs power iteration online per
                      query over a ~2,000-node Base Set, separating <em>good aggregators</em> (Hubs) from{' '}
                      <em>primary sources</em> (Authorities).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Failure Modes: Topic Drift &amp; TKC Effect
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because HITS uses no teleportation damping, (a) <strong>Topic Drift</strong> occurs when 1-hop
                      expansion pulls in high-degree off-topic portals (e.g., generic social logins), and (b) the{' '}
                      <strong>Tightly Knit Community (TKC)</strong> effect lets a dense spam ring sharing mutual hubs
                      dominate the principal singular vector of <MathFormula tex="A^T A" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow Kleinberg&apos;s HITS pipeline from left to right in the diagram above—where <MathFormula tex="A" />{' '}
                is the Base-Set adjacency matrix (<MathFormula tex="A_{uv}=1" /> if page <MathFormula tex="u" /> links
                to <MathFormula tex="v" />), <MathFormula tex="h" /> is the vector of Hub scores, and{' '}
                <MathFormula tex="a" /> is the vector of Authority scores:
              </p>
              <ul>
                <li>
                  <strong>1. Query-Time Subgraph:</strong> Start from the top-200 lexical matches (Root Set{' '}
                  <MathFormula tex="R" />), add 1-hop in/out neighbors to build a ~2,000-node Base Set{' '}
                  <MathFormula tex="V_q" />, then alternate <MathFormula tex="a \leftarrow A^T h" /> (authorities get
                  points from good hubs) and <MathFormula tex="h \leftarrow A a" /> (hubs get points for linking to good
                  authorities) with L2 normalization.
                </li>
                <li>
                  <strong>2. SVD Connection &amp; TKC Weakness:</strong> Iterating <MathFormula tex="a \leftarrow A^T A a" />{' '}
                  finds the dominant singular vector of <MathFormula tex="A" />. Because HITS has no teleportation
                  damping, dense mutual spam rings (<em>Tightly Knit Communities</em>) or off-topic high-degree portals
                  can hijack that eigenvector!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Authoritative Sources in a Hyperlinked Environment',
              authors: 'Kleinberg, J. M.',
              venue: 'Journal of the ACM (JACM), 46(5), pp. 604–632',
              year: 1999,
            },
          ],
        },
        {
          id: 'check-ppr-and-hits',
          title: 'Diagnostic Check: TSPR Linearity & HITS Singular Vectors',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'TSPR blends precomputed topic vectors via linearity, whereas HITS runs query-time bipartite iteration vulnerable to Topic Drift and TKC spam cliques.',
          visual: (
            <CheckQuestion
              scenario="You need topic-aware link authority for a 20 ms latency search SLA. Team A proposes precomputing 16 Topic-Sensitive PageRank (TSPR) vectors offline and blending them at query time. Team B proposes running Kleinberg HITS over a 2,500-node Base Set at query time."
              prompt="Which statement accurately compares Team A (TSPR) and Team B (HITS) on exactness, latency, and spam resilience?"
              options={[
                {
                  id: 'a',
                  label: 'TSPR is approximate because PageRank is nonlinear in v; HITS prevents Topic Drift via teleportation',
                  detail: 'PageRank is strictly linear in v for fixed alpha and M, and standard HITS has no teleportation.',
                },
                {
                  id: 'b',
                  label: 'HITS requires O(N^3) full-web SVD at query time; TSPR separates Hubs from Authorities',
                  detail: 'HITS runs only on a ~2K-node Base Set, and TSPR outputs a single scalar authority per topic.',
                },
                {
                  id: 'c',
                  label: 'TSPR yields the exact personalized score for convex combinations w_k(q) in microseconds; HITS incurs query-time Base-Set graph construction/iteration and is vulnerable to TKC cliques',
                  detail: 'Linearity of (I - alpha M)^-1 makes blending exact, while HITS A^T A eigenvectors amplify dense cliques.',
                },
                {
                  id: 'd',
                  label: 'Both algorithms produce identical rankings because A^T A has the same principal eigenvector as M',
                  detail: 'HITS is undirected-bipartite reinforcement on A^T A, fundamentally distinct from Markov walk M.',
                },
              ]}
              correctId="c"
              explanation="Because r_v = (1 - alpha)(I - alpha M~)^(-1) v is linear in v, TSPR blends precomputed topic vectors in O(K) operations per hit with exact mathematical equivalence to running a fresh walk. HITS requires query-time Base-Set expansion and power iteration on A^T A / A A^T, adding latency and exposing results to Topic Drift and Tightly Knit Community (TKC) cliques."
            />
          ),
          notes: (
            <p>
              In modern search, <strong>HITS</strong> survived primarily as an inspiration for bipartite link/click-graph
              features and community detection, while <strong>TSPR/PPR</strong> remained a workhorse inside TrustRank,
              recommendation engines, and knowledge-graph RAG.
            </p>
          ),
        },
      ],
    },
    {
      id: 'adversarial-seo-sota-llm-curation-and-lab',
      number: '6.2.3',
      title: 'Adversarial SEO, Recrawl Scheduling, 2024–2026 LLM Curation & Lab',
      depth: 'sota',
      summary:
        'Counter adversarial link farms with TrustRank, optimize recrawl freshness via Poisson change rates, inspect 2024–2026 100T-token LLM MinHashLSH curation (FineWeb/Dolma/DCLM), and run the POE Lab.',
      prerequisites: ['6.1.3', '6.2.2'],
      terms: [
        'TrustRank',
        'Spam Mass',
        'Poisson Recrawl Freshness',
        'MinHashLSH (CommonCrawl / FineWeb)',
      ],
      slides: [
        {
          id: 'adversarial-seo-trustrank-and-recrawl',
          title: 'Adversarial SEO (TrustRank) & Optimal Poisson Recrawl Scheduling',
          subtitle:
            'Isolating link farms via seed-biased TrustRank Spam Mass and maximizing index freshness under Cho & Garcia-Molina Poisson change models',
          tag: 'Staff App · Anti-Spam & Freshness',
          fragments: 2,
          takeaway:
            'TrustRank exploits the asymmetry that good sites rarely link to spam, while optimal recrawling drops hyper-volatile pages in favor of medium-change URLs that stay fresh longer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  1. TrustRank &amp; Spam Mass Against Adversarial Search Engine Optimization (SEO)
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Adversaries build <strong>link farms</strong> and Sybil rings to inflate naive PageRank.{' '}
                  <strong>TrustRank</strong> (Gyöngyi et al., 2004) computes Personalized PageRank seeded from a small
                  set <MathFormula tex="S" /> (~200) of human-vetted authoritative domains (universities, governments,
                  standards bodies). Trust decays along hops from <MathFormula tex="S" />, exposing link farms via{' '}
                  <strong>Spam Mass</strong>:
                </p>
                <div style={{ marginTop: '0.35rem' }}>
                  <MathFormula tex="\text{SpamMass}(u) = \frac{r(u) - t(u)}{r(u)} \quad (\text{near } 1.0 \implies \text{untrusted link farm!})" display />
                </div>
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="r(u)" /> = global PageRank of page <MathFormula tex="u" />, and{' '}
                  <MathFormula tex="t(u)" /> = TrustRank (PPR seeded strictly from vetted domains <MathFormula tex="S" />).
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Cho &amp; Garcia-Molina Freshness Paradox
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Model page edits as a Poisson process with rate <MathFormula tex="\lambda_i" />. Counterintuitively,
                      under a fixed recrawl budget, allocating visits proportional to <MathFormula tex="\lambda_i" /> is{' '}
                      <strong>suboptimal</strong>: a stock ticker changing every second goes stale immediately! Optimal
                      scheduling penalizes extreme <MathFormula tex="\lambda_i" /> and prioritizes moderately changing
                      pages whose freshness survives until the next crawl.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Production Link &amp; Crawl Hygiene
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Down-weight or zero out <code>rel=&quot;nofollow&quot;</code>, <code>rel=&quot;ugc&quot;</code>,
                      and <code>rel=&quot;sponsored&quot;</code> edges; discount intra-domain navigational footers; and
                      drive recrawl cadence from <code>Sitemap &lt;lastmod&gt;</code> hints verified against historical{' '}
                      <code>SimHash</code> change rates.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both Staff defenses on this slide—anti-spam authority and crawl-freshness allocation:
              </p>
              <ul>
                <li>
                  <strong>1. Why <code>SpamMass(u)</code> Exposes Link Farms:</strong> An adversarial spam ring can link
                  10,000 fake pages together to boost global PageRank <MathFormula tex="r(u)" />. Yet because trusted
                  seed sites <MathFormula tex="S" /> (universities, standards bodies) almost never link out to spam,
                  TrustRank <MathFormula tex="t(u)" /> stays near zero—driving{' '}
                  <MathFormula tex="(r(u) - t(u)) / r(u) \to 1.0" />!
                </li>
                <li>
                  <strong>2. The Freshness Allocation Paradox (Cho &amp; Garcia-Molina, 2003):</strong> Crawling a
                  page that mutates every second (<MathFormula tex="\lambda_i \to \infty" />) yields zero lasting
                  freshness; spending crawl budget on pages that change hourly or daily maximizes average index
                  freshness!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Combating Web Spam with TrustRank',
              authors: 'Gyöngyi, Z., Garcia-Molina, H., & Pedersen, J.',
              venue: 'Proceedings of the 30th VLDB Conference, pp. 576–587',
              year: 2004,
            },
            {
              label: 'Estimating Frequency of Change',
              authors: 'Cho, J., & Garcia-Molina, H.',
              venue: 'ACM Transactions on Internet Technology (TOIT), 3(3), pp. 256–290',
              year: 2003,
            },
          ],
        },
        {
          id: 'sota-2024-2026-llm-pretraining-curation',
          title: '2024–2026 SOTA: LLM Pre-Training Corpus Curation at 100T+ Tokens',
          subtitle:
            'Decanting Common Crawl (CommonCrawl) in FineWeb (15T tokens), Dolma (3T), and DataComp-LM (DCLM) via MinHash Locality-Sensitive Hashing (MinHashLSH) across Central Processing Unit (CPU) and Graphics Processing Unit (GPU) pipelines',
          tag: 'SOTA · 2024–2026 AI Data Pipelines',
          fragments: 2,
          takeaway:
            'Modern web-scale deduplication powers Large Language Model (LLM) pre-training: FineWeb proved per-dump MinHashLSH + classifier filtering outperforms aggressive global deduplication across 96 CommonCrawl dumps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="2024–2026 SOTA: FineWeb / DCLM MinHashLSH Banding (b=14, r=8)"
                filename="llm_corpus_dedup.py"
                language="python"
                code={MINHASH_LSH_CURATION_CODE}
                steps={[
                  {
                    title: 'Tune LSH S-curve threshold (b=14, r=8)',
                    lines: [1, 2, 3, 4],
                    tag: 'LSH Math',
                    explanation:
                      'With b=14 bands of r=8 MinHash rows (112 x 64-bit hashes), candidate collision probability jumps sharply around Jaccard J* = (1/b)^(1/r) ≈ 0.72.',
                  },
                  {
                    title: 'Allocate per-dump band hash tables',
                    lines: [6, 7, 8, 9],
                    tag: 'Per-Dump Scope',
                    explanation:
                      'FineWeb (Penedo et al., 2024) found that running MinHashLSH per CommonCrawl snapshot rather than globally across 96 dumps avoids erasing diverse high-quality pages that share boilerplate.',
                  },
                  {
                    title: 'Probe 14 bands & cluster duplicates',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Cluster Dedup',
                    explanation:
                      'Docs colliding in >= 1 band form connected components (Union-Find in distributed datatrove/Spark), retaining 1 representative per cluster plus heuristic & classifier filtering.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. 2024–2026 Curation Findings (FineWeb, Dolma, DCLM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      From ~100T+ raw crawled tokens in <strong>CommonCrawl</strong>, <strong>FineWeb</strong> (15T
                      tokens) and <strong>DCLM</strong> showed that: (a) <em>per-dump</em> MinHashLSH beats global
                      MinHashLSH on downstream reasoning benchmarks, (b) URL + fastText/model quality classifiers yield
                      bigger gains than heuristics alone, and (c) exact 13-gram substring checks scrub eval benchmarks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Staff Sizing: MinHashLSH vs. SimHash at 100B Docs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At 100B crawled HTML docs, 112 × 64-bit MinHash signatures require <code>89.6 TB</code> of
                      intermediate shuffle state across distributed <strong>CPU</strong> clusters (e.g., Ray /{' '}
                      <code>datatrove</code>), whereas 64-bit SimHash takes <code>800 GB</code>—why live crawlers run
                      SimHash inline while offline <strong>LLM</strong> data factories run multi-stage MinHashLSH +{' '}
                      <strong>GPU</strong> quality scoring!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps of <code>llm_corpus_dedup.py</code> above to see how classic IR Locality-Sensitive
                Hashing powers modern 15T–100T token Large Language Model pre-training pipelines:
              </p>
              <ul>
                <li>
                  <strong>S-Curve Threshold Tuning (<code>b = 14</code> bands, <code>r = 8</code> rows):</strong>{' '}
                  Splitting a 112-hash MinHash signature into 14 bands of 8 rows turns collision probability{' '}
                  <MathFormula tex="1 - (1 - J^r)^b" /> into a steep step around Jaccard{' '}
                  <MathFormula tex="J^* \approx (1/b)^{1/r} \approx 0.72" />—catching near-duplicates without scanning{' '}
                  <MathFormula tex="O(N^2)" /> document pairs.
                </li>
                <li>
                  <strong>Why Per-Dump Outperformed Global Dedup:</strong> In <em>The FineWeb Datasets</em> (Penedo et
                  al., NeurIPS 2024), ablations across 96 CommonCrawl snapshots discovered that global cross-dump
                  MinHashLSH over-removed useful older snapshots and degraded reasoning benchmarks compared to per-dump
                  MinHashLSH paired with line-level &amp; classifier quality filters!
                </li>
              </ul>
              <Callout kind="research" title="Why Global MinHashLSH Hurt FineWeb">
                In <em>The FineWeb Datasets</em> (Penedo et al., NeurIPS 2024), ablations across 96 CommonCrawl snapshots
                discovered that global cross-dump MinHashLSH over-removed useful older snapshots and degraded reasoning
                benchmarks compared to per-dump MinHashLSH paired with line-level &amp; classifier quality filters!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale',
              authors: 'Penedo, G., Kydlíček, H., Ben Allal, L., Lozhkov, A., Mitchell, M., Raffel, C., Von Werra, L., & Wolf, T.',
              venue: 'NeurIPS 2024 Datasets and Benchmarks Track',
              year: 2024,
            },
            {
              label: 'Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research',
              authors: 'Soldaini, L., Kinney, R., Bhagia, A., et al.',
              venue: 'Proceedings of the 62nd Annual Meeting of the ACL',
              year: 2024,
            },
            {
              label: 'DataComp-LM: In search of the next generation of training sets for language models',
              authors: 'Li, J., Fang, A., Smyrnis, G., et al.',
              venue: 'NeurIPS 2024 Datasets and Benchmarks Track',
              year: 2024,
            },
          ],
        },
        {
          id: 'interactive-lab-crawler-pagerank-simhash',
          title: 'Interactive Lab: Mercator Frontier, 64-Bit SimHash & PageRank',
          subtitle:
            'Predict–Observe–Explain (POE) across Mercator Back-Queue Min-Heap politeness, 4-block Pigeonhole SimHash flips, dangling-node mass leaks, and spider-trap teleportation',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Verify all three pillars hands-on: Back-Queue Min-Heaps isolate slow traps, Pigeonhole SimHash blocks survive <= 3-bit edits, and alpha = 0.85 teleportation prevents dangling leaks and spider-trap monopolies.',
          visual: <CrawlerPageRankSimHashLab />,
          notes: (
            <>
              <p>Step through all 4 presets in the lab:</p>
              <ol>
                <li>
                  <strong>Mercator Politeness:</strong> Watch <code>example.com/cal?d=2099-01-01</code> get isolated on
                  a 5.0 s timer while Workers W1 and W2 immediately serve <code>docs.org</code> and{' '}
                  <code>wiki.net</code>.
                </li>
                <li>
                  <strong>64-Bit SimHash:</strong> See <code>SHA-256</code> avalanche completely while 3 flipped bits
                  still leave <code>B2</code> and <code>B0</code> intact for O(1) Pigeonhole lookup.
                </li>
                <li>
                  <strong>Dangling PageRank:</strong> Compare naive <code>M r</code> collapsing to total mass{' '}
                  <code>0.0003</code> against stochastic <code>alpha = 0.85</code> conserving <code>1.0000</code>.
                </li>
                <li>
                  <strong>Spider Trap:</strong> Watch <code>D -&gt; D</code> capture <code>~100%</code> of authority at{' '}
                  <code>alpha = 1.0</code> vs. bounded rank under <code>alpha = 0.85</code> teleportation.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-trustrank-and-llm-curation',
          title: 'Diagnostic Check: TrustRank, Optimal Recrawling & LLM Corpus Dedup',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'TrustRank catches link farms via SpamMass, optimal recrawl budgets avoid hyper-volatile traps, and per-dump MinHashLSH + classifier filtering anchors modern LLM curation.',
          visual: (
            <CheckQuestion
              scenario="You lead the web-scale data platform feeding both a search ranker and a 15T-token Large Language Model (LLM) pre-training pipeline over 96 CommonCrawl snapshots. A link farm has inflated raw PageRank on 50,000 spam domains, and a global MinHashLSH pass is stripping 40% of clean technical docs."
              prompt="Which two interventions accurately fix the link-spam vulnerability and the LLM corpus over-pruning problem?"
              options={[
                {
                  id: 'a',
                  label: 'Compute TrustRank (PPR from vetted seeds) + SpamMass to demote link farms; switch to per-dump MinHashLSH (b=14, r=8) paired with classifier quality filtering',
                  detail: 'SpamMass separates high-PageRank / low-TrustRank farms, and FineWeb showed per-dump MinHashLSH avoids over-pruning.',
                },
                {
                  id: 'b',
                  label: 'Increase PageRank alpha from 0.85 to 0.999 to eliminate link farms; replace MinHashLSH with cryptographic SHA-256 across all 96 dumps',
                  detail: 'Higher alpha worsens trap/farm amplification, and SHA-256 misses near-duplicate web boilerplate.',
                },
                {
                  id: 'c',
                  label: 'Run Kleinberg HITS globally across all 100B nodes per query; allocate 95% of crawl budget to stock tickers with highest Poisson lambda_i',
                  detail: 'HITS amplifies Tightly Knit Community link farms, and Cho & Garcia-Molina showed hyper-volatile pages waste recrawl budget.',
                },
                {
                  id: 'd',
                  label: 'Delete all dangling nodes from the web graph; store 112-hash MinHash signatures inside the live crawler RAM frontier',
                  detail: 'Deleting dangling nodes alters graph topology instead of redistributing mass, and 112-hash MinHash OOMs live crawler RAM.',
                },
              ]}
              correctId="a"
              explanation="TrustRank runs Personalized PageRank from trusted seed domains so link farms exhibit high SpamMass = (r(u) - t(u))/r(u) ≈ 1.0. For LLM corpus curation, FineWeb (NeurIPS 2024) demonstrated that per-snapshot MinHashLSH paired with quality classifiers outperforms global cross-dump MinHashLSH on downstream benchmarks while exact substring checks scrub benchmark contamination."
            />
          ),
          notes: (
            <p>
              With Chapters 1–6 complete, you span foundational Boolean/TF-IDF &amp; Cranfield evaluation, compressed
              inverted indexes, Okapi BM25 + Block-Max WAND pruning, Corpus Statistics &amp; Query Likelihood/RM3,
              SPIMI/TieredMerge &amp; distributed sharding, crawling &amp; frontier politeness, SimHash/MinHashLSH
              deduplication, and link authority &amp; TrustRank—ready for Query Understanding &amp; LambdaMART (Chapter 7),
              Hybrid HNSW + RRF + ColBERT (Chapter 8), and RAG, Chunking, ColPali &amp; Agentic Search (Chapter 9)!
            </p>
          ),
        },
      ],
    },
  ],
};
