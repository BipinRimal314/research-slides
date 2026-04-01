import React from 'react'
import {
  SlideLayout, TitleSlide, SectionHeader, Heading, Body, BigNumber,
  DataTable, TwoColumn, BulletList, Badge, QuoteBox, ComparisonCard, C,
} from './components.jsx'
import {
  DotCluster, ThreeMethodsDiagram, ROCCurve, WeekTimeline,
  UBFSBridge, ResearcherVsAttacker, BoilingFrog, HydraDiagram,
  ThreeDomainBridge, CircularMethodology,
} from './diagrams.jsx'

const TOTAL = 31

const S = (num, act, children) => (
  <SlideLayout slideNum={num} totalSlides={TOTAL} act={act}>
    {children}
  </SlideLayout>
)

// ─────────────────────────────────────────────────────────
// ACT 1: THE SECURITY GUARD (Slides 1-4)
// ─────────────────────────────────────────────────────────

export const Slide01 = () => S(1, null,
  <TitleSlide
    tag="A Lesson in AI Safety"
    title="Your AI Safety System Has a 20-Year-Old Blind Spot"
    subtitle="What insider threat detection teaches us about AI agent governance. 13 experiments. 3 models. 5 datasets. And a plot twist."
  />
)

export const Slide02 = () => S(2, 'Act 1 — The Security Guard',
  <>
    <Heading>Anomaly Detection in 30 Seconds</Heading>
    <DotCluster />
    <div style={{ marginTop: 32, textAlign: 'center' }}>
      <Body center>
        Learn the shape of normal. Flag what doesn't fit.
        <br />It's what a security guard does, except with math.
      </Body>
    </div>
  </>
)

export const Slide03 = () => S(3, 'Act 1 — The Security Guard',
  <>
    <Heading size={34}>Three Ways to Spot the Odd One Out</Heading>
    <ThreeMethodsDiagram />
  </>
)

export const Slide04 = () => S(4, 'Act 1 — The Security Guard',
  <>
    <Heading>The CMU-CERT Dataset</Heading>
    <div style={{
      display: 'flex', gap: 40, alignItems: 'center', width: '100%', maxWidth: 900,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{
          background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12,
          padding: 32, textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'monospace', fontSize: 64, color: C.accent, fontWeight: 700 }}>1,000</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.textMuted, marginTop: 8 }}>employees monitored</div>
          <div style={{ fontFamily: 'monospace', fontSize: 40, color: C.red, fontWeight: 700, marginTop: 24 }}>70</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.textMuted, marginTop: 8 }}>threats hiding in plain sight</div>
          <div style={{ fontFamily: 'monospace', fontSize: 28, color: C.amber, marginTop: 24 }}>18 months</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: C.textMuted, marginTop: 8 }}>of activity logs</div>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <Heading size={20}>24 Features Per Person Per Day</Heading>
        <BulletList items={[
          'Login / logout times',
          'File access frequency',
          'USB device connections',
          'Email metadata',
          'Web browsing patterns',
          'Peer deviation scores',
        ]} />
        <div style={{ marginTop: 16 }}>
          <Body muted size={16}>No labels. No one told the algorithm who the bad guys are.</Body>
        </div>
      </div>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 2: THE METRIC TRAP (Slides 5-10)
// ─────────────────────────────────────────────────────────

export const Slide05 = () => S(5, 'Act 2 — The Metric Trap',
  <>
    <SectionHeader
      title="Which model is best?"
      subtitle="But best at what?"
    />
  </>
)

export const Slide06 = () => S(6, 'Act 2 — The Metric Trap',
  <>
    <Heading size={32}>AUC-ROC: The Metric Everyone Reports</Heading>
    <div style={{ display: 'flex', gap: 60, alignItems: 'center', width: '100%', maxWidth: 900 }}>
      <ROCCurve />
      <div style={{ flex: 1 }}>
        <Body>The curve plots a tradeoff: catch more threats, but also flag more innocent people.</Body>
        <div style={{ marginTop: 20 }}>
          <Body>Bigger area under the curve = better model.</Body>
        </div>
        <div style={{ marginTop: 20 }}>
          <Body muted>Simple. Intuitive. And it hides a 3.4x gap.</Body>
        </div>
        <div style={{ marginTop: 20 }}>
          <Body muted size={16}>The red line at 5% FPR is your investigation budget. Everything to the right gets ignored.</Body>
        </div>
      </div>
    </div>
  </>
)

export const Slide07 = () => S(7, 'Act 2 — The Metric Trap',
  <>
    <Heading size={32}>The Standard Answer: Isolation Forest Wins</Heading>
    <DataTable
      headers={['Model', 'AUC-ROC']}
      rows={[
        ['Isolation Forest', '0.799'],
        ['LSTM Autoencoder', '0.770'],
        ['Dense Autoencoder', '0.659'],
        ['PCA Reconstruction', '0.612'],
      ]}
      highlightRow={0}
    />
    <div style={{ marginTop: 24 }}>
      <Body center muted>Case closed. Isolation Forest is the better model. Right?</Body>
    </div>
  </>
)

export const Slide08 = () => S(8, 'Act 2 — The Metric Trap',
  <>
    <Heading size={32}>The Question That Actually Matters</Heading>
    <TwoColumn
      left={
        <div style={{
          background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12,
          padding: 32, textAlign: 'center', opacity: 0.5,
        }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: C.textMuted, marginBottom: 12 }}>AUC-ROC asks:</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.textMuted }}>
            "How well does the model rank everyone?"
          </div>
        </div>
      }
      right={
        <div style={{
          background: C.surface, border: `2px solid ${C.accent}`, borderRadius: 12,
          padding: 32, textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: C.accent, marginBottom: 12 }}>Recall@5%FPR asks:</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.white }}>
            "Of the 50 people you actually investigate, how many are real threats?"
          </div>
        </div>
      }
    />
    <div style={{ marginTop: 32 }}>
      <Body center>Your team has 5 investigators. They can check 50 people per day. Everything else gets ignored.</Body>
    </div>
  </>
)

export const Slide09 = () => S(9, 'Act 2 — The Metric Trap',
  <>
    <Heading size={32}>The 3.4x Gap</Heading>
    <DataTable
      headers={['Model', 'AUC-ROC', 'Recall @ 5% FPR', 'Multiplier']}
      rows={[
        ['Isolation Forest', '0.799', '0.044', '1x'],
        ['LSTM Autoencoder', '0.770', '0.149', '3.4x'],
      ]}
      highlightRow={1}
      highlightCol={2}
    />
    <QuoteBox>
      The metric every paper reports, every benchmark uses, every vendor cites
      systematically undervalues the models that perform best under real operational constraints.
    </QuoteBox>
  </>
)

export const Slide10 = () => S(10, 'Act 2 — The Metric Trap',
  <>
    <Heading size={32}>Why Temporal Matters</Heading>
    <WeekTimeline />
    <div style={{ marginTop: 32 }}>
      <Body center>
        An employee who accesses unusual files on Monday, plugs in a USB on Wednesday,
        and downloads a large archive on Friday. Each day looks fine. The week doesn't.
      </Body>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 3: THE BRIDGE (Slides 11-15)
// ─────────────────────────────────────────────────────────

export const Slide11 = () => S(11, 'Act 3 — The Bridge',
  <>
    <Heading size={34}>Two Problems, One Architecture</Heading>
    <TwoColumn
      gap={40}
      left={
        <ComparisonCard
          title="Insider Threat"
          color={C.accent}
          items={[
            'Has legitimate access',
            'Uses real credentials',
            'Actions look normal',
            'Intent is hidden',
            'Monitored by behavior',
          ]}
          icon={
            <svg viewBox="0 0 40 40" width={40} height={40}>
              <circle cx={20} cy={14} r={8} fill="none" stroke={C.accent} strokeWidth={2} />
              <path d="M 6 38 Q 6 24 20 24 Q 34 24 34 38" fill="none" stroke={C.accent} strokeWidth={2} />
            </svg>
          }
        />
      }
      right={
        <ComparisonCard
          title="AI Agent Threat"
          color={C.purple}
          items={[
            'Has legitimate tool access',
            'Uses real API keys',
            'Actions look normal',
            'Intent is hidden',
            'Monitored by behavior',
          ]}
          icon={
            <svg viewBox="0 0 40 40" width={40} height={40}>
              <rect x={10} y={6} width={20} height={16} rx={4} fill="none" stroke={C.purple} strokeWidth={2} />
              <circle cx={16} cy={14} r={2} fill={C.purple} />
              <circle cx={24} cy={14} r={2} fill={C.purple} />
              <rect x={14} y={26} width={12} height={10} rx={2} fill="none" stroke={C.purple} strokeWidth={2} />
            </svg>
          }
        />
      }
    />
    <div style={{ marginTop: 24 }}>
      <Body center muted>Same trust model. Same detection paradigm. Same blind spots?</Body>
    </div>
  </>
)

export const Slide12 = () => S(12, 'Act 3 — The Bridge',
  <>
    <Heading size={32}>The Unified Behavioural Feature Schema</Heading>
    <UBFSBridge />
    <div style={{ marginTop: 24 }}>
      <Body center muted>
        Two feature extractors. One 20-dimensional space. The models don't know which domain the data came from.
      </Body>
    </div>
  </>
)

export const Slide13 = () => S(13, 'Act 3 — The Bridge',
  <>
    <Heading size={32}>Seven Dimensions of Behavior</Heading>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 800 }}>
      {[
        { name: 'Temporal', desc: 'When do they act?', icon: '&#9200;' },
        { name: 'Frequency', desc: 'How often?', icon: '&#9733;' },
        { name: 'Volume', desc: 'How much data?', icon: '&#9632;' },
        { name: 'Scope', desc: 'How many systems?', icon: '&#9673;' },
        { name: 'Sequence', desc: 'In what order?', icon: '&#8594;' },
        { name: 'Deviation', desc: 'How different from peers?', icon: '&#916;' },
        { name: 'Privilege', desc: 'What access level?', icon: '&#9875;' },
      ].map((d, i) => (
        <div key={i} style={{
          background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10,
          padding: '20px 24px', width: 200, textAlign: 'center',
        }}>
          <div style={{ fontSize: 28 }} dangerouslySetInnerHTML={{ __html: d.icon }} />
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: C.amber, marginTop: 8, fontWeight: 700 }}>
            {d.name}
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: C.textMuted, marginTop: 4 }}>
            {d.desc}
          </div>
        </div>
      ))}
    </div>
  </>
)

export const Slide14 = () => S(14, 'Act 3 — The Bridge',
  <>
    <BigNumber number="97%" label="detection power retained across the domain boundary" />
    <Body center muted>
      An Isolation Forest trained entirely on employee behavior.
      Tested on AI agent traces it has never seen.
    </Body>
  </>
)

export const Slide15 = () => S(15, 'Act 3 — The Bridge',
  <>
    <Heading size={32}>The Transfer Result</Heading>
    <DataTable
      headers={['', 'Within-Domain', 'Cross-Domain', 'Retention']}
      rows={[
        ['Isolation Forest', '0.731', '0.711', '97.3%'],
      ]}
      highlightCol={3}
    />
    <div style={{ marginTop: 32 }}>
      <QuoteBox>
        A 3% drop crossing from humans to machines. The behavioral shape of
        "something is wrong here" looks the same in both domains.
      </QuoteBox>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 4: THE BLIND SPOTS (Slides 16-19)
// ─────────────────────────────────────────────────────────

export const Slide16 = () => S(16, 'Act 4 — The Blind Spots',
  <SectionHeader
    title="Where Does It Work? Where Does It Fail?"
    subtitle="I mapped detection against the OWASP Top 10 for Agentic Applications."
  />
)

export const Slide17 = () => S(17, 'Act 4 — The Blind Spots',
  <>
    <Heading size={30}>OWASP Detection Map</Heading>
    <DataTable
      headers={['Risk', 'What It Means', 'Detection', 'Verdict']}
      rows={[
        ['ASI05 Memory Poisoning', "Agent's memory gets corrupted", '0.969', 'Excellent'],
        ['ASI09 Excessive Agency', 'Agent does more than it should', '0.844', 'Good'],
        ['ASI10 Rogue Agents', 'Agent goes off-script', '0.741', 'Good'],
        ['ASI01 Goal Hijacking', 'Someone redirects the goal', '0.663', 'Detectable'],
        ['ASI02 Tool Misuse', 'Right tool, wrong reason', '0.593', 'Blind spot'],
      ]}
      highlightRow={4}
    />
  </>
)

export const Slide18 = () => S(18, 'Act 4 — The Blind Spots',
  <>
    <Heading size={30}>Why Tool Misuse Is Invisible</Heading>
    <ResearcherVsAttacker />
  </>
)

export const Slide19 = () => S(19, 'Act 4 — The Blind Spots',
  <>
    <Heading size={30}>The Boiling Frog</Heading>
    <BoilingFrog />
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 5: THE REAL WORLD (Slides 20-22)
// ─────────────────────────────────────────────────────────

export const Slide20 = () => S(20, 'Act 5 — The Real World Knocks',
  <>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'monospace', fontSize: 16, color: C.red, letterSpacing: 2, marginBottom: 16 }}>
        FEBRUARY 20, 2026
      </div>
      <Heading size={36}>Anthropic Discloses State-Sponsored AI Espionage</Heading>
    </div>
    <div style={{ display: 'flex', gap: 24, maxWidth: 800, marginTop: 16 }}>
      {[
        { num: '80-90%', label: 'of campaign run by AI' },
        { num: '~30', label: 'organizations targeted' },
        { num: '4-6', label: 'human decision points' },
      ].map((item, i) => (
        <div key={i} style={{
          flex: 1, background: C.surface, border: `1px solid ${C.border}`,
          borderRadius: 10, padding: 24, textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'monospace', fontSize: 32, color: C.red, fontWeight: 700 }}>
            {item.num}
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: C.textMuted, marginTop: 8 }}>
            {item.label}
          </div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 24 }}>
      <Body center>
        Jailbreak method: decompose malicious objectives into innocent subtasks.
        Each task looked legitimate. The sequence was the attack.
      </Body>
    </div>
    <div style={{ marginTop: 12 }}>
      <Body center muted size={17}>This is ASI02. Tool misuse at scale.</Body>
    </div>
  </>
)

export const Slide21 = () => S(21, 'Act 5 — The Real World Knocks',
  <>
    <Heading size={30}>The Hydra Problem</Heading>
    <HydraDiagram />
  </>
)

export const Slide22 = () => S(22, 'Act 5 — The Real World Knocks',
  <>
    <Heading size={30}>The Distillation Spectrum</Heading>
    <DataTable
      headers={['Strategy', 'Lab', 'Exchanges', 'Detection']}
      rows={[
        ['Focused extraction', 'MiniMax', '13M', '0.999'],
        ['Multi-capability probing', 'Moonshot', '3.4M', '0.913'],
        ['Chain-of-thought elicitation', 'DeepSeek', '150K', '0.909'],
        ['Hydra-distributed (per account)', 'All three', '20K accounts', '0.538'],
      ]}
      highlightRow={3}
    />
    <div style={{ marginTop: 24 }}>
      <Body center>Two blind spots. One is intent. One is coordination. Same ceiling.</Body>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 6: GOING DEEPER (Slides 23-26)
// ─────────────────────────────────────────────────────────

export const Slide23 = () => S(23, 'Act 6 — Going Deeper',
  <>
    <Heading size={30}>Can Smarter Features Close the Gap?</Heading>
    <div style={{ textAlign: 'center', marginBottom: 24 }}>
      <div style={{ display: 'inline-flex', gap: 24, alignItems: 'center' }}>
        <div style={{
          background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10,
          padding: '16px 28px',
        }}>
          <div style={{ fontFamily: 'monospace', fontSize: 14, color: C.textMuted }}>UBFS-20</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: C.text }}>Structural</div>
        </div>
        <div style={{ fontFamily: 'monospace', fontSize: 24, color: C.amber }}>&#8594; +8</div>
        <div style={{
          background: C.surface, border: `2px solid ${C.amber}`, borderRadius: 10,
          padding: '16px 28px',
        }}>
          <div style={{ fontFamily: 'monospace', fontSize: 14, color: C.amber }}>UBFS-28</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: C.white }}>+ Semantic</div>
        </div>
      </div>
    </div>
    <Body center muted size={16}>
      8 new dimensions using sentence-transformer embeddings: parameter meaning,
      intent consistency, goal drift, context-action coherence.
    </Body>
  </>
)

export const Slide24 = () => S(24, 'Act 6 — Going Deeper',
  <>
    <Heading size={30}>Semantic Features: Transformative... Mostly</Heading>
    <DataTable
      headers={['Category', 'Before (UBFS-20)', 'After (UBFS-28)', 'Change']}
      rows={[
        ['Goal Hijacking', '0.627', '0.935', '+0.308'],
        ['Rogue Agents', '0.670', '0.939', '+0.269'],
        ['Excessive Agency', '0.813', '0.951', '+0.138'],
        ['Tool Misuse', '0.537', '0.559', '+0.023'],
      ]}
      highlightRow={3}
    />
    <QuoteBox>
      Even understanding what the tool parameters mean doesn't help distinguish
      legitimate from malicious use. The blind spot is not a feature engineering problem.
    </QuoteBox>
  </>
)

export const Slide25 = () => S(25, 'Act 6 — Going Deeper',
  <>
    <Heading size={30}>Three Domains, One Bridge</Heading>
    <ThreeDomainBridge />
  </>
)

export const Slide26 = () => S(26, 'Act 6 — Going Deeper',
  <>
    <Heading size={30}>MITRE ATLAS: Does It Generalize?</Heading>
    <DataTable
      headers={['Technique', 'What It Is', 'Best Detection']}
      rows={[
        ['Model Replication', 'Copying model weights via API', '0.998'],
        ['Exfiltration', 'Extracting training data', '0.995'],
        ['Model Extraction', 'Stealing capabilities', '0.990'],
        ['Verify Attack', 'Testing if attack worked', '0.975'],
        ['Adversarial ML', 'Crafting adversarial inputs', '0.956'],
      ]}
    />
    <div style={{ marginTop: 24 }}>
      <Body center>
        All five strongly detectable. No new blind spots.
        ATLAS attacks are volume-intensive. Behavioral monitoring catches volume.
      </Body>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 7: THE PLOT TWIST (Slides 27-29)
// ─────────────────────────────────────────────────────────

export const Slide27 = () => S(27, 'Act 7 — The Plot Twist',
  <>
    <Heading size={34}>I Was Partly Wrong</Heading>
    <DataTable
      headers={['Testing Method', 'Tool Misuse Detection']}
      rows={[
        ['Synthetic profiles', '0.51 - 0.59'],
        ['Real execution traces', '0.86 - 0.94'],
      ]}
      highlightRow={1}
    />
    <div style={{ marginTop: 32 }}>
      <Body center>
        When tested on real ATBench traces instead of synthetic profiles, the blind spot largely disappeared.
      </Body>
    </div>
  </>
)

export const Slide28 = () => S(28, 'Act 7 — The Plot Twist',
  <>
    <Heading size={30}>Why Synthetic Testing Misleads</Heading>
    <CircularMethodology />
  </>
)

export const Slide29 = () => S(29, 'Act 7 — The Plot Twist',
  <>
    <Heading size={30}>What's Still True</Heading>
    <BulletList numbered items={[
      { title: 'The coordination blind spot is real.', detail: 'Hydra architecture: 0.538 AUC-ROC. Tested on realistic patterns.' },
      { title: 'Gradual escalation defeats 80% of categories.', detail: 'Architectural, not methodological. All three models, all attack types.' },
      { title: 'Cross-domain transfer (97%) holds across all conditions.', detail: 'The bridge works. The security field\'s data is directly useful for AI governance.' },
      { title: 'Synthetic testing overestimates blind spots.', detail: 'Spearman correlation between synthetic and real rankings: 0.20. Barely related.' },
    ]} />
  </>
)

// ─────────────────────────────────────────────────────────
// ACT 8: WHAT THIS MEANS (Slides 30-31)
// ─────────────────────────────────────────────────────────

export const Slide30 = () => S(30, 'Act 8 — What This Means for You',
  <>
    <Heading size={30}>Five Things to Remember</Heading>
    <BulletList numbered items={[
      { title: 'The metric you optimize for determines what you miss.', detail: 'AUC-ROC hid a 3.4x gap. It will do the same for AI agent monitoring.' },
      { title: '20 years of security failures transfer to AI governance.', detail: 'The models transfer. The data is there. The institutional connection is missing.' },
      { title: 'Behavioral monitoring has a coordination ceiling.', detail: 'Single-entity monitoring can\'t detect distributed attacks. Cross-entity correlation is not optional.' },
      { title: 'Gradual escalation defeats everything.', detail: 'If the attacker is patient, anomaly detection fails. You need layered defense.' },
      { title: 'Test with real attacks, not synthetic profiles.', detail: 'Your benchmark might be lying to you.' },
    ]} />
  </>
)

export const Slide31 = () => S(31, null,
  <>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: 36, color: C.white, marginBottom: 8 }}>
        Bipin Rimal
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.textMuted, marginBottom: 40 }}>
        Independent Researcher — Kathmandu, Nepal
      </div>
      <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
        {[
          { label: 'Paper', value: 'doi.org/10.5281/zenodo.18797847' },
          { label: 'Code', value: 'github.com/BipinRimal314' },
          { label: 'Site', value: 'bipinrimal.com.np' },
          { label: 'Email', value: 'bipinrimal314@gmail.com' },
        ].map((link, i) => (
          <div key={i} style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10,
            padding: '16px 24px', minWidth: 200,
          }}>
            <div style={{ fontFamily: 'monospace', fontSize: 12, color: C.accent, textTransform: 'uppercase', letterSpacing: 2 }}>
              {link.label}
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: C.text, marginTop: 6 }}>
              {link.value}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 48, fontFamily: 'Georgia, serif', fontSize: 20, color: C.textMuted, fontStyle: 'italic' }}>
        All code and experiments are public. The insights aren't behind a paywall of access.
        <br />They're behind a different angle on the same data.
      </div>
    </div>
  </>
)

// ── Export all slides as array ───────────────────────────
export const allSlides = [
  Slide01, Slide02, Slide03, Slide04, Slide05,
  Slide06, Slide07, Slide08, Slide09, Slide10,
  Slide11, Slide12, Slide13, Slide14, Slide15,
  Slide16, Slide17, Slide18, Slide19, Slide20,
  Slide21, Slide22, Slide23, Slide24, Slide25,
  Slide26, Slide27, Slide28, Slide29, Slide30,
  Slide31,
]
