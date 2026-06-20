import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: GameShowcase,
})

const GAME_URL = 'https://e401bcfc9e034c23ab4a1ac625107c1d.prod.enterapp.pro'
const GAME_TITLE = 'Coco Charlie Grill Rush'
const GAME_TAGLINE = 'An immersive browser experience. No install required.'

function GameShowcase() {
  const [loaded, setLoaded] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        background: '#07070f',
        color: '#e8e4d9',
        fontFamily: "'DM Mono', monospace",
      }}
    >
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
        {/* Perspective grid floor */}
        <div className="perspective-grid" />

        {/* Ambient glow blobs */}
        <div className="glow-blob" style={{ top: '20%', left: '15%', background: 'radial-gradient(circle, rgba(245,166,35,0.15) 0%, transparent 70%)', width: 600, height: 600 }} />
        <div className="glow-blob" style={{ bottom: '15%', right: '10%', background: 'radial-gradient(circle, rgba(255,61,90,0.1) 0%, transparent 70%)', width: 400, height: 400 }} />

        {/* Content */}
        <div
          className="relative z-10 text-center max-w-4xl mx-auto"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <div className="eyebrow">// now playing</div>

          <h1 className="game-title" data-text={GAME_TITLE}>
            {GAME_TITLE}
          </h1>

          <p className="tagline">{GAME_TAGLINE}</p>

          <a href="#play" className="cta-button">
            PLAY NOW
          </a>

          <div className="stat-row">
            <div className="stat">
              <span className="stat-value">FREE</span>
              <span className="stat-label">to play</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">BROWSER</span>
              <span className="stat-label">native</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">NOW</span>
              <span className="stat-label">available</span>
            </div>
          </div>
        </div>

        {/* Scroll caret */}
        <div className="scroll-caret">▼</div>
      </section>

      {/* ── GAME FRAME ───────────────────────────────── */}
      <section id="play" className="relative px-4 md:px-8 pb-24">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Live indicator bar */}
          <div className="live-bar">
            <span className="live-dot" />
            <span className="live-label">LIVE SESSION</span>
            <div className="live-line" />
            <span className="live-label">{GAME_URL}</span>
          </div>

          {/* Terminal game frame */}
          <div className="game-frame">
            {/* Fake terminal chrome */}
            <div className="terminal-bar">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-title">{GAME_TITLE.toLowerCase()}.exe</span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 16 }}>
                <span className="terminal-hint">ESC to pause</span>
                <span className="terminal-hint">F to fullscreen</span>
              </div>
            </div>

            {/* iframe */}
            <div className="iframe-wrap">
              <iframe
                ref={iframeRef}
                src={GAME_URL}
                title={GAME_TITLE}
                allow="fullscreen; autoplay; pointer-lock"
                className="game-iframe"
              />
              {/* Corner brackets */}
              <span className="bracket tl" />
              <span className="bracket tr" />
              <span className="bracket bl" />
              <span className="bracket br" />
            </div>
          </div>

          <div className="frame-footer">FULLSCREEN AVAILABLE IN-GAME &nbsp;·&nbsp; CLICK INSIDE TO FOCUS</div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="site-footer">
        <span className="footer-brand">{GAME_TITLE}</span>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Link
            to="/gewinnspielregeln"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.25em',
              textTransform: 'uppercase' as const,
              color: 'rgba(232,228,217,0.35)',
              textDecoration: 'none',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = '#f5a623')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color =
                'rgba(232,228,217,0.35)')
            }
          >
            GEWINNSPIELREGELN
          </Link>
          <span className="footer-credit">MADE WITH ENTER</span>
        </div>
      </footer>
    </div>
  )
}
