import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/gewinnspielregeln')({
  head: () => ({
    meta: [
      { title: 'Gewinnspielregeln – COCO CHARLIE Grill Rush' },
      {
        name: 'description',
        content:
          'Alle Regeln zum COCO CHARLIE Grill Rush Gewinnspiel. Jeden Freitag verlosen wir echte Grillkohle.',
      },
    ],
  }),
  component: Gewinnspielregeln,
})

function Gewinnspielregeln() {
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

      {/* Perspective grid */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          zIndex: 0,
        }}
      />

      {/* Back link */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '24px 32px 0',
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(245,166,35,0.7)',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#f5a623')}
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.color = 'rgba(245,166,35,0.7)')
          }
        >
          ← ZURÜCK ZUM SPIEL
        </Link>
      </div>

      <main
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 780,
          margin: '0 auto',
          padding: '48px 32px 80px',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 56, textAlign: 'center' }}>
          <div className="eyebrow">// gewinnspielregeln</div>
          <h1
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 'clamp(1.4rem, 5vw, 2.4rem)',
              lineHeight: 1.3,
              color: '#fff',
              margin: '0 0 20px',
            }}
          >
            COCO CHARLIE
            <br />
            <span style={{ color: '#f5a623' }}>GRILL RUSH</span>
          </h1>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 14,
              color: 'rgba(232,228,217,0.6)',
              lineHeight: 1.8,
              maxWidth: 520,
              margin: '0 auto 16px',
            }}
          >
            Spiel mit, gewinn Grillkohle. Jeden Freitag.
          </p>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              color: 'rgba(232,228,217,0.4)',
              letterSpacing: '0.15em',
            }}
          >
            Bekannt aus{' '}
            <span style={{ color: '#f5a623' }}>2 Minuten 2 Millionen</span>
          </p>
        </div>

        {/* Intro */}
        <div style={sectionBox}>
          <p style={bodyText}>
            Bei COCO CHARLIE Grill Rush schnappst du dir die glühenden
            Kokosbriketts, bringst sie auf den Grill und rettest Coco Chilli,
            bevor die Zeit abläuft. Schnell gespielt, sofort drin. Und jede
            Woche verlosen wir echte Grillkohle unter allen, die mitmachen.
          </p>
        </div>

        {/* So einfach geht es */}
        <Section label="01" title="SO EINFACH GEHT ES">
          <Step
            num="1"
            title="SPIELEN"
            text="Tipp auf Start und leg los. Briketts einsammeln, auf den Grill bringen, Coco Chilli befreien. In wenigen Minuten durch. Ob du im Spiel gewinnst oder nicht, spielt keine Rolle für deine Gewinnchance."
          />
          <Step
            num="2"
            title="EINTRAGEN"
            text="Am Ende trägst du deinen Namen und deine E-Mail ein und setzt das Häkchen. Fertig. Ab jetzt bist du in der Wochenverlosung."
          />
          <Step
            num="3"
            title="FREITAG GEWINNEN"
            text="Jeden Freitag ziehen wir die Gewinner und schicken dir Bescheid per E-Mail. Vielleicht stehst du schon dieses Wochenende mit frischer Glut am Grill."
          />
        </Section>

        {/* Zwei Wege */}
        <Section label="02" title="ZWEI WEGE ZUM GEWINN">
          <p style={{ ...bodyText, marginBottom: 24 }}>
            Du brauchst kein Profi zu sein. Es gibt zwei Wege, und bei einem
            zählt nur Glück.
          </p>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            <WayCard
              icon="🎲"
              label="GLUT MODUS"
              sub="Der einfache Weg"
              text="Mitspielen und eintragen reicht. Jeder, der in der Woche gespielt und sich eingetragen hat, kommt in den Lostopf. Kein Highscore nötig, nur dabei sein."
            />
            <WayCard
              icon="🏆"
              label="HIGHSCORE"
              sub="Der Weg für Ehrgeizige"
              text="Wer in der Wochenbestenliste ganz oben steht, räumt zusätzlich ab. Spiel ruhig mehrmals und kletter nach oben."
            />
          </div>
        </Section>

        {/* Preise */}
        <Section label="03" title="WAS ES ZU GEWINNEN GIBT">
          <p style={{ ...bodyText, marginBottom: 20 }}>
            Jede Woche verlosen und vergeben wir:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <PrizeRow
              badge="1."
              title="2 × 5 kg COCO CHARLIE Grillkohle"
              text="Ein Paket geht an den Wochenbesten. Ein Paket wird unter allen Mitspielern verlost, die sich eingetragen haben."
            />
            <PrizeRow
              badge="2.–3."
              title="Probierpaket"
              text="Auch knapp daneben lohnt sich."
            />
          </div>
        </Section>

        {/* Wann */}
        <Section label="04" title="WANN WIRD GEZOGEN">
          <p style={bodyText}>
            Die Woche läuft, jeder Eintrag zählt. Jeden Freitag ermitteln wir
            Wochenbesten und Losgewinner und benachrichtigen alle Gewinner per
            E-Mail. Danach startet eine neue Runde – und jeder hat wieder die
            volle Chance.
          </p>
        </Section>

        {/* Regeln */}
        <Section label="05" title="DIE REGELN IN KURZFORM">
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              'Mitmachen kann jeder. Eine Eintragung pro Person und Woche zählt für die Verlosung.',
              'Du musst Name und eine gültige E-Mail eintragen und der Benachrichtigung zustimmen, sonst können wir dich im Gewinnfall nicht erreichen.',
              'Gewinner werden jeden Freitag per E-Mail benachrichtigt. Meldet sich ein Gewinner nicht innerhalb von 7 Tagen, losen wir neu aus.',
              'Bei Gleichstand in der Bestenliste entscheidet die höhere Restzeit, danach der frühere Eintrag.',
              'Der Versand der Grillkohle ist für dich kostenlos innerhalb Österreichs.',
              'Deine E-Mail nutzen wir für das Gewinnspiel und für Neuigkeiten von COCO CHARLIE. Abmelden kannst du dich jederzeit mit einem Klick.',
            ].map((rule, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  gap: 16,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    color: '#f5a623',
                    flexShrink: 0,
                    marginTop: 2,
                    letterSpacing: '0.1em',
                  }}
                >
                  [{String(i + 1).padStart(2, '0')}]
                </span>
                <span style={{ ...bodyText, margin: 0 }}>{rule}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 64 }}>
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            // jetzt dran
          </div>
          <Link
            to="/"
            style={{
              display: 'inline-block',
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 13,
              padding: '18px 40px',
              background: '#f5a623',
              color: '#07070f',
              textDecoration: 'none',
              letterSpacing: '0.08em',
              position: 'relative',
              transition: 'background 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease',
              boxShadow: '4px 4px 0 rgba(245,166,35,0.3)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = '#ff3d5a'
              el.style.color = '#fff'
              el.style.transform = 'translate(-2px,-2px)'
              el.style.boxShadow = '6px 6px 0 rgba(255,61,90,0.3)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = '#f5a623'
              el.style.color = '#07070f'
              el.style.transform = ''
              el.style.boxShadow = '4px 4px 0 rgba(245,166,35,0.3)'
            }}
          >
            JETZT SPIELEN
          </Link>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: 'rgba(232,228,217,0.3)',
              marginTop: 20,
              letterSpacing: '0.15em',
            }}
          >
            Hol dir die echte Glut auf{' '}
            <a
              href="https://www.cococharlie.at"
              style={{ color: 'rgba(245,166,35,0.5)', textDecoration: 'none' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              cococharlie.at
            </a>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <span className="footer-brand">COCO CHARLIE GRILL RUSH</span>
        <Link
          to="/gewinnspielregeln"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(232,228,217,0.18)',
            textDecoration: 'none',
          }}
        >
          GEWINNSPIELREGELN
        </Link>
      </footer>
    </div>
  )
}

/* ── Shared styles ── */

const sectionBox: React.CSSProperties = {
  background: 'rgba(245,166,35,0.04)',
  border: '1px solid rgba(245,166,35,0.12)',
  padding: '24px 28px',
  marginBottom: 12,
}

const bodyText: React.CSSProperties = {
  fontFamily: "'DM Mono', monospace",
  fontSize: 13,
  lineHeight: 1.9,
  color: 'rgba(232,228,217,0.7)',
  margin: 0,
}

/* ── Sub-components ── */

function Section({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            color: '#f5a623',
            letterSpacing: '0.2em',
            flexShrink: 0,
          }}
        >
          {label}
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(245,166,35,0.15)' }} />
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(0.6rem, 2vw, 0.8rem)',
            color: '#fff',
            letterSpacing: '0.05em',
          }}
        >
          {title}
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(245,166,35,0.15)' }} />
      </div>
      {children}
    </div>
  )
}

function Step({
  num,
  title,
  text,
}: {
  num: string
  title: string
  text: string
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
        marginBottom: 20,
        padding: '20px 24px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(245,166,35,0.1)',
        position: 'relative',
      }}
    >
      <span
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 18,
          color: '#f5a623',
          opacity: 0.4,
          flexShrink: 0,
          lineHeight: 1,
          marginTop: 2,
        }}
      >
        {num}
      </span>
      <div>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.25em',
            color: '#f5a623',
            marginBottom: 8,
          }}
        >
          {title}
        </div>
        <p style={bodyText}>{text}</p>
      </div>
    </div>
  )
}

function WayCard({
  icon,
  label,
  sub,
  text,
}: {
  icon: string
  label: string
  sub: string
  text: string
}) {
  return (
    <div
      style={{
        background: 'rgba(245,166,35,0.05)',
        border: '1px solid rgba(245,166,35,0.18)',
        padding: '24px',
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
      <div
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 10,
          color: '#f5a623',
          marginBottom: 4,
          letterSpacing: '0.05em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 10,
          color: 'rgba(232,228,217,0.4)',
          letterSpacing: '0.15em',
          marginBottom: 16,
        }}
      >
        {sub}
      </div>
      <p style={bodyText}>{text}</p>
    </div>
  )
}

function PrizeRow({
  badge,
  title,
  text,
}: {
  badge: string
  title: string
  text: string
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
        padding: '16px 20px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(245,166,35,0.1)',
      }}
    >
      <span
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 22,
          color: '#f5a623',
          flexShrink: 0,
          lineHeight: 1.1,
          minWidth: 36,
        }}
      >
        {badge}
      </span>
      <div>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            color: '#e8e4d9',
            marginBottom: 4,
            letterSpacing: '0.05em',
          }}
        >
          {title}
        </div>
        <p style={{ ...bodyText, fontSize: 12 }}>{text}</p>
      </div>
    </div>
  )
}
