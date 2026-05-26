import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PROJECTS } from '@/app/data'
import type { Metadata } from 'next'

// ─── Static params ────────────────────────────────────────────────────────────
export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }))
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = PROJECTS.find((p) => p.id === id)
  return {
    title: project
      ? `${project.name} — Rasya Hidayat`
      : 'Project Not Found',
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const W = 'var(--font-mono)'

function ScreenshotSlot({ n }: { n: number }) {
  return (
    <div className="screenshot-slot">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
        stroke="#AAAAAA" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 18h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v10.5a1.5 1.5 0 0 0 1.5 1.5Z" />
      </svg>
      <span style={{ fontFamily: W, fontSize: '0.65rem', fontWeight: 700, color: '#AAAAAA', letterSpacing: '0.12em' }}>
        SCREENSHOT {n}
      </span>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) notFound()

  const currentIndex = PROJECTS.findIndex((p) => p.id === id)
  const prev = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null
  const next = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ── NAV BAR ─────────────────────────────────────── */}
      <header style={{ borderBottom: '3px solid #111', position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 50 }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 2.5rem',
          height: 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.05em', textDecoration: 'none', color: 'inherit' }}>
            RASYA.
          </Link>
          <Link href="/#projects" style={{ fontFamily: W, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: '#666', textDecoration: 'none' }}>
            ← BACK TO WORK
          </Link>
        </div>
      </header>

      {/* ── PROJECT HEADER ──────────────────────────────── */}
      <div style={{ background: '#111', borderBottom: '3px solid #111' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '3rem 2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <span className="b-label" style={{ background: 'var(--yellow)', color: '#111' }}>
              PROJECT {project.id} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            {project.featured && (
              <span className="b-label">★ FEATURED</span>
            )}
            <span className="b-label">{project.year}</span>
          </div>

          <h1 className="display" style={{
            fontSize: 'clamp(3.5rem, 8vw, 9rem)',
            color: '#fff', marginBottom: '1rem', lineHeight: 0.92,
          }}>
            {project.name}
          </h1>

          <p style={{ fontFamily: W, fontSize: '1rem', color: 'rgba(255,255,255,0.55)', maxWidth: 640, lineHeight: 1.6 }}>
            {project.tagline}
          </p>
        </div>
      </div>

      {/* ── MAIN CONTENT ────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2.5rem' }}>

        {/* Hero image */}
        <div style={{ position: 'relative', marginTop: '-3px', height: 480, border: '3px solid #111', borderTop: 'none', overflow: 'hidden' }}>
          {project.image ? (
            <Image src={project.image} alt={project.name} fill style={{ objectFit: 'cover', objectPosition: 'top center' }} priority />
          ) : (
            <div style={{ height: '100%', background: '#EEEEE8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 20, border: '2px dashed #CCCCC0' }} />
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#BBBBBB" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 18h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v10.5a1.5 1.5 0 0 0 1.5 1.5Z" />
              </svg>
              <span style={{ fontFamily: W, fontSize: '0.72rem', fontWeight: 700, color: '#BBBBBB', letterSpacing: '0.15em' }}>NO IMAGE</span>
            </div>
          )}
        </div>

        {/* Overview + meta */}
        <div className="detail-section detail-overview" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <span className="b-label">OVERVIEW</span>
            </div>
            <p style={{ fontFamily: W, fontSize: '0.95rem', color: '#444', lineHeight: 1.75, maxWidth: 640 }}>
              {project.longDescription}
            </p>
          </div>

          {/* Details card */}
          <div style={{ border: '3px solid #111', boxShadow: '5px 5px 0 #111', background: '#fff', minWidth: 260 }}>
            {[
              { label: 'ROLE',     value: project.role     },
              { label: 'DURATION', value: project.duration  },
              { label: 'YEAR',     value: project.year      },
              { label: 'STATUS',   value: project.url !== '#' ? 'LIVE' : 'INTERNAL' },
            ].map((row, i) => (
              <div key={row.label} style={{
                padding: '0.9rem 1.25rem',
                borderBottom: i < 3 ? '2px solid #111' : 'none',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem',
              }}>
                <span style={{ fontFamily: W, fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', color: '#999' }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: W, fontSize: '0.82rem', fontWeight: 700, color: '#111' }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Challenge / Solution */}
        <div className="detail-section detail-challenge" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          <div style={{ padding: '2.5rem', background: '#111', color: '#fff', border: '3px solid #111' }}>
            <span className="b-tag" style={{ marginBottom: '1.25rem', display: 'inline-block' }}>THE CHALLENGE</span>
            <p style={{ fontFamily: W, fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
              {project.challenge}
            </p>
          </div>
          <div style={{ padding: '2.5rem', background: 'var(--yellow)', border: '3px solid #111', borderLeft: 'none' }}>
            <span className="b-label" style={{ marginBottom: '1.25rem', display: 'inline-block' }}>THE SOLUTION</span>
            <p style={{ fontFamily: W, fontSize: '0.9rem', color: '#444', lineHeight: 1.7 }}>
              {project.solution}
            </p>
          </div>
        </div>

        {/* Impact */}
        <div className="detail-section">
          <span className="b-label" style={{ marginBottom: '1.25rem', display: 'inline-block' }}>IMPACT & OUTCOME</span>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2.8vw, 2.5rem)',
            lineHeight: 1.2, maxWidth: 820, color: '#111',
          }}>
            {project.impact}
          </p>
        </div>

        {/* Tech stack */}
        <div className="detail-section">
          <span className="b-label" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>TECH STACK</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.tech.map((t) => (
              <span key={t} className="skill-tag" style={{ fontSize: '0.82rem', padding: '0.4rem 1rem' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Screenshots */}
        <div className="detail-section">
          <span className="b-label" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>SCREENSHOTS</span>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${project.screenshotCount}, 1fr)`, gap: '0.75rem' }}>
            {Array.from({ length: project.screenshotCount }).map((_, i) => (
              <ScreenshotSlot key={i} n={i + 1} />
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="detail-section" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {project.url !== '#' && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-yellow">
              VIEW LIVE DEMO ↗
            </a>
          )}
          {project.github !== '#' && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-black">
              VIEW ON GITHUB ↗
            </a>
          )}
        </div>
      </div>

      {/* ── PREV / NEXT NAVIGATION ──────────────────────── */}
      <div style={{ borderTop: '3px solid #111', marginTop: '4rem' }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0,
        }}>
          {prev ? (
            <Link href={`/projects/${prev.id}`} style={{
              borderRight: '3px solid #111', padding: '2rem 2.5rem',
              textDecoration: 'none', color: 'inherit', display: 'block',
              transition: 'background 0.12s',
            }}
              onMouseEnter={undefined}
            >
              <p style={{ fontFamily: W, fontSize: '0.65rem', fontWeight: 700, color: '#999', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                ← PREV PROJECT
              </p>
              <p className="display" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', color: '#111' }}>{prev.name}</p>
            </Link>
          ) : (
            <div style={{ borderRight: '3px solid #111' }} />
          )}

          {next ? (
            <Link href={`/projects/${next.id}`} style={{
              padding: '2rem 2.5rem', textAlign: 'right',
              textDecoration: 'none', color: 'inherit', display: 'block',
              transition: 'background 0.12s',
            }}>
              <p style={{ fontFamily: W, fontSize: '0.65rem', fontWeight: 700, color: '#999', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                NEXT PROJECT →
              </p>
              <p className="display" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', color: '#111' }}>{next.name}</p>
            </Link>
          ) : (
            <div>
              <Link href="/#projects" style={{
                padding: '2rem 2.5rem', textAlign: 'right', display: 'block',
                textDecoration: 'none', color: 'inherit',
              }}>
                <p style={{ fontFamily: W, fontSize: '0.65rem', fontWeight: 700, color: '#999', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                  ALL DONE →
                </p>
                <p className="display" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', color: '#111' }}>Back to Portfolio</p>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <footer style={{
        background: '#111', borderTop: '3px solid #111',
        padding: '1.25rem 2.5rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'rgba(255,255,255,0.2)', textDecoration: 'none' }}>
          RASYA HIDAYAT
        </Link>
        <span style={{ fontFamily: W, fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.12em' }}>
          © 2026
        </span>
      </footer>

    </div>
  )
}
