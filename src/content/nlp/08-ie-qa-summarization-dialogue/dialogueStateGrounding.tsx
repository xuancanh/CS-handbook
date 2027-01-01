import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function GroundingLadderSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Task-oriented dialogue pipeline and Clark and Brennan conversational grounding loop"
    >
      <defs>
        <marker id="dstArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Task-Oriented Dialogue Architecture: Belief State Tracking (DST) + Grounding Policy
      </text>

      {[
        { x: 28, w: 170, title: '1. User Turn u_t', sub: '"Actually make it', sub2: 'near the station"', tone: 'accent' },
        { x: 224, w: 186, title: '2. DST Belief Update', sub: 'B_t = Update(B_{t-1}, u_t)', sub2: 'Resolves "it" & overwrites', tone: 'purple' },
        { x: 436, w: 174, title: '3. Dialogue Policy π', sub: 'Low slot confidence?', sub2: 'Clarify vs. Execute API', tone: 'warn' },
        { x: 636, w: 156, title: '4. Grounded NLG', sub: '"Searching hotels', sub2: 'near Union Stn..."', tone: 'ok' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="56" width={b.w} height="74" rx="8" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y="76" textAnchor="middle" fontSize="9.3" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="95" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.sub}
          </text>
          <text x={b.x + b.w / 2} y="111" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
            {b.sub2}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w}
              y1="93"
              x2={b.x + b.w + 24}
              y2="93"
              stroke="var(--accent)"
              strokeWidth="1.6"
              markerEnd="url(#dstArr)"
            />
          )}
        </g>
      ))}

      <rect x="28" y="146" width="764" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="164" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Clark &amp; Brennan Conversational Grounding Invariant:
      </text>
      <text x="410" y="180" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Every critical slot update needs mutual belief evidence (explicit confirmation, implicit echo, or clarification request) before side-effecting tool calls!
      </text>
    </svg>
  );
}

export const dialogueStateGroundingTopic: Topic = {
  id: 'dialogue-state-grounding',
  number: '8.4',
  title: 'Task-Oriented Dialogue State Tracking & Conversational Grounding',
  summary:
    'Maintain structured multi-turn belief states across user corrections, ellipsis, and domain switches while grounding shared understanding.',
  status: 'ready',
  sections: [
    {
      id: 'dst-belief-state-and-grounding',
      number: '8.4.1',
      title: 'Belief State Updates, Schema-Guided DST & Grounding Acts',
      depth: 'internals',
      summary:
        'Track (domain, slot, value) belief states cleanly across multi-turn dialogue, handle ontology vs. open-vocab slots, and apply Clark–Brennan grounding.',
      prerequisites: ['Section 8.1 (IE Slots) & Chapter 4 (Coreference)'],
      terms: [
        'dialogue state tracking',
        'belief state',
        'joint goal accuracy',
        'Schema-Guided Dialogue',
        'conversational grounding',
        'ellipsis',
      ],
      slides: [
        {
          id: 'dst-vocab-primer',
          title: 'Why Multi-Turn Conversations Need Explicit Belief State Tracking',
          subtitle: 'Stateless single-turn intent classification breaks immediately when users revise, refer back, or omit words.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Dialogue State Tracking (DST) maintains a cumulative, revisable (domain, slot, value) representation of user goals across turns — evaluated strictly by Joint Goal Accuracy (JGA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A user says Turn 1:{' '}
                <em>&quot;Book a train to Boston on Friday.&quot;</em> Turn 2:{' '}
                <em>&quot;Actually, make it Saturday, and find a cheap hotel there too.&quot;</em> A single-turn NLU
                model forgets <code>destination=Boston</code> on Turn 2, misses that <code>&quot;there&quot;</code>{' '}
                corefers to Boston, and fails to overwrite <code>Friday → Saturday</code>!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Dialogue State Tracking (DST) Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Belief State <MathFormula tex="B_t" />:</strong> Cumulative map of active{' '}
                        <code>(domain, slot) → value</code> constraints up to turn <MathFormula tex="t" />.
                      </li>
                      <li>
                        <strong>Ontology vs. Open-Vocab DST:</strong> Pick from a closed enum (<code>price=cheap</code>)
                        vs. copy/generate arbitrary spans (<code>restaurant_name=&quot;Le Coq&quot;</code>).
                      </li>
                      <li>
                        <strong>Joint Goal Accuracy (JGA):</strong> Exact-match rate where <em>every single slot</em> in{' '}
                        <MathFormula tex="B_t" /> matches ground truth—one wrong or stale slot fails the whole turn!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Linguistic Phenomena &amp; Grounding
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Ellipsis &amp; Anaphora:</strong> Omitted verbs/nouns (<em>&quot;How about 7pm?&quot;</em>)
                        or cross-domain pronouns (<em>&quot;near it&quot;</em>).
                      </li>
                      <li>
                        <strong>Schema-Guided Dialogue (SGD):</strong> Conditioning DST on natural-language slot
                        descriptions so new APIs work zero-shot without retraining.
                      </li>
                      <li>
                        <strong>Conversational Grounding (Clark &amp; Brennan):</strong> Establishing <em>common ground</em>{' '}
                        via explicit confirmation, implicit echo, or clarification when ASR/NLU confidence is low.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how unforgiving <strong>Joint Goal Accuracy (JGA)</strong> is: if a dialogue has 6 active slots and
              per-slot accuracy is 95%, JGA is <MathFormula tex="0.95^6 \approx 73.5\%" />! And because errors
              accumulate over turns (a forgotten deletion in Turn 2 lingers in Turn 3, 4, 5), DST models must learn
              both <code>UPDATE</code> and <code>DELETE / DONTCARE</code> operations cleanly.
            </p>
          ),
        },
        {
          id: 'dst-grounding-diagram',
          title: 'Dialogue Loop: Belief State Update & Grounding Policy',
          subtitle: 'Connecting turn-level understanding, cumulative state memory, and safe API execution.',
          tag: 'Architecture Diagram',
          visual: <GroundingLadderSvg />,
          notes: (
            <p>
              Look at Step 3 (<strong>Dialogue Policy</strong>): in Clark &amp; Brennan&apos;s theory of conversational
              grounding, speakers continuously signal whether they understood each other. High-stakes slots (like
              canceling a flight or transferring funds) demand <em>explicit confirmation</em> before tool execution,
              whereas low-stakes preferences (like <code>price=cheap</code>) use <em>implicit grounding</em> (echoing{' '}
              <em>&quot;Searching cheap hotels near Union Station...&quot;</em> so the user can correct misunderstandings
              immediately).
            </p>
          ),
        },
        {
          id: 'dst-worked-state-trace',
          title: 'Worked Multi-Turn Trace: Belief State Evolution Across Revisions',
          subtitle: 'Step through a 4-turn MultiWOZ-style travel booking with slot carry-over, overwrite, and ellipsis.',
          tag: 'Worked Trace',
          visual: (
            <StateTrace
              title="Multi-Turn Dialogue Belief State B_t"
              columns={['Domain.Slot', 'Current Value', 'Turn Transition']}
              steps={[
                {
                  label: 'Turn 1: Initial Request',
                  summary: 'User: "I need a train to Boston leaving Friday."',
                  status: 'normal',
                  state: {
                    'train.destination': 'Boston',
                    'train.day': 'Friday',
                    'hotel.area': '(unset)',
                    'hotel.price': '(unset)',
                    grounding_act: 'implicit_echo',
                  },
                },
                {
                  label: 'Turn 2: Slot Revision + Carry-Over',
                  summary: 'User: "Wait, make it Saturday instead — and find a cheap hotel there too."',
                  status: 'ok',
                  state: {
                    'train.destination': 'Boston',
                    'train.day': 'Saturday',
                    'hotel.area': 'Boston',
                    'hotel.price': 'cheap',
                    grounding_act: 'carry_over + overwrite',
                  },
                },
                {
                  label: 'Turn 3: Ambiguous Ellipsis Fault',
                  summary: 'User: "Actually, skip price — any area near Cambridge works." (Faulty delta-DST forgets to clear hotel.price!)',
                  status: 'fault',
                  state: {
                    'train.destination': 'Boston',
                    'train.day': 'Saturday',
                    'hotel.area': 'Cambridge',
                    'hotel.price': 'cheap (STALE!)',
                    grounding_act: 'clarify_conflict',
                  },
                },
                {
                  label: 'Turn 4: Grounded Repair (DONTCARE)',
                  summary: 'Fixed DST sets hotel.price = dontcare and system confirms Cambridge + Saturday.',
                  status: 'ok',
                  state: {
                    'train.destination': 'Boston',
                    'train.day': 'Saturday',
                    'hotel.area': 'Cambridge',
                    'hotel.price': 'dontcare',
                    grounding_act: 'explicit_confirm',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 3 highlights one of the most common production bugs in LLM-based tool-calling agents: <strong>stale
              slot carryover</strong>. When a user says <em>&quot;skip price&quot;</em> or <em>&quot;any price is
              fine&quot;</em>, an incremental JSON-patch DST that only adds/updates keys forgets to emit{' '}
              <code>hotel.price = dontcare</code>, silently filtering out all mid-range hotels!
            </p>
          ),
        },
        {
          id: 'dst-production-and-check',
          title: 'Production DST Triage & Retrieval Check',
          subtitle: 'Balancing schema-guided zero-shot generalization, JGA tracking, and confirmation latency.',
          tag: 'Production & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Callout kind="invariant" title="Don't Rely on Implicit Carry-Over Alone">
                  In multi-turn LLM agents, either re-synthesize the full active belief object from conversation history
                  or enforce explicit <code>SET / CLEAR / DONTCARE</code> state operations—and echo critical constraints
                  back to the user before firing external mutations.
                </Callout>
                <Callout kind="research" title="Schema-Guided Dialogue (SGD) & Tool Schemas">
                  Modern function-calling agents generalize classic SGD: passing typed schema descriptions + enums for
                  every tool parameter lets one backbone track slots across unseen APIs, though multi-turn JGA still
                  drops steeply when users switch domains mid-sentence.
                </Callout>
              </div>

              <CheckQuestion
                scenario='In Turn 1, the user books a restaurant for "4 people at 7pm". In Turn 2, the user says: "Actually make it 6, and never mind the Italian place — find Mexican instead." After Turn 2, a DST model outputs {people: "6", time: "7pm", cuisine: "Italian"}.'
                prompt="What is the Turn 2 Joint Goal Accuracy (JGA) and Slot Accuracy (out of 3 gold slots: people=6, time=7pm, cuisine=Mexican)?"
                options={[
                  {
                    id: 'a',
                    label: 'JGA = 100%, Slot Accuracy = 66.7%',
                    detail: 'Partial match counts as full turn pass',
                  },
                  {
                    id: 'b',
                    label: 'JGA = 66.7%, Slot Accuracy = 66.7%',
                    detail: 'JGA averages per-slot accuracy',
                  },
                  {
                    id: 'c',
                    label: 'JGA = 33.3%, Slot Accuracy = 66.7%',
                    detail: '1 of 3 turns fails',
                  },
                  {
                    id: 'd',
                    label: 'JGA = 0%, Slot Accuracy = 66.7% (2/3 slots right, but 1 wrong slot fails the entire turn under JGA)',
                    detail: 'JGA is strict all-or-nothing exact match over the full belief state',
                  },
                ]}
                correctId="d"
                explanation="Joint Goal Accuracy (JGA) requires EVERY slot in the turn's belief state to match ground truth simultaneously. Getting 2 out of 3 slots right yields 66.7% Slot Accuracy, but 0% JGA for that turn."
              />
            </div>
          ),
          notes: (
            <p>
              That concludes Chapter 8! We traced how unstructured text becomes typed triples and events (8.1), how QA
              extracts spans or compiles questions into KG/SQL schemas (8.2), why NLI entailment beats ROUGE/BERTScore
              on factuality (8.3), and how DST keeps multi-turn belief states consistent (8.4).
            </p>
          ),
        },
      ],
    },
  ],
};
