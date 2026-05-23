import { motion } from 'framer-motion'
import { ArrowDownRight, MapPin } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 2rem 4rem', position: 'relative', overflow: 'hidden' }}>

      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(var(--line) 1px, transparent 1px),
          linear-gradient(90deg, var(--line) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '800px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(200,240,74,0.06) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none',
      }} />

      {/* Top-right corner decoration */}
      <div style={{ position: 'absolute', top: '80px', right: '2rem', zIndex: 1, textAlign: 'right' }}>
        <motion.div {...fadeUp(0.3)} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.2em', lineHeight: 2 }}>
          <div>EST. 2012</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
            <MapPin size={10} />
            <span>DALLAS, TEXAS</span>
          </div>
          <div style={{ width: 40, height: 1, background: 'var(--line-bright)', marginLeft: 'auto', marginTop: 8 }} />
        </motion.div>
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

        {/* Eyebrow */}
        <motion.div {...fadeUp(0.1)} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
          <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>
            FULL-SERVICE CIVIL ENGINEERING
          </span>
        </motion.div>

        {/* Big headline */}
        <motion.h1 {...fadeUp(0.2)} style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(64px, 12vw, 160px)',
          lineHeight: 0.9,
          letterSpacing: '0.02em',
          color: 'var(--white)',
          marginBottom: '0.2em',
        }}>
          BUILDING<br />
          <span style={{ color: 'var(--accent)', WebkitTextStroke: '0px' }}>THE</span><br />
          FUTURE
        </motion.h1>

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
          <motion.p {...fadeUp(0.4)} style={{ maxWidth: 380, color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, fontWeight: 300 }}>
            Expert civil engineering design, permitting, and project oversight for developers, municipalities, and builders across the United States.
          </motion.p>

          <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'var(--accent)', color: '#0a0a0a',
                border: 'none', padding: '14px 28px',
                fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
                letterSpacing: '0.12em', display: 'flex', alignItems: 'center', gap: 8,
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              START A PROJECT <ArrowDownRight size={14} />
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'transparent', color: 'var(--white)',
                border: '1px solid var(--line-bright)', padding: '14px 28px',
                fontFamily: 'var(--font-mono)', fontSize: 12,
                letterSpacing: '0.12em', transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--line-bright)'}
            >
              OUR WORK
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        style={{
          position: 'relative', zIndex: 1,
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid var(--line)',
          marginTop: '4rem',
          maxWidth: '1200px', width: '100%', margin: '4rem auto 0',
        }}
      >
        {[
          { num: '300+', label: 'Projects Completed' },
          { num: '12+', label: 'Years Experience' },
          { num: '97%', label: 'Permit Approval Rate' },
          { num: '80+', label: 'Clients Served' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '1.5rem',
            borderRight: i < 3 ? '1px solid var(--line)' : 'none',
          }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--accent)', letterSpacing: '0.02em' }}>{s.num}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', marginTop: 4 }}>{s.label.toUpperCase()}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
