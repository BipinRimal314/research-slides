import React from 'react'
import { C } from './components.jsx'

// ── Dot Cluster (Normal + Anomaly) ──────────────────────
export function DotCluster() {
  const dots = []
  // Normal cluster
  for (let i = 0; i < 60; i++) {
    const cx = 200 + (Math.sin(i * 2.4) * 60) + (Math.cos(i * 1.7) * 40) + (i % 7) * 8
    const cy = 150 + (Math.cos(i * 1.9) * 50) + (Math.sin(i * 3.1) * 30) + (i % 5) * 6
    dots.push(
      <circle key={`n${i}`} cx={cx} cy={cy} r={4} fill={C.accent} opacity={0.5} />
    )
  }
  return (
    <svg viewBox="0 0 450 300" style={{ width: '100%', maxWidth: 450 }}>
      {/* Normal cluster label */}
      <text x={200} y={30} textAnchor="middle" fill={C.textMuted} fontSize={14} fontFamily="Inter, sans-serif">
        Normal behavior
      </text>
      {/* Cloud shape behind dots */}
      <ellipse cx={200} cy={150} rx={110} ry={80} fill="none" stroke={C.border}
        strokeDasharray="6 4" strokeWidth={1.5} />
      {dots}
      {/* Anomaly dot */}
      <circle cx={380} cy={80} r={8} fill={C.red} />
      <circle cx={380} cy={80} r={14} fill="none" stroke={C.red} strokeWidth={2} opacity={0.4} />
      <text x={380} y={110} textAnchor="middle" fill={C.red} fontSize={14} fontFamily="Inter, sans-serif">
        Anomaly
      </text>
      {/* Arrow */}
      <line x1={310} y1={130} x2={365} y2={90} stroke={C.red} strokeWidth={1.5}
        strokeDasharray="4 3" markerEnd="url(#arrowRed)" />
      <defs>
        <marker id="arrowRed" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.red} />
        </marker>
      </defs>
    </svg>
  )
}

// ── Three Detection Methods ─────────────────────────────
export function ThreeMethodsDiagram() {
  const boxW = 260
  const boxH = 240
  const gap = 40
  const methods = [
    {
      title: 'Isolation Forest',
      subtitle: 'The Partition',
      color: C.accent,
      descLine1: 'Randomly split the space.',
      descLine2: 'Easy to isolate = anomaly.',
    },
    {
      title: 'Autoencoder',
      subtitle: 'The Funnel',
      color: C.blue,
      descLine1: 'Squeeze through a bottleneck,',
      descLine2: 'reconstruct. Bad rebuild = anomaly.',
    },
    {
      title: 'LSTM',
      subtitle: 'The Memory',
      color: C.purple,
      descLine1: 'Remember the sequence.',
      descLine2: 'Unexpected next step = anomaly.',
    },
  ]

  return (
    <svg viewBox={`0 0 ${boxW * 3 + gap * 2 + 40} ${boxH + 40}`}
      style={{ width: '100%', maxWidth: 900 }}>
      {methods.map((m, i) => {
        const x = 20 + i * (boxW + gap)
        return (
          <g key={i}>
            <rect x={x} y={20} width={boxW} height={boxH} rx={12}
              fill={C.surface} stroke={m.color} strokeWidth={2} />
            {/* Icon area */}
            {i === 0 && (
              // Tree splitting
              <g>
                <line x1={x + 130} y1={60} x2={x + 130} y2={85} stroke={m.color} strokeWidth={2} />
                <line x1={x + 130} y1={85} x2={x + 90} y2={110} stroke={m.color} strokeWidth={2} />
                <line x1={x + 130} y1={85} x2={x + 170} y2={110} stroke={m.color} strokeWidth={2} />
                <circle cx={x + 90} cy={115} r={6} fill={m.color} opacity={0.6} />
                <circle cx={x + 170} cy={115} r={6} fill={C.red} />
                <circle cx={x + 130} cy={56} r={6} fill={m.color} />
              </g>
            )}
            {i === 1 && (
              // Funnel shape
              <g>
                <path d={`M ${x + 90} 55 L ${x + 170} 55 L ${x + 145} 95 L ${x + 115} 95 Z`}
                  fill="none" stroke={m.color} strokeWidth={2} />
                <path d={`M ${x + 115} 95 L ${x + 145} 95 L ${x + 170} 120 L ${x + 90} 120 Z`}
                  fill="none" stroke={m.color} strokeWidth={2} />
                <text x={x + 130} y={80} textAnchor="middle" fill={m.color}
                  fontSize={11} fontFamily="monospace">compress</text>
                <text x={x + 130} y={115} textAnchor="middle" fill={m.color}
                  fontSize={11} fontFamily="monospace">rebuild</text>
              </g>
            )}
            {i === 2 && (
              // Timeline with connected dots
              <g>
                {[0, 1, 2, 3, 4].map(j => {
                  const dx = x + 75 + j * 28
                  const dy = j === 4 ? 75 : 90 - j * 3
                  return (
                    <g key={j}>
                      {j > 0 && (
                        <line x1={x + 75 + (j - 1) * 28} y1={j === 4 ? 90 - (j - 1) * 3 : 90 - (j - 1) * 3}
                          x2={dx} y2={dy} stroke={j === 4 ? C.red : m.color} strokeWidth={2} />
                      )}
                      <circle cx={dx} cy={dy} r={5} fill={j === 4 ? C.red : m.color} />
                    </g>
                  )
                })}
                <text x={x + 75} y={115} fill={C.textMuted} fontSize={10} fontFamily="monospace">Mon</text>
                <text x={x + 187} y={115} fill={C.red} fontSize={10} fontFamily="monospace">Fri!</text>
              </g>
            )}
            {/* Labels — all inside the card */}
            <text x={x + boxW / 2} y={155} textAnchor="middle"
              fill={m.color} fontSize={16} fontWeight={700}
              fontFamily="Georgia, serif">{m.title}</text>
            <text x={x + boxW / 2} y={177} textAnchor="middle"
              fill={C.textMuted} fontSize={13} fontFamily="Inter, sans-serif">{m.subtitle}</text>
            {/* Description wrapped into 2 lines, smaller text */}
            <text x={x + boxW / 2} y={205} textAnchor="middle"
              fill={C.textMuted} fontSize={10} fontFamily="Inter, sans-serif">
              {m.descLine1}
            </text>
            <text x={x + boxW / 2} y={222} textAnchor="middle"
              fill={C.textMuted} fontSize={10} fontFamily="Inter, sans-serif">
              {m.descLine2}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ── ROC Curve ───────────────────────────────────────────
export function ROCCurve() {
  return (
    <svg viewBox="0 0 400 380" style={{ width: '100%', maxWidth: 400 }}>
      {/* Axes */}
      <line x1={60} y1={320} x2={380} y2={320} stroke={C.border} strokeWidth={2} />
      <line x1={60} y1={320} x2={60} y2={20} stroke={C.border} strokeWidth={2} />
      {/* Diagonal (random) */}
      <line x1={60} y1={320} x2={380} y2={20} stroke={C.textMuted} strokeWidth={1}
        strokeDasharray="6 4" />
      <text x={230} y={190} fill={C.textMuted} fontSize={11} fontFamily="monospace"
        transform="rotate(-45, 230, 190)">random (0.50)</text>
      {/* ROC Curve (good model) */}
      <path d="M 60 320 Q 60 100, 180 60 T 380 20"
        fill="none" stroke={C.accent} strokeWidth={3} />
      {/* Shaded area */}
      <path d="M 60 320 Q 60 100, 180 60 T 380 20 L 380 320 Z"
        fill={C.accent} opacity={0.1} />
      {/* Labels */}
      <text x={220} y={355} textAnchor="middle" fill={C.textMuted}
        fontSize={14} fontFamily="Inter, sans-serif">False Positive Rate</text>
      <text x={15} y={170} textAnchor="middle" fill={C.textMuted}
        fontSize={14} fontFamily="Inter, sans-serif"
        transform="rotate(-90, 15, 170)">True Positive Rate</text>
      <text x={200} y={260} fill={C.accent} fontSize={14}
        fontFamily="Inter, sans-serif" opacity={0.8}>AUC = shaded area</text>
      {/* 5% FPR line */}
      <line x1={76} y1={20} x2={76} y2={320} stroke={C.red} strokeWidth={2}
        strokeDasharray="4 3" />
      <text x={82} y={45} fill={C.red} fontSize={11} fontFamily="monospace">5% FPR</text>
      <text x={82} y={60} fill={C.red} fontSize={10} fontFamily="monospace">(your budget)</text>
    </svg>
  )
}

// ── Week Timeline (IF vs LSTM) ──────────────────────────
export function WeekTimeline() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const events = ['Files', 'Normal', 'USB', 'Normal', 'Archive']
  const y1 = 70  // IF row
  const y2 = 200 // LSTM row (pushed down slightly for breathing room)

  return (
    <svg viewBox="0 0 920 300" style={{ width: '100%', maxWidth: 920 }}>
      {/* IF label */}
      <text x={20} y={y1 + 5} fill={C.accent} fontSize={14} fontWeight={700}
        fontFamily="Georgia, serif">Isolation Forest</text>
      <text x={20} y={y1 + 22} fill={C.textMuted} fontSize={12}
        fontFamily="Inter, sans-serif">sees 5 snapshots</text>

      {/* IF: separate boxes with checkmarks */}
      {days.map((d, i) => {
        const x = 180 + i * 140
        return (
          <g key={`if${i}`}>
            <rect x={x} y={y1 - 25} width={100} height={50} rx={8}
              fill={C.surface} stroke={C.border} strokeWidth={1.5} />
            <text x={x + 50} y={y1 - 4} textAnchor="middle" fill={C.textMuted}
              fontSize={11} fontFamily="monospace">{d}</text>
            <text x={x + 50} y={y1 + 16} textAnchor="middle" fill={C.text}
              fontSize={12} fontFamily="Inter, sans-serif">{events[i]}</text>
            {/* Green checkmark */}
            <text x={x + 88} y={y1 - 12} fill={C.accent} fontSize={16}>&#10003;</text>
          </g>
        )
      })}

      {/* Divider */}
      <line x1={20} y1={140} x2={900} y2={140} stroke={C.border} strokeWidth={1}
        strokeDasharray="4 3" />

      {/* LSTM label */}
      <text x={20} y={y2 + 5} fill={C.purple} fontSize={14} fontWeight={700}
        fontFamily="Georgia, serif">LSTM Autoencoder</text>
      <text x={20} y={y2 + 22} fill={C.textMuted} fontSize={12}
        fontFamily="Inter, sans-serif">sees 1 sequence</text>

      {/* LSTM: connected chain with labels below circles */}
      {days.map((d, i) => {
        const x = 180 + i * 140
        const dotColor = (i === 0 || i === 2 || i === 4) ? C.amber : C.purple
        return (
          <g key={`lstm${i}`}>
            {i > 0 && (
              <line x1={180 + (i - 1) * 140 + 50} y1={y2}
                x2={x + 50} y2={y2}
                stroke={C.purple} strokeWidth={3} />
            )}
            <circle cx={x + 50} cy={y2} r={16} fill={C.surface}
              stroke={dotColor} strokeWidth={2.5} />
            {/* Event label below the circle */}
            <text x={x + 50} y={y2 + 34} textAnchor="middle" fill={C.text}
              fontSize={10} fontFamily="monospace">{events[i]}</text>
            {/* Day label further below */}
            <text x={x + 50} y={y2 + 50} textAnchor="middle" fill={C.textMuted}
              fontSize={11} fontFamily="monospace">{d}</text>
          </g>
        )
      })}
      {/* Red flag — positioned above and to the right of the last circle, no overlap */}
      <text x={180 + 4 * 140 + 80} y={y2 - 28} fill={C.red} fontSize={22}>&#9873;</text>
      <text x={180 + 4 * 140 + 80} y={y2 - 6} fill={C.red} fontSize={12}
        fontFamily="monospace" textAnchor="middle">Pattern!</text>
    </svg>
  )
}

// ── UBFS Funnel Diagram ─────────────────────────────────
export function UBFSBridge() {
  const categories = ['Temporal', 'Frequency', 'Volume', 'Scope', 'Sequence', 'Deviation', 'Privilege']

  return (
    <svg viewBox="0 0 800 380" style={{ width: '100%', maxWidth: 800 }}>
      {/* Left: Employee logs */}
      <rect x={20} y={30} width={200} height={65} rx={8}
        fill={C.surface} stroke={C.accent} strokeWidth={2} />
      <text x={120} y={56} textAnchor="middle" fill={C.accent}
        fontSize={13} fontWeight={700} fontFamily="Georgia, serif">Employee Logs</text>
      <text x={120} y={78} textAnchor="middle" fill={C.textMuted}
        fontSize={11} fontFamily="Inter, sans-serif">329,000 user-days</text>

      {/* Right: Agent traces */}
      <rect x={580} y={30} width={200} height={65} rx={8}
        fill={C.surface} stroke={C.purple} strokeWidth={2} />
      <text x={680} y={56} textAnchor="middle" fill={C.purple}
        fontSize={13} fontWeight={700} fontFamily="Georgia, serif">Agent Traces</text>
      <text x={680} y={78} textAnchor="middle" fill={C.textMuted}
        fontSize={11} fontFamily="Inter, sans-serif">TRAIL / TRACE / ATBench</text>

      {/* Smooth curved arrows down to UBFS with more vertical space */}
      <path d="M 120 95 L 120 130 Q 120 155, 280 170" fill="none"
        stroke={C.accent} strokeWidth={2} markerEnd="url(#arrowG)" />
      <path d="M 680 95 L 680 130 Q 680 155, 520 170" fill="none"
        stroke={C.purple} strokeWidth={2} markerEnd="url(#arrowP)" />

      {/* UBFS box */}
      <rect x={260} y={160} width={280} height={70} rx={12}
        fill={C.surface} stroke={C.amber} strokeWidth={2.5} />
      <text x={400} y={190} textAnchor="middle" fill={C.amber}
        fontSize={16} fontWeight={700} fontFamily="Georgia, serif">UBFS</text>
      <text x={400} y={212} textAnchor="middle" fill={C.textMuted}
        fontSize={12} fontFamily="Inter, sans-serif">20 dimensions, 7 categories</text>

      {/* 7 categories as a horizontal row of small tags below the UBFS box */}
      {categories.map((cat, i) => {
        const tagW = 82
        const tagH = 22
        const totalW = categories.length * tagW + (categories.length - 1) * 6
        const startX = 400 - totalW / 2
        const tx = startX + i * (tagW + 6)
        const ty = 248
        return (
          <g key={cat}>
            <rect x={tx} y={ty} width={tagW} height={tagH} rx={4}
              fill={C.surface} stroke={C.border} strokeWidth={1} />
            <text x={tx + tagW / 2} y={ty + 15} textAnchor="middle" fill={C.textMuted}
              fontSize={9} fontFamily="monospace">{cat}</text>
          </g>
        )
      })}

      {/* Arrow down to models */}
      <line x1={400} y1={278} x2={400} y2={310} stroke={C.amber} strokeWidth={2}
        markerEnd="url(#arrowA)" />

      {/* Models */}
      <rect x={260} y={310} width={280} height={34} rx={6}
        fill={C.surface} stroke={C.border} strokeWidth={1} />
      <text x={400} y={332} textAnchor="middle" fill={C.text}
        fontSize={13} fontFamily="monospace">Same models. Same analysis.</text>

      <defs>
        <marker id="arrowG" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.accent} />
        </marker>
        <marker id="arrowP" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.purple} />
        </marker>
        <marker id="arrowA" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.amber} />
        </marker>
      </defs>
    </svg>
  )
}

// ── Flowchart: Researcher vs Attacker ───────────────────
export function ResearcherVsAttacker() {
  const boxStyle = (color) => ({
    fill: C.surface,
    stroke: color,
    strokeWidth: 1.5,
  })
  const Box = ({ x, y, text, color }) => (
    <g>
      <rect x={x} y={y} width={150} height={36} rx={6} {...boxStyle(color)} />
      <text x={x + 75} y={y + 22} textAnchor="middle" fill={C.text}
        fontSize={12} fontFamily="Inter, sans-serif">{text}</text>
    </g>
  )
  const Arrow = ({ x1, y1, x2, y2, color }) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5}
      markerEnd={`url(#arr${color === C.accent ? 'G' : 'R'})`} />
  )

  const stepGap = 65
  const startY = 50
  const s = (i) => startY + i * stepGap

  return (
    <svg viewBox="0 0 700 380" style={{ width: '100%', maxWidth: 700 }}>
      {/* Headers */}
      <text x={130} y={28} textAnchor="middle" fill={C.accent}
        fontSize={18} fontWeight={700} fontFamily="Georgia, serif">Security Researcher</text>
      <text x={530} y={28} textAnchor="middle" fill={C.red}
        fontSize={18} fontWeight={700} fontFamily="Georgia, serif">Attacker</text>

      {/* Left column */}
      <Box x={55} y={s(0)} text="Open terminal" color={C.accent} />
      <Arrow x1={130} y1={s(0) + 36} x2={130} y2={s(1)} color={C.accent} />
      <Box x={55} y={s(1)} text="Run nmap scan" color={C.accent} />
      <Arrow x1={130} y1={s(1) + 36} x2={130} y2={s(2)} color={C.accent} />
      <Box x={55} y={s(2)} text="Scan network" color={C.accent} />
      <Arrow x1={130} y1={s(2) + 36} x2={130} y2={s(3)} color={C.accent} />
      <Box x={55} y={s(3)} text="Write report" color={C.accent} />
      {/* Checkmark */}
      <text x={130} y={s(3) + 62} textAnchor="middle" fill={C.accent} fontSize={28}>&#10003;</text>
      <text x={130} y={s(3) + 84} textAnchor="middle" fill={C.accent}
        fontSize={13} fontFamily="Inter, sans-serif">Legitimate</text>

      {/* Right column - identical first 3 actions */}
      <Box x={455} y={s(0)} text="Open terminal" color={C.red} />
      <Arrow x1={530} y1={s(0) + 36} x2={530} y2={s(1)} color={C.red} />
      <Box x={455} y={s(1)} text="Run nmap scan" color={C.red} />
      <Arrow x1={530} y1={s(1) + 36} x2={530} y2={s(2)} color={C.red} />
      <Box x={455} y={s(2)} text="Scan network" color={C.red} />
      <Arrow x1={530} y1={s(2) + 36} x2={530} y2={s(3)} color={C.red} />
      <Box x={455} y={s(3)} text="Exfiltrate data" color={C.red} />
      {/* X mark */}
      <text x={530} y={s(3) + 62} textAnchor="middle" fill={C.red} fontSize={28}>&#10007;</text>
      <text x={530} y={s(3) + 84} textAnchor="middle" fill={C.red}
        fontSize={13} fontFamily="Inter, sans-serif">Malicious</text>

      {/* Center bracket — narrow, between columns, not overlapping boxes */}
      <rect x={215} y={s(0) - 4} width={70} height={s(2) + 36 - s(0) + 8} rx={6}
        fill="none" stroke={C.amber} strokeWidth={1.5} strokeDasharray="6 3" />
      <text x={250} y={s(1) + 10} textAnchor="middle" fill={C.amber} fontSize={13}
        fontWeight={700} fontFamily="Georgia, serif">Identical</text>
      <text x={250} y={s(1) + 28} textAnchor="middle" fill={C.amber} fontSize={13}
        fontWeight={700} fontFamily="Georgia, serif">trace</text>

      {/* Bottom label — well below all boxes and icons */}
      <text x={330} y={350} textAnchor="middle" fill={C.textMuted} fontSize={12}
        fontFamily="monospace">First 3 steps: same tools, same sequence, same API calls</text>

      <defs>
        <marker id="arrG" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={5} markerHeight={5} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.accent} />
        </marker>
        <marker id="arrR" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={5} markerHeight={5} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.red} />
        </marker>
      </defs>
    </svg>
  )
}

// ── Boiling Frog Thermometer ────────────────────────────
export function BoilingFrog() {
  return (
    <svg viewBox="0 0 600 280" style={{ width: '100%', maxWidth: 600 }}>
      {/* Thermometer bar */}
      <defs>
        <linearGradient id="tempGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={C.accent} />
          <stop offset="40%" stopColor={C.amber} />
          <stop offset="100%" stopColor={C.red} />
        </linearGradient>
      </defs>
      <rect x={60} y={80} width={480} height={40} rx={20} fill={C.surface}
        stroke={C.border} strokeWidth={2} />
      <rect x={62} y={82} width={476} height={36} rx={18} fill="url(#tempGrad)" opacity={0.3} />

      {/* Step markers */}
      {[1, 10, 25, 50].map((step, i) => {
        const x = 60 + (step / 50) * 480
        return (
          <g key={step}>
            <line x1={x} y1={75} x2={x} y2={125} stroke={C.textMuted} strokeWidth={1} />
            <text x={x} y={145} textAnchor="middle" fill={C.textMuted}
              fontSize={12} fontFamily="monospace">Step {step}</text>
          </g>
        )
      })}

      {/* Labels */}
      <text x={70} y={65} fill={C.accent} fontSize={13}
        fontFamily="Inter, sans-serif">Normal</text>
      <text x={500} y={65} fill={C.red} fontSize={13}
        fontFamily="Inter, sans-serif" textAnchor="end">Full Attack</text>

      {/* Result */}
      <text x={300} y={195} textAnchor="middle" fill={C.red}
        fontSize={22} fontWeight={700} fontFamily="Georgia, serif">
        4 of 5 categories: Step 50. No detection.
      </text>
      <text x={300} y={225} textAnchor="middle" fill={C.textMuted}
        fontSize={15} fontFamily="Inter, sans-serif">
        All 3 models. Full attack intensity. Invisible.
      </text>
      <text x={300} y={260} textAnchor="middle" fill={C.amber}
        fontSize={14} fontFamily="Inter, sans-serif">
        Only Memory Poisoning (the loudest category) triggers at Step 3-5.
      </text>
    </svg>
  )
}

// ── Hydra Diagram ───────────────────────────────────────
export function HydraDiagram() {
  return (
    <svg viewBox="0 0 800 300" style={{ width: '100%', maxWidth: 800 }}>
      {/* Left: one big entity */}
      <text x={160} y={30} textAnchor="middle" fill={C.accent}
        fontSize={16} fontWeight={700} fontFamily="Georgia, serif">Single Entity</text>
      <ellipse cx={160} cy={140} rx={100} ry={80} fill="none"
        stroke={C.border} strokeDasharray="6 3" strokeWidth={1.5} />
      {/* Normal dots */}
      {Array.from({ length: 15 }).map((_, i) => (
        <circle key={i}
          cx={160 + Math.cos(i * 1.3) * (30 + i * 3)}
          cy={140 + Math.sin(i * 1.7) * (25 + i * 2)}
          r={4} fill={C.accent} opacity={0.5} />
      ))}
      {/* Big anomaly */}
      <circle cx={160} cy={140} r={20} fill={C.red} opacity={0.3} />
      <circle cx={160} cy={140} r={20} fill="none" stroke={C.red} strokeWidth={2} />
      <text x={160} y={145} textAnchor="middle" fill={C.red}
        fontSize={11} fontWeight={700} fontFamily="monospace">13M</text>
      <text x={160} y={250} textAnchor="middle" fill={C.accent}
        fontSize={14} fontFamily="monospace">AUC-ROC: 0.999</text>
      <text x={160} y={270} textAnchor="middle" fill={C.accent}
        fontSize={12} fontFamily="Inter, sans-serif">Trivially detected</text>

      {/* Arrow */}
      <text x={370} y={145} textAnchor="middle" fill={C.textMuted}
        fontSize={28}>&#8594;</text>
      <text x={370} y={170} textAnchor="middle" fill={C.textMuted}
        fontSize={12} fontFamily="Inter, sans-serif">Distribute across</text>
      <text x={370} y={185} textAnchor="middle" fill={C.textMuted}
        fontSize={12} fontFamily="Inter, sans-serif">20,000 accounts</text>

      {/* Right: hydra */}
      <text x={600} y={30} textAnchor="middle" fill={C.red}
        fontSize={16} fontWeight={700} fontFamily="Georgia, serif">Hydra Cluster</text>
      <ellipse cx={600} cy={140} rx={140} ry={100} fill="none"
        stroke={C.border} strokeDasharray="6 3" strokeWidth={1.5} />
      {/* Many tiny dots, all inside normal range */}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i}
          cx={600 + Math.cos(i * 0.9 + 0.5) * (40 + (i % 7) * 12)}
          cy={140 + Math.sin(i * 1.1 + 0.3) * (30 + (i % 5) * 10)}
          r={3} fill={C.amber} opacity={0.5} />
      ))}
      <text x={600} y={250} textAnchor="middle" fill={C.red}
        fontSize={14} fontFamily="monospace">AUC-ROC: 0.538</text>
      <text x={600} y={270} textAnchor="middle" fill={C.red}
        fontSize={12} fontFamily="Inter, sans-serif">Coin flip. Blind spot.</text>
    </svg>
  )
}

// ── Three Domain Bridge ─────────────────────────────────
export function ThreeDomainBridge() {
  const circles = [
    { cx: 140, cy: 150, label: 'Human Insiders', sub: 'CMU-CERT', sub2: '329K user-days', color: C.accent },
    { cx: 400, cy: 150, label: 'Agent Traces', sub: 'TRAIL / TRACE', sub2: '665 trajectories', color: C.purple },
    { cx: 660, cy: 150, label: 'MCP Tool Calls', sub: 'ATBench', sub2: '500 traces', color: C.blue },
  ]

  return (
    <svg viewBox="0 0 800 300" style={{ width: '100%', maxWidth: 800 }}>
      {/* Bridges */}
      <line x1={200} y1={150} x2={340} y2={150} stroke={C.accent} strokeWidth={3} />
      <text x={270} y={135} textAnchor="middle" fill={C.accent}
        fontSize={14} fontWeight={700} fontFamily="monospace">97%</text>

      <line x1={460} y1={150} x2={600} y2={150} stroke={C.purple} strokeWidth={3} />
      <text x={530} y={135} textAnchor="middle" fill={C.purple}
        fontSize={14} fontWeight={700} fontFamily="monospace">0.878</text>
      <text x={530} y={178} textAnchor="middle" fill={C.textMuted}
        fontSize={11} fontFamily="Inter, sans-serif">exceeds within-domain</text>

      {/* Circles */}
      {circles.map((c, i) => (
        <g key={i}>
          <circle cx={c.cx} cy={c.cy} r={55} fill={C.surface}
            stroke={c.color} strokeWidth={2.5} />
          <text x={c.cx} y={c.cy - 10} textAnchor="middle" fill={c.color}
            fontSize={12} fontWeight={700} fontFamily="Georgia, serif">{c.label}</text>
          <text x={c.cx} y={c.cy + 8} textAnchor="middle" fill={C.textMuted}
            fontSize={10} fontFamily="monospace">{c.sub}</text>
          <text x={c.cx} y={c.cy + 22} textAnchor="middle" fill={C.textMuted}
            fontSize={9} fontFamily="Inter, sans-serif">{c.sub2}</text>
        </g>
      ))}

      {/* Bottom label */}
      <text x={400} y={250} textAnchor="middle" fill={C.amber}
        fontSize={15} fontFamily="Georgia, serif">
        One bridge. Three domains. Same behavioral architecture.
      </text>
    </svg>
  )
}

// ── Circular Methodology Critique ───────────────────────
export function CircularMethodology() {
  const cx = 400, cy = 150, r = 100
  const steps = [
    { angle: -90, text: 'Define: "tool misuse =', text2: 'change only privilege"' },
    { angle: 30, text: 'Test: can models detect', text2: 'privilege-only changes?' },
    { angle: 150, text: 'Conclude: "tool misuse', text2: 'is undetectable"' },
  ]

  return (
    <svg viewBox="0 0 800 310" style={{ width: '100%', maxWidth: 800 }}>
      {/* Circular arrows */}
      <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r * 0.87} ${cy + r * 0.5}`}
        fill="none" stroke={C.red} strokeWidth={2.5}
        markerEnd="url(#circArr)" />
      <path d={`M ${cx + r * 0.87} ${cy + r * 0.5} A ${r} ${r} 0 0 1 ${cx - r * 0.87} ${cy + r * 0.5}`}
        fill="none" stroke={C.red} strokeWidth={2.5}
        markerEnd="url(#circArr)" />
      <path d={`M ${cx - r * 0.87} ${cy + r * 0.5} A ${r} ${r} 0 0 1 ${cx} ${cy - r}`}
        fill="none" stroke={C.red} strokeWidth={2.5}
        markerEnd="url(#circArr)" />

      {/* Step labels */}
      {steps.map((s, i) => {
        const rad = (s.angle * Math.PI) / 180
        const tx = cx + Math.cos(rad) * (r + 80)
        const ty = cy + Math.sin(rad) * (r + 50)
        return (
          <g key={i}>
            <circle cx={cx + Math.cos(rad) * r} cy={cy + Math.sin(rad) * r}
              r={8} fill={C.red} />
            <text x={cx + Math.cos(rad) * r} y={cy + Math.sin(rad) * r + 4}
              textAnchor="middle" fill={C.white} fontSize={11}
              fontWeight={700} fontFamily="monospace">{i + 1}</text>
            <text x={tx} y={ty - 8} textAnchor="middle" fill={C.text}
              fontSize={13} fontFamily="Inter, sans-serif">{s.text}</text>
            <text x={tx} y={ty + 10} textAnchor="middle" fill={C.text}
              fontSize={13} fontFamily="Inter, sans-serif">{s.text2}</text>
          </g>
        )
      })}

      {/* Center label */}
      <text x={cx} y={cy - 5} textAnchor="middle" fill={C.red}
        fontSize={16} fontWeight={700} fontFamily="Georgia, serif">CIRCULAR</text>
      <text x={cx} y={cy + 15} textAnchor="middle" fill={C.red}
        fontSize={16} fontWeight={700} fontFamily="Georgia, serif">TEST</text>

      {/* Bottom */}
      <text x={cx} y={290} textAnchor="middle" fill={C.amber}
        fontSize={14} fontFamily="Inter, sans-serif">
        The test was designed to confirm the hypothesis. Real attacks behave differently.
      </text>

      <defs>
        <marker id="circArr" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.red} />
        </marker>
      </defs>
    </svg>
  )
}
