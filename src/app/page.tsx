'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  PROJECTS, ACHIEVEMENTS, MARQUEE_ITEMS,
  WORK, EDUCATION,
  NAV, HERO, ABOUT, EXPERIENCE_SECTION, PROJECTS_SECTION,
  ACHIEVEMENTS_SECTION, STATS_STRIP, CTA, CONTACT, FOOTER,
} from '@/app/data'

// ─── Logo color helper ────────────────────────────────────────────────────────
function expLogoStyle(cls: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    'c-coral': { background: 'var(--coral)', color: 'white' },
    'c-ink': { background: 'var(--ink)', color: 'var(--sunny)' },
    'c-sunny': { background: 'var(--sunny)', color: 'var(--ink)' },
    'c-white': { background: 'white', color: 'var(--ink)' },
  }
  return map[cls] ?? { background: 'var(--sage)', color: 'white' }
}

// ─── Achievement year-block colors ────────────────────────────────────────────
const ACH_YEAR_STYLES: React.CSSProperties[] = [
  { background: 'var(--sage)', color: 'white' },
  { background: 'var(--coral)', color: 'white' },
  { background: 'var(--ink)', color: 'var(--sunny)' },
  { background: 'var(--sunny)', color: 'var(--ink)' },
  { background: 'var(--sage)', color: 'white' },
  { background: 'var(--ink)', color: 'var(--coral)' },
]

// ─── Project card art thumbnails ──────────────────────────────────────────────
const CARD_ART = [
  <div key="a" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,var(--coral),var(--sunny))' }}>
    <div style={{ position: 'absolute', width: '60%', height: '60%', borderRadius: '50%', background: 'rgba(251,245,233,0.4)', border: '2px solid rgba(31,42,36,0.6)', top: '20%', left: '10%' }} />
    <div style={{ position: 'absolute', width: '40%', height: '40%', borderRadius: '50%', background: 'var(--sage)', border: '2px solid rgba(31,42,36,0.6)', top: '35%', right: '15%' }} />
  </div>,
  <div key="b" style={{ position: 'absolute', inset: 0, background: 'var(--sage)', backgroundImage: 'linear-gradient(rgba(42,32,24,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(42,32,24,0.15) 1px,transparent 1px)', backgroundSize: '24px 24px' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 50%,var(--plum) 0%,transparent 50%)' }} />
  </div>,
  <div key="c" style={{ position: 'absolute', inset: 0, background: 'var(--sky)' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 130%,var(--plum) 0%,transparent 60%),radial-gradient(ellipse at 20% 100%,var(--coral) 0%,transparent 50%)' }} />
  </div>,
  <div key="d" style={{ position: 'absolute', inset: 0, background: 'var(--sunny)' }}>
    <div style={{ position: 'absolute', width: '70%', height: '70%', top: '15%', left: '15%', background: 'var(--coral)', borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%', border: '2px solid var(--ink)' }} />
  </div>,
  <div key="e" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 30%,var(--plum) 0%,transparent 40%),radial-gradient(circle at 80% 70%,var(--sage) 0%,transparent 40%),radial-gradient(circle at 50% 100%,var(--coral) 0%,transparent 50%),var(--sunny)' }} />,
  <div key="f" style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg,var(--coral),var(--coral) 30px,var(--sunny) 30px,var(--sunny) 60px)' }}>
    <div style={{ position: 'absolute', width: '50%', height: '50%', top: '25%', left: '25%', background: 'var(--bg)', border: '2px solid var(--ink)', borderRadius: '50%' }} />
  </div>,
]


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [topics, setTopics] = useState<string[]>([])
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Scroll-spy nav
  useEffect(() => {
    const ids = ['home', 'about', 'experience', 'projects', 'achievements', 'contact']
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id) }) },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  // Reveal-on-scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } }) },
      { threshold: 0.1 },
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  function toggleTopic(t: string) {
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errors: Record<string, string> = {}
    if (!formState.name.trim()) errors.name = 'Please tell me your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) errors.email = 'Please use a valid email'
    if (formState.message.trim().length < 5) errors.message = 'A few words, please?'
    if (Object.keys(errors).length) { setFormErrors(errors); return }
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 900)
  }

  const filteredProjects = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  const counts = {
    all: PROJECTS.length,
    product: PROJECTS.filter((p) => p.category === 'product').length,
    brand: PROJECTS.filter((p) => p.category === 'brand').length,
    play: PROJECTS.filter((p) => p.category === 'play').length,
  }

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh', overflowX: 'clip' }}>

      {/* ══ NAV ══════════════════════════════════════════════════════════ */}
      <nav className="topnav" aria-label="Main navigation">
        <a href="#home" className="brand">
          {NAV.brand}
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--sage)', marginLeft: 2, verticalAlign: 'middle' }} />
        </a>
        {NAV.links.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={`navlink${activeSection === id ? ' active' : ''}`}>{label}</a>
        ))}
        <a href={NAV.cta.href} className="nav-cta">{NAV.cta.label}</a>
        <button className="nav-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">☰</button>
      </nav>

      {/* ══ MOBILE MENU ══════════════════════════════════════════════════ */}
      {mobileOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <a href="#home" className="brand" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 20, textDecoration: 'none', color: 'var(--ink)', letterSpacing: '0.02em' }} onClick={() => setMobileOpen(false)}>
              {NAV.brand}
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--sage)', marginLeft: 4, verticalAlign: 'middle' }} />
            </a>
            <button className="mobile-menu-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">×</button>
          </div>
          <nav className="mobile-menu-links">
            {NAV.links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="mobile-menu-link" onClick={() => setMobileOpen(false)}>{label}</a>
            ))}
          </nav>
          <a href={NAV.cta.href} className="mobile-menu-cta" onClick={() => setMobileOpen(false)}>{NAV.cta.label}</a>
        </div>
      )}

      {/* ══ HERO ═════════════════════════════════════════════════════════ */}
      <section id="home">
        <div className="hero-section">
          {/* Left */}
          <div>
            <div className="eyebrow">{HERO.eyebrow}</div>
            <h1 className="hero-h1">
              {HERO.line1}<br />
              <span className="hero-name">{HERO.line2}</span><br />
              <span className="hero-underline">{HERO.line3}</span>
            </h1>
            <p style={{ fontSize: 19, color: 'var(--ink-soft)', maxWidth: 480, lineHeight: 1.55, marginBottom: 36 }}>
              {HERO.description}
            </p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
              <a href={HERO.ctaPrimary.href} className="btn primary">{HERO.ctaPrimary.label}</a>
              <a href={HERO.ctaGhost.href} className="btn ghost">{HERO.ctaGhost.label}</a>
            </div>
            <div className="hero-stats">
              {HERO.stats.map((item, i) => (
                <div key={item.label} className="hero-stat-item">
                  {i > 0 && <div className="hero-stat-divider" />}
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 40, lineHeight: 1 }}>{item.num}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: photo + floating stickers */}
          <div className="hero-photo-wrap">
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{
                width: '88%', height: '88%',
                border: '2px solid var(--ink)',
                borderRadius: '200px 200px 24px 24px',
                overflow: 'hidden',
                background: 'var(--bg-2)',
                boxShadow: '12px 12px 0 var(--sage)',
                transform: 'rotate(-2deg)',
                position: 'relative',
              }}>
                <Image src="/rasya-hidayat.png" alt="Rasya Hidayat" fill style={{ objectFit: 'cover', objectPosition: 'center' }} priority />
              </div>
            </div>

            {/* Emoji circle */}
            <div style={{ position: 'absolute', top: '4%', right: '-2%', transform: 'rotate(8deg)', zIndex: 3, transition: 'transform 0.3s ease', cursor: 'default' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px) rotate(6deg)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'rotate(8deg)' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--sunny)', border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 28, boxShadow: '4px 4px 0 var(--ink)' }}>{HERO.stickerInitial}</div>
            </div>

            {/* Available sticker */}
            <div style={{ position: 'absolute', bottom: '14%', left: '-8%', transform: 'rotate(-6deg)', zIndex: 3, transition: 'transform 0.3s ease', cursor: 'default' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px) rotate(-8deg)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'rotate(-6deg)' }}>
              <div style={{ background: 'white', border: '1.5px solid var(--ink)', borderRadius: 12, padding: '10px 14px', boxShadow: '3px 3px 0 var(--ink)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--sage)', borderRadius: '50%', border: '1.5px solid var(--ink)', animation: 'pulse-ring 2s infinite' }} />
                {HERO.stickerAvailable}
              </div>
            </div>

            {/* Open to work */}
            <div style={{ position: 'absolute', bottom: '-2%', right: '6%', transform: 'rotate(4deg)', zIndex: 3, transition: 'transform 0.3s ease', cursor: 'default' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px) rotate(6deg)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'rotate(4deg)' }}>
              <div style={{ background: 'var(--coral)', color: 'var(--bg)', border: '1.5px solid var(--ink)', padding: '8px 14px', borderRadius: 999, boxShadow: '3px 3px 0 var(--ink)', fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{HERO.stickerWork}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ══════════════════════════════════════════════════════ */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>

      {/* ══ ABOUT ════════════════════════════════════════════════════════ */}
      <section id="about">
        <div className="section-wrap">
          <div className="eyebrow reveal">{ABOUT.eyebrow}</div>
          <h2 className="section-title reveal">{ABOUT.heading} <span className="accent">{ABOUT.headingAccent}</span>.</h2>

          <div className="about-grid reveal">
            {/* Polaroid image stack */}
            <div style={{ position: 'relative', aspectRatio: '4/5' }}>
              <div style={{ position: 'absolute', top: -10, left: '30%', width: 80, height: 24, background: 'rgba(255,200,87,0.7)', border: '1px solid rgba(31,42,36,0.3)', transform: 'rotate(-8deg)', zIndex: 5 }} />
              <div style={{ position: 'absolute', bottom: '8%', right: -10, width: 80, height: 24, background: 'rgba(125,174,194,0.7)', border: '1px solid rgba(31,42,36,0.3)', transform: 'rotate(12deg)', zIndex: 5 }} />
              <div style={{ position: 'absolute', inset: 0, border: '2px solid var(--ink)', borderRadius: 16, background: 'var(--sage)', transform: 'translate(20px,20px) rotate(3deg)' }} />
              <div style={{ position: 'absolute', inset: 0, border: '2px solid var(--ink)', borderRadius: 16, overflow: 'hidden', background: 'var(--bg-2)', transform: 'rotate(-2deg)', boxShadow: '6px 6px 0 var(--ink)' }}>
                <Image src="/rasya-2.jpeg" alt="About photo" fill style={{ objectFit: 'cover', objectPosition: 'top center' }} />
              </div>
            </div>

            {/* Text */}
            <div>
              <p style={{ fontSize: 19, lineHeight: 1.65, marginBottom: 20 }}>{ABOUT.para1}</p>
              <p style={{ fontSize: 19, lineHeight: 1.65, marginBottom: 20 }}>
                {ABOUT.para2start}{' '}
                <span style={{ background: 'linear-gradient(transparent 60%,var(--sunny) 60%)', padding: '0 3px' }}>
                  {ABOUT.para2highlight}
                </span>
                {ABOUT.para2end}
              </p>
              <blockquote style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 28, lineHeight: 1.3, margin: '32px 0', paddingLeft: 24, borderLeft: '3px solid var(--coral)', color: 'var(--ink)' }}>
                &ldquo;{ABOUT.quote}&rdquo;
              </blockquote>
              <p style={{ fontSize: 19, lineHeight: 1.65 }}>{ABOUT.para3}</p>
              <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1.5px dashed var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-soft)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 18 }}>// shipped at</div>
                <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
                  {ABOUT.shippedAt.map((name) => (
                    <span key={name} style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.02em', opacity: 0.55, textTransform: 'uppercase', transition: 'opacity 0.2s ease', cursor: 'default' }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '1')}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '0.55')}>{name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXPERIENCE & EDUCATION ═══════════════════════════════════════ */}
      <section id="experience">
        <div className="section-wrap">
          <div className="section-hdr" style={{ marginBottom: 48 }}>
            <div className="reveal">
              <div className="eyebrow">{EXPERIENCE_SECTION.eyebrow}</div>
              <h2 className="section-title">{EXPERIENCE_SECTION.heading} <span className="accent">{EXPERIENCE_SECTION.headingAccent}</span>.</h2>
            </div>
            <p className="reveal" style={{ maxWidth: 380, color: 'var(--ink-soft)', fontSize: 17 }}>
              {EXPERIENCE_SECTION.description}
            </p>
          </div>

          <div className="resume-grid reveal">
            {/* Work */}
            <div className="resume-col">
              <div style={{ background: 'var(--ink)', color: 'var(--bg)', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2.5px solid var(--ink)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>{EXPERIENCE_SECTION.workLabel}</h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', padding: '4px 10px', background: 'var(--coral)', color: 'white' }}>{EXPERIENCE_SECTION.workBadge}</span>
              </div>
              {WORK.map((item) => (
                <div key={item.company} className="exp-item">
                  <div style={{ width: 64, height: 64, border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, flexShrink: 0, lineHeight: 1, textAlign: 'center', padding: 4, ...expLogoStyle(item.logoClass) }}>{item.logo}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: 2 }}>{item.role}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-soft)', marginBottom: 8, flexWrap: 'wrap' }}>
                      <span>{item.company}</span><span style={{ opacity: 0.4 }}>·</span>
                      <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{item.dates}</span>
                      {item.current && <span style={{ background: 'var(--sage)', color: 'white', padding: '2px 8px', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Current</span>}
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{item.blurb}</div>
                    {item.stack.length > 0 && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                        {item.stack.map((s) => <span key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', background: 'var(--bg-2)', border: '1px solid var(--line)', color: 'var(--ink)' }}>{s}</span>)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="resume-col">
              <div style={{ background: 'var(--ink)', color: 'var(--bg)', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2.5px solid var(--ink)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>{EXPERIENCE_SECTION.eduLabel}</h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', padding: '4px 10px', background: 'var(--sage)', color: 'white' }}>{EXPERIENCE_SECTION.eduBadge}</span>
              </div>
              {EDUCATION.map((item) => (
                <div key={item.company} className="exp-item">
                  <div style={{ width: 64, height: 64, border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, flexShrink: 0, lineHeight: 1, textAlign: 'center', padding: 4, ...expLogoStyle(item.logoClass) }}>{item.logo}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: 2 }}>{item.role}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-soft)', marginBottom: 8, flexWrap: 'wrap' }}>
                      <span>{item.company}</span><span style={{ opacity: 0.4 }}>·</span>
                      <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{item.dates}</span>
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{item.blurb}</div>
                    {item.stack.length > 0 && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                        {item.stack.map((s) => <span key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', background: 'var(--bg-2)', border: '1px solid var(--line)', color: 'var(--ink)' }}>{s}</span>)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROJECTS ═════════════════════════════════════════════════════ */}
      <section id="projects">
        <div className="section-wrap">
          <div className="section-hdr" style={{ marginBottom: 60 }}>
            <div className="reveal">
              <div className="eyebrow">{PROJECTS_SECTION.eyebrow}</div>
              <h2 className="section-title">{PROJECTS_SECTION.heading} <span className="accent">{PROJECTS_SECTION.headingAccent}</span>.</h2>
            </div>
            <p className="reveal" style={{ maxWidth: 380, color: 'var(--ink-soft)', fontSize: 17 }}>
              {PROJECTS_SECTION.description}
            </p>
          </div>

          {/* Filter */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }} className="reveal">
            {(['all', 'product', 'brand', 'play'] as const).map((key) => (
              <button key={key} className={`filter-pill${filter === key ? ' active' : ''}`} onClick={() => setFilter(key)}>
                {key === 'all' ? 'All' : key === 'play' ? 'Playground' : key.charAt(0).toUpperCase() + key.slice(1)}
                <span style={{ marginLeft: 6, opacity: 0.6, fontSize: 12 }}>{counts[key]}</span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {filter === 'all' ? (
            <div className="bento-grid">
              {PROJECTS.map((project, i) => (
                <div key={project.id} className="reveal">
                  <Link href={`/projects/${project.id}`} className="project-card" style={{ width: '100%', height: '100%' }}>
                    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderBottom: '1.5px solid var(--ink)', minHeight: 0 }}>
                      {project.image
                        ? <Image src={project.image} alt={project.name} fill style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                        : <div style={{ position: 'absolute', inset: 0 }}>{CARD_ART[i]}</div>
                      }
                      <div style={{ position: 'absolute', top: 14, left: 16, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, color: 'var(--ink)', background: 'white', width: 36, height: 36, borderRadius: 0, border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 0, background: 'var(--ink)', color: 'var(--bg)', width: 'fit-content' }}>
                        {project.category === 'play' ? 'Playground' : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, lineHeight: 1.1, color: 'var(--ink)' }}>{project.name}</h3>
                      <p style={{ color: 'var(--ink-soft)', fontSize: 14, lineHeight: 1.5 }}>{project.description}</p>
                      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, fontSize: 12, color: 'var(--ink-soft)' }}>
                        <span>{project.year}</span>
                        <span style={{ fontWeight: 600, color: 'var(--ink)' }}>Case study →</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 18 }}>
              {filteredProjects.map((project, i) => (
                <div key={project.id} className="reveal">
                  <Link href={`/projects/${project.id}`} className="project-card" style={{ width: '100%', minHeight: 320 }}>
                    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderBottom: '1.5px solid var(--ink)', minHeight: 160 }}>
                      {project.image
                        ? <Image src={project.image} alt={project.name} fill style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                        : <div style={{ position: 'absolute', inset: 0 }}>{CARD_ART[PROJECTS.findIndex((p) => p.id === project.id)]}</div>
                      }
                      <div style={{ position: 'absolute', top: 14, left: 16, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, color: 'var(--ink)', background: 'white', width: 36, height: 36, borderRadius: 0, border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 0, background: 'var(--ink)', color: 'var(--bg)', width: 'fit-content' }}>
                        {project.category === 'play' ? 'Playground' : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, lineHeight: 1.1, color: 'var(--ink)' }}>{project.name}</h3>
                      <p style={{ color: 'var(--ink-soft)', fontSize: 14, lineHeight: 1.5 }}>{project.description}</p>
                      <div style={{ marginTop: 'auto', paddingTop: 12, fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>Case study →</div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ ACHIEVEMENTS ═════════════════════════════════════════════════ */}
      <section id="achievements">
        <div className="section-wrap">
          <div className="section-hdr" style={{ marginBottom: 60 }}>
            <div className="reveal">
              <div className="eyebrow">{ACHIEVEMENTS_SECTION.eyebrow}</div>
              <h2 className="section-title">{ACHIEVEMENTS_SECTION.heading} <span className="accent">{ACHIEVEMENTS_SECTION.headingAccent}</span>.</h2>
            </div>
            <p className="reveal" style={{ maxWidth: 380, color: 'var(--ink-soft)', fontSize: 17 }}>
              {ACHIEVEMENTS_SECTION.description}
            </p>
          </div>

          {/* Stats strip */}
          <div className="stats-strip reveal">
            {STATS_STRIP.map((s) => (
              <div key={s.key} className="stat-cell">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.85, marginBottom: 14 }}>{s.key}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(48px,5vw,72px)', lineHeight: 1, letterSpacing: '-0.04em' }}>{s.big}</div>
                <div style={{ marginTop: 10, fontSize: 12, fontFamily: 'var(--font-mono)', opacity: 0.85, lineHeight: 1.4 }}>{s.lab}</div>
              </div>
            ))}
          </div>

          {/* Tiles */}
          <div className="ach-grid reveal">
            {ACHIEVEMENTS.map((ach, i) => (
              <div key={ach.title} className="ach-tile">
                <div style={{ ...ACH_YEAR_STYLES[i], borderRight: '2.5px solid var(--ink)', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', padding: '16px 14px', position: 'relative', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
                  <span style={{ position: 'absolute', top: 12, left: 14, fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 500, opacity: 0.6 }}>//</span>
                  {ach.year}
                </div>
                <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12, position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 20, lineHeight: 1.05, color: 'var(--ink)', letterSpacing: '-0.025em', textTransform: 'uppercase' }}>{ach.title}</div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', padding: '4px 8px', background: 'var(--ink)', color: 'var(--bg)', flexShrink: 0 }}>{ach.tag}</span>
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--ink-soft)', fontFamily: 'var(--font-mono)' }}>{ach.detail}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink)', opacity: 0.4, letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', textAlign: 'right' }}>/ {String(i + 1).padStart(2, '0')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ═══════════════════════════════════════════════════ */}
      <section>
        <div className="section-wrap">
          <div className="cta-banner reveal">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(238,247,240,0.1)', border: '2px solid rgba(238,247,240,0.35)', padding: '8px 14px', borderRadius: 0, fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24, boxShadow: '3px 3px 0 rgba(238,247,240,0.15)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--sage)', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
                {CTA.badge}
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(48px,6.5vw,92px)', lineHeight: 0.95, letterSpacing: '-0.04em', textTransform: 'uppercase', marginBottom: 24 }}>
                {CTA.heading1}<br />{CTA.heading2} <span style={{ color: 'var(--coral)' }}>{CTA.headingAccent}</span>.
              </h2>
              <p style={{ fontSize: 18, color: 'rgba(238,247,240,0.75)', maxWidth: 480, lineHeight: 1.55, marginBottom: 32 }}>
                {CTA.description}
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href={CTA.btnPrimary.href} style={{ background: 'var(--coral)', color: 'var(--ink)', padding: '16px 28px', border: '2.5px solid var(--ink)', borderRadius: 0, fontFamily: 'inherit', fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'transform 0.18s ease, box-shadow 0.18s ease', boxShadow: '4px 4px 0 var(--sage)' }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translate(-3px,-3px)'; el.style.boxShadow = '7px 7px 0 var(--sage)' }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '4px 4px 0 var(--sage)' }}>{CTA.btnPrimary.label}</a>
                <a href={CTA.btnGhost.href} style={{ background: 'transparent', color: 'var(--bg)', padding: '16px 28px', border: '2.5px solid rgba(238,247,240,0.5)', borderRadius: 0, fontFamily: 'inherit', fontWeight: 600, fontSize: 15, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'transform 0.18s ease, box-shadow 0.18s ease', boxShadow: '4px 4px 0 rgba(238,247,240,0.2)' }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translate(-3px,-3px)'; el.style.boxShadow = '7px 7px 0 rgba(238,247,240,0.3)' }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '4px 4px 0 rgba(238,247,240,0.2)' }}>{CTA.btnGhost.label}</a>
              </div>
            </div>
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {CTA.services.map((card) => (
                <div key={card.num} style={{ background: 'rgba(238,247,240,0.06)', border: '2px solid rgba(238,247,240,0.35)', borderRadius: 0, padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16, boxShadow: '4px 4px 0 rgba(238,247,240,0.15)', transition: 'transform 0.18s ease, box-shadow 0.18s ease', cursor: 'default' }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translate(-3px,-3px)'; el.style.boxShadow = '7px 7px 0 rgba(238,247,240,0.25)' }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '4px 4px 0 rgba(238,247,240,0.15)' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 0, background: card.bg, color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, flexShrink: 0, border: '2px solid rgba(31,42,36,0.4)' }}>{card.num}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sunny)', letterSpacing: '0.1em', marginBottom: 4 }}>// available</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{card.ttl}</div>
                    <div style={{ fontSize: 13, color: 'rgba(238,247,240,0.6)', lineHeight: 1.4 }}>{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══════════════════════════════════════════════════════ */}
      <section id="contact">
        <div className="section-wrap">
          <div className="contact-grid">
            {/* Left */}
            <div className="reveal">
              <div className="eyebrow">{CONTACT.eyebrow}</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(48px,6vw,84px)', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
                {CONTACT.heading}<br /><span style={{ color: 'var(--coral)' }}>{CONTACT.headingAccent}</span>
              </h2>
              <p style={{ fontSize: 18, color: 'var(--ink-soft)', margin: '28px 0 36px', maxWidth: 420 }}>
                {CONTACT.description}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {CONTACT.channels.map((ch, i) => (
                  <a key={i} href={ch.href} className="channel" target={ch.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    <div style={{ width: 42, height: 42, borderRadius: 0, background: ch.bg, color: ch.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '2px solid var(--ink)', fontWeight: 700, fontSize: 15 }}>{ch.ic}</div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{ch.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 16 }}>{ch.value}</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: 18 }}>↗</div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: contact form */}
            <div className="contact-form reveal">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--sage)', border: '2px solid var(--ink)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: 'white', animation: 'pop 0.4s cubic-bezier(.2,1.5,.5,1)' }}>✓</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 36, marginBottom: 12 }}>Thanks, {formState.name.split(' ')[0]}!</h3>
                  <p style={{ color: 'var(--ink-soft)' }}>Your note is in. I&apos;ll write back within 48 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 32, marginBottom: 24 }}>{CONTACT.formTitle}</div>

                  <div className={`form-field${formErrors.name ? ' error' : ''}`} style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your name</label>
                    <input type="text" placeholder="e.g. Ada Lovelace" value={formState.name}
                      onChange={(e) => { setFormState((s) => ({ ...s, name: e.target.value })); setFormErrors((err) => ({ ...err, name: '' })) }} />
                    {formErrors.name && <div style={{ color: 'var(--coral)', fontSize: 12, marginTop: 4, fontWeight: 600 }}>{formErrors.name}</div>}
                  </div>

                  <div className={`form-field${formErrors.email ? ' error' : ''}`} style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Email</label>
                    <input type="email" placeholder="you@somewhere.cool" value={formState.email}
                      onChange={(e) => { setFormState((s) => ({ ...s, email: e.target.value })); setFormErrors((err) => ({ ...err, email: '' })) }} />
                    {formErrors.email && <div style={{ color: 'var(--coral)', fontSize: 12, marginTop: 4, fontWeight: 600 }}>{formErrors.email}</div>}
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>I&apos;d like to chat about…</label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {CONTACT.formTopics.map((t) => (
                        <button type="button" key={t} className={`chip-btn${topics.includes(t) ? ' selected' : ''}`} onClick={() => toggleTopic(t)}>{t}</button>
                      ))}
                    </div>
                  </div>

                  <div className={`form-field${formErrors.message ? ' error' : ''}`} style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your message</label>
                    <textarea rows={5} placeholder="Tell me a bit about what you're working on…" value={formState.message}
                      onChange={(e) => { setFormState((s) => ({ ...s, message: e.target.value })); setFormErrors((err) => ({ ...err, message: '' })) }} />
                    {formErrors.message && <div style={{ color: 'var(--coral)', fontSize: 12, marginTop: 4, fontWeight: 600 }}>{formErrors.message}</div>}
                  </div>

                  <button type="submit" disabled={submitting} style={{ width: '100%', background: 'var(--coral)', color: 'var(--ink)', border: '2.5px solid var(--ink)', padding: 16, borderRadius: 0, fontFamily: 'inherit', fontWeight: 700, fontSize: 16, cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.5 : 1, transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8, boxShadow: '4px 4px 0 var(--ink)' }}>
                    {submitting ? 'Sending… ⏳' : 'Send it →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════════════════════ */}
      <footer style={{ marginTop: 60, padding: '60px 6vw 40px', textAlign: 'center', borderTop: '1.5px dashed var(--line)', position: 'relative', zIndex: 2 }}>
        <div className="big-sig">{FOOTER.sig}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, fontSize: 13, color: 'var(--ink-soft)', marginTop: -40 }}>
          <div>{FOOTER.copyright}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--ink)' }}>{FOOTER.tagline}</div>
          <div>{FOOTER.location}</div>
        </div>
      </footer>

    </div>
  )
}
