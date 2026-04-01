import React from 'react'

// ── Colors ──────────────────────────────────────────────
export const C = {
  bg: '#0d1117',
  surface: '#161b22',
  border: '#30363d',
  text: '#e6edf3',
  textMuted: '#8b949e',
  accent: '#10b981',    // emerald
  accentDim: '#065f46',
  red: '#ef4444',
  redDim: '#7f1d1d',
  amber: '#f59e0b',
  amberDim: '#78350f',
  blue: '#3b82f6',
  purple: '#a78bfa',
  white: '#ffffff',
}

// ── Fonts ───────────────────────────────────────────────
const HEADING = "'Georgia', 'Times New Roman', serif"
const BODY = "'Inter', -apple-system, 'Segoe UI', sans-serif"
const MONO = "'SF Mono', 'Fira Code', 'Consolas', monospace"

// ── Slide Layout ────────────────────────────────────────
export function SlideLayout({ children, act, slideNum, totalSlides, notes }) {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0d1117 0%, #0f1923 25%, #0d1117 50%, #111520 75%, #0d1117 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '60px 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {children}
      {/* Slide number */}
      <div style={{
        position: 'absolute',
        bottom: 20,
        right: 30,
        fontFamily: MONO,
        fontSize: 14,
        color: C.textMuted,
      }}>
        {slideNum} / {totalSlides}
      </div>
      {/* Act label */}
      {act && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: 30,
          fontFamily: BODY,
          fontSize: 12,
          color: C.accentDim,
          textTransform: 'uppercase',
          letterSpacing: 2,
        }}>
          {act}
        </div>
      )}
    </div>
  )
}

// ── Title Slide ─────────────────────────────────────────
export function TitleSlide({ title, subtitle, tag }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 900 }}>
      {tag && (
        <div style={{
          fontFamily: MONO,
          fontSize: 14,
          color: C.accent,
          textTransform: 'uppercase',
          letterSpacing: 3,
          marginBottom: 24,
          animation: 'fadeIn 0.6s ease-out',
        }}>{tag}</div>
      )}
      <h1 style={{
        fontFamily: HEADING,
        fontSize: 52,
        fontWeight: 700,
        color: C.white,
        lineHeight: 1.2,
        marginBottom: 24,
        animation: 'fadeInUp 0.8s ease-out',
      }}>{title}</h1>
      {subtitle && (
        <p style={{
          fontFamily: BODY,
          fontSize: 22,
          color: C.textMuted,
          lineHeight: 1.6,
          animation: 'fadeInUp 0.8s ease-out 0.2s both',
        }}>{subtitle}</p>
      )}
    </div>
  )
}

// ── Section Header ──────────────────────────────────────
export function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 800 }}>
      <h2 style={{
        fontFamily: HEADING,
        fontSize: 44,
        fontWeight: 700,
        color: C.white,
        lineHeight: 1.3,
        marginBottom: 16,
        animation: 'fadeInUp 1s ease-out',
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          fontFamily: BODY,
          fontSize: 20,
          color: C.textMuted,
          lineHeight: 1.6,
          animation: 'fadeInUp 1s ease-out 0.25s both',
        }}>{subtitle}</p>
      )}
    </div>
  )
}

// ── Heading ─────────────────────────────────────────────
export function Heading({ children, size = 40 }) {
  return (
    <h2 style={{
      fontFamily: HEADING,
      fontSize: size,
      fontWeight: 700,
      color: C.white,
      lineHeight: 1.3,
      marginBottom: 32,
      textAlign: 'center',
      width: '100%',
      animation: 'fadeInUp 0.6s ease-out',
    }}>{children}</h2>
  )
}

// ── Body Text ───────────────────────────────────────────
export function Body({ children, center, muted, size = 20 }) {
  return (
    <p style={{
      fontFamily: BODY,
      fontSize: size,
      color: muted ? C.textMuted : C.text,
      lineHeight: 1.7,
      textAlign: center ? 'center' : 'left',
      maxWidth: 800,
    }}>{children}</p>
  )
}

// ── Big Number ──────────────────────────────────────────
export function BigNumber({ number, label, color = C.accent }) {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: 24,
      animation: 'bounceIn 0.8s ease-out',
    }}>
      <div style={{
        fontFamily: MONO,
        fontSize: 120,
        fontWeight: 700,
        lineHeight: 1,
        background: 'linear-gradient(90deg, #10b981, #34d399, #10b981)',
        backgroundSize: '200%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shimmer 3s linear infinite',
      }}>{number}</div>
      {label && (
        <div style={{
          fontFamily: BODY,
          fontSize: 22,
          color: C.textMuted,
          marginTop: 16,
          animation: 'fadeIn 0.6s ease-out 0.4s both',
        }}>{label}</div>
      )}
    </div>
  )
}

// ── Data Table ──────────────────────────────────────────
export function DataTable({ headers, rows, highlightRow, highlightCol, caption }) {
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      {caption && (
        <div style={{
          fontFamily: BODY,
          fontSize: 14,
          color: C.textMuted,
          marginBottom: 12,
          textAlign: 'center',
        }}>{caption}</div>
      )}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        fontFamily: BODY,
        fontSize: 18,
        boxShadow: `0 0 20px rgba(16, 185, 129, 0.06), 0 0 40px rgba(16, 185, 129, 0.03)`,
        borderRadius: 8,
      }}>
        <thead>
          <tr style={{ animation: 'fadeInUp 0.4s ease-out both' }}>
            {headers.map((h, i) => (
              <th key={i} style={{
                padding: '14px 20px',
                textAlign: i === 0 ? 'left' : 'center',
                color: C.accent,
                fontWeight: 600,
                borderBottom: `2px solid ${C.border}`,
                fontFamily: MONO,
                fontSize: 14,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{
              background: highlightRow === ri ? C.accentDim + '40' : 'transparent',
              animation: `fadeInUp 0.4s ease-out ${ri * 0.1}s both`,
            }}>
              {row.map((cell, ci) => (
                <td key={ci} style={{
                  padding: '12px 20px',
                  textAlign: ci === 0 ? 'left' : 'center',
                  color: highlightCol === ci ? C.accent :
                         (cell === 'Blind spot' || cell === 'Blind Spot') ? C.red :
                         (cell === 'Excellent') ? C.accent :
                         (cell === 'Good') ? C.blue :
                         (cell === 'Detectable') ? C.amber :
                         C.text,
                  fontWeight: highlightRow === ri || highlightCol === ci ? 700 : 400,
                  borderBottom: `1px solid ${C.border}`,
                  fontFamily: typeof cell === 'number' || (typeof cell === 'string' && /^[\d.]+$/.test(cell)) ? MONO : BODY,
                }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Two Column ──────────────────────────────────────────
export function TwoColumn({ left, right, gap = 60 }) {
  return (
    <div style={{
      display: 'flex',
      gap,
      width: '100%',
      maxWidth: 1000,
      alignItems: 'flex-start',
    }}>
      <div style={{ flex: 1, animation: 'slideInLeft 0.5s ease-out both' }}>{left}</div>
      <div style={{ flex: 1, animation: 'slideInRight 0.5s ease-out 0.15s both' }}>{right}</div>
    </div>
  )
}

// ── Bullet List ─────────────────────────────────────────
export function BulletList({ items, numbered }) {
  return (
    <div style={{ maxWidth: 800 }}>
      {items.map((item, i) => (
        <div key={i} style={{
          display: 'flex',
          gap: 16,
          marginBottom: 20,
          alignItems: 'flex-start',
          animation: `fadeInUp 0.4s ease-out ${i * 0.1}s both`,
        }}>
          <span style={{
            fontFamily: MONO,
            fontSize: 16,
            color: C.accent,
            minWidth: 24,
            marginTop: 3,
          }}>
            {numbered ? `${i + 1}.` : '\u2022'}
          </span>
          <span style={{
            fontFamily: BODY,
            fontSize: 20,
            color: C.text,
            lineHeight: 1.6,
          }}>
            {typeof item === 'object' ? (
              <>
                <strong style={{ color: C.white }}>{item.title}</strong>
                <br />
                <span style={{ color: C.textMuted, fontSize: 17 }}>{item.detail}</span>
              </>
            ) : item}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Badge ───────────────────────────────────────────────
export function Badge({ text, color = C.accent }) {
  return (
    <span style={{
      fontFamily: MONO,
      fontSize: 13,
      color,
      border: `1px solid ${color}`,
      borderRadius: 4,
      padding: '3px 10px',
      textTransform: 'uppercase',
      letterSpacing: 1,
      boxShadow: `0 0 8px ${color}30, 0 0 16px ${color}15`,
    }}>{text}</span>
  )
}

// ── Quote Box ───────────────────────────────────────────
export function QuoteBox({ children }) {
  return (
    <div style={{
      borderLeft: `4px solid ${C.accent}`,
      padding: '20px 30px',
      background: C.surface,
      borderRadius: '0 8px 8px 0',
      maxWidth: 800,
      marginTop: 24,
      animation: 'slideInLeft 0.6s ease-out 0.3s both',
      boxShadow: '-4px 0 20px rgba(16, 185, 129, 0.15)',
    }}>
      <p style={{
        fontFamily: BODY,
        fontSize: 20,
        color: C.text,
        lineHeight: 1.7,
        fontStyle: 'italic',
      }}>{children}</p>
    </div>
  )
}

// ── Comparison Columns ──────────────────────────────────
export function ComparisonCard({ title, items, color = C.accent, icon }) {
  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 12,
      padding: 32,
      flex: 1,
      animation: 'scaleIn 0.5s ease-out both',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'default',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.02)'
      e.currentTarget.style.boxShadow = `0 8px 30px rgba(16, 185, 129, 0.12)`
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)'
      e.currentTarget.style.boxShadow = 'none'
    }}
    >
      {icon && <div style={{ marginBottom: 16 }}>{icon}</div>}
      <h3 style={{
        fontFamily: HEADING,
        fontSize: 22,
        color,
        marginBottom: 20,
      }}>{title}</h3>
      {items.map((item, i) => (
        <div key={i} style={{
          fontFamily: BODY,
          fontSize: 17,
          color: C.text,
          padding: '8px 0',
          borderBottom: i < items.length - 1 ? `1px solid ${C.border}` : 'none',
        }}>{item}</div>
      ))}
    </div>
  )
}
