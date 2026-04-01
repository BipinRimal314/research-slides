import React, { useState, useEffect, useCallback } from 'react'
import { allSlides } from './slides.jsx'
import { C } from './components.jsx'

const NOTES = {
  1: 'WEBCAM. Hook: "Imagine you\'re a security guard at a company..."',
  2: 'SLIDE. Explain dot cluster. "Here\'s what anomaly detection does."',
  3: 'SLIDE. Walk through each method with its analogy: tree splitting, funnel, memory.',
  4: 'SLIDE. "329,000 days of activity. 70 threats hiding in plain sight. No labels."',
  5: 'WEBCAM transition. "When you test anomaly detection, there\'s a standard metric..."',
  6: 'SLIDE+PIP. Explain ROC curve. Point to the 5% FPR line: "That\'s your investigation budget."',
  7: 'TABLE. Build anticipation. "By this metric, Isolation Forest wins. Case closed?"',
  8: 'WEBCAM. "Imagine you have 5 investigators and 1,000 employees..."',
  9: 'TABLE REVEAL. This is the 3.4x moment. Let it land. Pause after showing the number.',
  10: 'DIAGRAM. Walk through the week timeline. "Each day looks fine. The week doesn\'t."',
  11: 'SLIDE. "Here\'s what I noticed." Walk through the parallel columns. Make it feel inevitable.',
  12: 'DIAGRAM. "I built a Unified Behavioural Feature Schema." Explain the funnel.',
  13: 'SLIDE. Quick pass through the 7 categories. Don\'t linger.',
  14: 'BIG REVEAL. Let "97%" sit on screen for 3-4 seconds before speaking.',
  15: 'TABLE. "A 3% drop crossing from humans to machines."',
  16: 'WEBCAM transition. "If the detection transfers, the blind spots should transfer too."',
  17: 'TABLE. Build row by row. Pause on Memory Poisoning (0.969). Let Tool Misuse (0.593) land hard.',
  18: 'DIAGRAM. Key slide. "Same tools. Same sequence. Same API calls. Different intent."',
  19: 'DIAGRAM. "4 of 5 categories. All 3 models. Full attack intensity. No detection."',
  20: 'SLIDE. "Six months after I measured this, Anthropic disclosed exactly this pattern."',
  21: 'DIAGRAM. Explain hydra: "Each dot is normal. The collection is the attack."',
  22: 'TABLE. Distillation spectrum. "Focused: trivially caught. Hydra: coin flip."',
  23: 'SLIDE. "Maybe the blind spot is a feature engineering problem. So I added 8 semantic dimensions."',
  24: 'TABLE REVEAL. Build the table. Let the Tool Misuse +0.023 row be the punchline.',
  25: 'DIAGRAM. Three circles. "The bridge keeps growing."',
  26: 'TABLE. Quick pass. "All five detectable. ATLAS attacks are volume-intensive."',
  27: 'WEBCAM. This is personal. "I need to tell you something that changes the story."',
  28: 'DIAGRAM. The circular methodology. "The test was designed to confirm the hypothesis."',
  29: 'SLIDE. "What\'s still true." Ground the audience after the plot twist.',
  30: 'SLIDE. Build each takeaway one at a time. These are the professor\'s final words.',
  31: 'WEBCAM. "All of this work is public." Close with the Kathmandu line.',
}

export default function App() {
  const [current, setCurrent] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const [showOverview, setShowOverview] = useState(false)

  const total = allSlides.length

  const go = useCallback((dir) => {
    setCurrent(prev => {
      const next = prev + dir
      if (next < 0) return 0
      if (next >= total) return total - 1
      return next
    })
  }, [total])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      }
      if (e.key === 'Home') { e.preventDefault(); setCurrent(0) }
      if (e.key === 'End') { e.preventDefault(); setCurrent(total - 1) }
      if (e.key === 'n' || e.key === 'N') setShowNotes(p => !p)
      if (e.key === 'o' || e.key === 'O') setShowOverview(p => !p)
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen()
        } else {
          document.exitFullscreen()
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [go, total])

  const SlideComponent = allSlides[current]

  if (showOverview) {
    return (
      <div style={{
        width: '100vw', minHeight: '100vh', background: C.bg,
        padding: 40, overflow: 'auto',
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 32,
          animation: 'fadeInUp 0.4s ease-out',
        }}>
          <h1 style={{
            fontFamily: 'Georgia, serif', fontSize: 28, color: C.white,
          }}>Slide Overview</h1>
          <button onClick={() => setShowOverview(false)} style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8,
            color: C.text, padding: '8px 20px', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif', fontSize: 14,
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = C.accent
            e.currentTarget.style.boxShadow = `0 0 12px ${C.accent}30`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = C.border
            e.currentTarget.style.boxShadow = 'none'
          }}
          >Close (O)</button>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
        }}>
          {allSlides.map((Slide, i) => (
            <div key={i}
              onClick={() => { setCurrent(i); setShowOverview(false) }}
              style={{
                cursor: 'pointer', borderRadius: 8, overflow: 'hidden',
                border: i === current ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
                background: C.surface, position: 'relative',
                aspectRatio: '16/9',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                animation: `scaleIn 0.3s ease-out ${i * 0.03}s both`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.04)'
                e.currentTarget.style.boxShadow = `0 8px 30px rgba(16, 185, 129, 0.15)`
                if (i !== current) e.currentTarget.style.borderColor = C.accent + '80'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
                if (i !== current) e.currentTarget.style.borderColor = C.border
              }}
            >
              <div style={{
                transform: 'scale(0.2)', transformOrigin: 'top left',
                width: '500%', height: '500%', pointerEvents: 'none',
              }}>
                <Slide />
              </div>
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'rgba(0,0,0,0.8)', padding: '4px 8px',
                fontFamily: 'monospace', fontSize: 12, color: C.textMuted,
              }}>
                Slide {i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Main slide — key forces remount on change, triggering CSS animations */}
      <div key={current} style={{ animation: 'fadeIn 0.3s ease-out' }}>
        <SlideComponent />
      </div>

      {/* Speaker notes panel */}
      {showNotes && NOTES[current + 1] && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'rgba(13, 17, 23, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: `2px solid ${C.accent}`,
          padding: '16px 32px',
          animation: 'fadeInUp 0.3s ease-out',
          boxShadow: `0 -4px 30px rgba(0, 0, 0, 0.5), 0 -1px 0 ${C.accent}40`,
        }}>
          <div style={{
            fontFamily: 'monospace', fontSize: 12, color: C.accent,
            marginBottom: 6, textTransform: 'uppercase', letterSpacing: 2,
          }}>Speaker Notes</div>
          <div style={{
            fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.text,
            lineHeight: 1.6,
          }}>{NOTES[current + 1]}</div>
        </div>
      )}

      {/* Controls hint */}
      <div style={{
        position: 'absolute', top: 16, right: 20,
        fontFamily: 'monospace', fontSize: 11, color: C.textMuted,
        opacity: 0.5,
      }}>
        &#8592; &#8594; navigate &nbsp;&nbsp; N notes &nbsp;&nbsp; O overview &nbsp;&nbsp; F fullscreen
      </div>

      {/* Progress bar — gradient with glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
        background: C.surface,
      }}>
        <div style={{
          width: `${((current + 1) / total) * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #10b981, #34d399, #3b82f6)',
          transition: 'width 0.3s ease',
          boxShadow: '0 0 8px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.2)',
        }} />
      </div>
    </div>
  )
}
