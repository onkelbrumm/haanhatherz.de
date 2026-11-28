import { useEffect, useRef, useState } from 'react'
import logo from './assets/HHH-Herz-Logo-2026_02.png'
import logoBadge from './assets/haan-hat-herz-badge.png'
import campaignPoster from './assets/haan-hat-herz-2025.png'
import kipkelLogo from './assets/kipkel-logo.png'
import buergerstiftungLogo from './assets/buergerstiftung-logo.png'
import dolceCuoreLogo from './assets/dolcecuore-logo.svg'
import duIchWirLogo from './assets/du-ich-wir-logo.png'
import plakat2026 from './assets/plakat-2026.jpg'
import gartenstadtHaanLogo from './assets/gartenstadt-haan-logo.png'
import './App.css'

const toParticipants = (modules) =>
  Object.entries(modules).map(([path, src]) => {
    const fileName = path.split('/').pop().replace(/\.(png|jpe?g|svg)$/, '')
    const name = fileName
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    return { name, src }
  })

const byName = (a, b) => a.name.localeCompare(b.name)

const PARTICIPANTS = toParticipants(
  import.meta.glob('./assets/participants/*.{png,svg}', {
    eager: true,
    import: 'default',
  }),
).sort(byName)

// 2026: Logos, die schon 2025 dabei waren, kommen aus PARTICIPANTS;
// neue bzw. aktualisierte Logos liegen in assets/participants-2026/.
const PARTICIPANTS_2026 = [
  ...PARTICIPANTS.filter(
    (participant) =>
      ['4hoki', 'Dolce Cuore', 'Hautnah Erleben', 'Ostermann', 'Reformhaus', 'Supernah', 'Whirlpool', 'Wollehaus'].includes(participant.name),
  ),
  ...toParticipants(
    import.meta.glob('./assets/participants-2026/*.{png,jpg,jpeg,svg}', {
      eager: true,
      import: 'default',
    }),
  ),
].sort(byName)

// Webseiten der Teilnehmenden 2026 (Schlüssel = Name aus dem Logo-Dateinamen)
const PARTICIPANT_LINKS = {
  '4hoki': 'https://www.4hoki.de/',
  'Aude Vivere': 'https://www.aude-vivere.de',
  'Augenweide': 'https://www.augenweide-gruiten.de',
  'Dolce Cuore': 'https://www.dolcecuore.de',
  'Dormavita': 'https://www.dormavita.de/',
  'Dorfmädchen': 'https://dorfmaedchen-gruiten.de/HOME',
  'Emma': 'https://www.emma-secondhand.de',
  'Foto Meyerhenke': 'https://www.foto-meyerhenke.com',
  'Haaner Teeladen': 'https://haanerteeladen.de/',
  'Hautnah Erleben': 'https://www.schoen-in-haan.de/',
  'M-Quadrat Immobilien': 'https://m-quadrat-immobilien.de/immobilien-makler-haan/',
  'Ostermann': 'https://www.ostermann.de/',
  'Raumausstatter Queen': 'https://raumausstatterqueen.de/',
  'Reformhaus': 'https://www.reformhaus.de',
  'Sonnenglück': 'https://www.bioladen-sonnenglueck.de',
  "Suki's Boutique": 'https://www.sukis.de/',
  'Supernah': 'https://supernah.de/',
  'Theraqua': 'https://www.theraqua.de/',
  'Whirlpool': 'https://whirlpoolhaan.de/',
  'Wollehaus': 'https://wollehaus.de',
}

const NAV_LINKS = [
  { href: '#2026', label: '2026' },
  { href: '#2025', label: '2025' },
  { href: '#kontakt', label: 'Kontakt' },
]

const STEPS = [
  {
    title: 'Black Friday 2025',
    text: 'Teilnehmende Geschäfte aus Haan haben einen individuellen Prozentsatz ihres Tagesumsatzes oder des Umsatzes ausgewählter Artikel gespendet.',
  },
  {
    title: 'Bewusster Konsum',
    text: 'Ein Statement gegen übermäßigen Konsum und große Rabattschlachten – für Nachhaltigkeit und Gemeinschaft.',
  },
  {
    title: '17 Geschäfte',
    text: '2025 haben 17 Haaner Einzelhändlerinnen und Einzelhändler bei der Aktion mitgemacht.',
  },
]

const INITIATIVES = [
  {
    title: 'Förderkreis Kipkel e.V.',
    text: 'Die Hälfte der gesammelten Spenden ging an den Förderkreis Kipkel e.V.',
    logo: kipkelLogo,
  },
  {
    title: 'Bürgerstiftung für Haan & Gruiten',
    text: 'Die andere Hälfte kam der Bürgerstiftung für Haan & Gruiten zugute.',
    logo: buergerstiftungLogo,
  },
]

const COOKIE_CONSENT_KEY = 'haanhatherz-cookie-consent'

function Counter({ target, money = false, duration = 1500 }) {
  const [value, setValue] = useState(0)
  const spanRef = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = spanRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          const start = performance.now()

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setValue(target * eased)
            if (progress < 1) {
              requestAnimationFrame(step)
            } else {
              setValue(target)
            }
          }

          requestAnimationFrame(step)
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  const display = money
    ? `${value.toLocaleString('de-DE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} €`
    : Math.round(value).toLocaleString('de-DE')

  return (
    <span ref={spanRef} className="stat-value">
      {display}
    </span>
  )
}

function getNextOccurrence(month, day) {
  const now = new Date()
  let target = new Date(now.getFullYear(), month, day)
  target.setHours(0, 0, 0, 0)
  if (target < now) {
    target = new Date(now.getFullYear() + 1, month, day)
  }
  return target
}

function daysUntil(month, day) {
  const target = getNextOccurrence(month, day)
  return Math.max(0, Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24)))
}

function Countdown({ month, day }) {
  const [daysLeft, setDaysLeft] = useState(() => daysUntil(month, day))

  useEffect(() => {
    const id = setInterval(() => setDaysLeft(daysUntil(month, day)), 1000 * 60 * 60)
    return () => clearInterval(id)
  }, [month, day])

  return <span className="stat-value">{daysLeft}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showCookieBanner, setShowCookieBanner] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_CONSENT_KEY)) {
      setShowCookieBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted')
    setShowCookieBanner(false)
  }

  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand">
          <img src={logo} alt="haanhatherz.de Logo" className="brand-logo" />
          <span>Haan hat Herz</span>
        </a>

        <button
          className="nav-toggle"
          aria-label="Menü öffnen"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img
            src={logoBadge}
            alt="Haan hat Herz – eine Charity Initiative zum Black Friday"
            className="hero-logo"
          />
          <p className="eyebrow">Eine Aktion des Haaner Einzelhandels</p>
          <h1>Gemeinschaft stärken.</h1>
          <p className="hero-text">
            Am Black Friday 2025 und 2026 haben teilnehmende Geschäfte aus
            Haan und Gruiten einen Teil ihres Umsatzes an lokale Initiativen
            gespendet – ein Zeichen für bewussten Konsum statt großer
            Rabattschlachten.
          </p>
          <p className="hero-note">
            🎉 Danke an alle, die am Black Friday, 27. November 2026, dabei
            waren!
          </p>
          <a href="#2026" className="button">
            Zum Rückblick 2026
          </a>
        </section>

        <section id="2026" className="join">
          <h2>Danke für Black Friday 2026!</h2>
          <p className="join-intro">
            Was für ein toller Tag! Am 27. November 2026 haben Geschäfte aus
            Haan und Gruiten gemeinsam ein starkes Zeichen für die
            Gemeinschaft gesetzt – Spenden statt Rabatte. Ein riesengroßes
            Dankeschön an alle teilnehmenden Geschäfte und an alle, die bei
            ihnen eingekauft haben! Die Spenden gehen an den Du-Ich-Wir e.V.
            in Erkrath und trudeln nach und nach ein. Den aktuellen Stand
            zeigt der Zähler unten.
          </p>

          <figure className="poster">
            <a href={plakat2026} target="_blank" rel="noopener noreferrer">
              <img
                src={plakat2026}
                alt="Plakat zur Aktion: Gemeinschaft stärken! Am 27.11.26 spenden Haaner Einzelhändler einen Teil ihres Umsatzes an Du-Ich-Wir e.V."
              />
            </a>
            <figcaption>Plakat anklicken, um es groß zu öffnen.</figcaption>
          </figure>

          <div className="stats-grid stats-grid--spaced">
            <div className="stat-card">
              <Counter target={1096.88} money />
              <p className="stat-label">Bisher gespendet</p>
            </div>
            <div className="stat-card">
              <Counter target={PARTICIPANTS_2026.length} />
              <p className="stat-label">Teilnehmende Geschäfte</p>
            </div>
            {/* Countdown vorerst ausgesetzt (Aktion 2026 vorbei). Zum Reaktivieren
                Klasse auf "stats-grid stats-grid--three" zurücksetzen:
            <div className="stat-card">
              <Countdown month={10} day={27} />
              <p className="stat-label">Tage bis zum nächsten Black Friday</p>
            </div>
            */}
          </div>

          <h3 className="year-2025-subheading">Die teilnehmenden Geschäfte</h3>
          <p className="participants-intro">
            Diese {PARTICIPANTS_2026.length} Geschäfte haben 2026 mitgemacht –
            vielen Dank!
          </p>
          <div className="participants-grid participants-grid--current">
            {PARTICIPANTS_2026.map((participant) => {
              const url = PARTICIPANT_LINKS[participant.name]
              const logo = <img src={participant.src} alt={participant.name} />
              return url ? (
                <a
                  key={participant.name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="participant-card participant-card--link"
                >
                  {logo}
                </a>
              ) : (
                <div key={participant.name} className="participant-card">
                  {logo}
                </div>
              )
            })}
          </div>

          <h3 className="year-2025-subheading">Wer profitiert</h3>
          <div className="join-card beneficiary-card">
            <img
              src={duIchWirLogo}
              alt="Du-Ich-Wir e.V. Logo"
              className="join-card-logo join-card-logo--beneficiary"
            />
            <p>
              Die Spenden aus der Aktion 2026 gehen an den Du-Ich-Wir e.V.
              – einen gemeinnützigen Verein, der Kindern und Jugendlichen
              Zugang zu bestmöglicher Bildung verschafft.
            </p>
            <p className="join-card-address">
              Willbecker Straße 87 · 40699 Erkrath
            </p>
            <div className="contact-details">
              <a href="https://du-ich-wir.org/" target="_blank" rel="noreferrer">
                du-ich-wir.org
              </a>
            </div>
          </div>

          <p className="join-cta">
            Wer bei der nächsten Aktion mitmachen möchte, meldet sich bei:
          </p>
          <div className="join-grid">
            <div className="join-card">
              <img
                src={dolceCuoreLogo}
                alt="Dolce Cuore Logo"
                className="join-card-logo"
              />
              <p>Sofia Tschrepp</p>
              <p className="join-card-address">Kaiserstraße 59 · 42781 Haan</p>
              <div className="contact-details">
                <a href="tel:+4921295668668">02129 5668668</a>
                <a href="mailto:sofy@dolcecuore.de">sofy@dolcecuore.de</a>
              </div>
            </div>
            <div className="join-card">
              <img
                src={gartenstadtHaanLogo}
                alt="Gartenstadt Haan Logo"
                className="join-card-logo join-card-logo--large"
              />
              <p>
                Amt für Wirtschaftsförderung, Tourismus, Kultur und
                Stadtmarketing – Frau Schwabe
              </p>
              <p className="join-card-address">Kaiserstraße 85 · 42781 Haan</p>
              <div className="contact-details">
                <a href="mailto:wirtschaftsfoerderung@stadt-haan.de">
                  wirtschaftsfoerderung@stadt-haan.de
                </a>
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section id="2025" className="year-2025">
          <h2>Haan hat Herz 2025</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <Counter target={2737} money />
              <p className="stat-label">Gespendeter Betrag</p>
            </div>
            <div className="stat-card">
              <Counter target={17} />
              <p className="stat-label">Teilnehmende Geschäfte</p>
            </div>
          </div>

          <h3 className="year-2025-subheading">Die Aktion</h3>
          <div className="services-grid">
            {STEPS.map((step) => (
              <div key={step.title} className="service-card">
                <span className="service-mark" aria-hidden="true" />
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <h3 className="year-2025-subheading">Die teilnehmenden Geschäfte</h3>
          <p className="participants-intro">
            Diese Haaner Geschäfte haben 2025 bei Haan hat Herz mitgemacht.
          </p>
          <div className="participants-grid participants-grid--past">
            {PARTICIPANTS.map((participant) => (
              <div key={participant.name} className="participant-card">
                <img src={participant.src} alt={participant.name} />
              </div>
            ))}
          </div>

          <h3 className="year-2025-subheading">Wer profitiert hat</h3>
          <div className="about">
            <div className="about-visual">
              <img src={campaignPoster} alt="Plakat der Aktion Haan hat Herz 2025" />
            </div>
            <div className="about-text">
              <p>
                Die Spendengelder aus der Aktion 2025 wurden zu gleichen
                Teilen an zwei Haaner Initiativen verteilt.
              </p>
              <ul className="initiative-list">
                {INITIATIVES.map((initiative) => (
                  <li key={initiative.title}>
                    <img
                      src={initiative.logo}
                      alt={initiative.title}
                      className="initiative-logo"
                    />
                    <div>
                      <strong>{initiative.title}</strong>
                      <span>{initiative.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="kontakt" className="contact">
          <h2>Kontakt</h2>
          <p>
            Initiatorin und Ansprechpartnerin:
            <br />
            <strong>Sofia Tschrepp</strong>
            <br />
            Dolce Cuore, Haan
          </p>
          <div className="contact-details">
            <a href="tel:+4921295668668">02129 5668668</a>
            <a href="mailto:sofy@dolcecuore.de">sofy@dolcecuore.de</a>
            <a
              href="https://www.instagram.com/haanhatherz"
              target="_blank"
              rel="noreferrer"
            >
              @haanhatherz
            </a>
          </div>
          <p className="contact-address">Kaiserstraße 59 · 42781 Haan</p>
        </section>
      </main>

      <footer className="site-footer">
        <img src={logo} alt="haanhatherz.de Logo" className="footer-logo" />
        <p>© {new Date().getFullYear()} haanhatherz.de</p>
      </footer>

      {showCookieBanner && (
        <div className="cookie-banner">
          <p>
            Diese Website verwendet nur technisch notwendige Cookies. Es
            findet kein Tracking statt.
          </p>
          <button className="button" onClick={acceptCookies}>
            Verstanden
          </button>
        </div>
      )}
    </>
  )
}

export default App
