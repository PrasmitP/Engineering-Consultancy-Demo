import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  { num: '01', title: 'Initial Consultation', desc: 'We review your site, understand your goals, and outline regulatory requirements, feasibility, and realistic timelines.' },
  { num: '02', title: 'Proposal & Contract', desc: 'You receive a clear scope of work, itemized cost estimate, and deliverables list. Fixed-price or hourly — your choice.' },
  { num: '03', title: 'Engineering & Design', desc: 'Our licensed PEs produce CAD drawings, utility plans, drainage models, structural calculations, and full permit documentation.' },
  { num: '04', title: 'Permitting', desc: 'We manage all agency submissions, coordinate with city and environmental bodies, and respond to review comments until approvals are secured.' },
  { num: '05', title: 'Construction Support', desc: 'We inspect work in the field, manage RFIs, verify construction meets approved plans, and issue final compliance certifications.' },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)', background: 'var(--bg-2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6rem', alignItems: 'start' }}>

          {/* Left sticky label */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
                <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>HOW WE WORK</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 5vw, 64px)', letterSpacing: '0.02em', lineHeight: 0.9, marginBottom: '2rem' }}>
                OUR<br />PROCESS
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300 }}>
                Every project follows a structured workflow — giving clients full transparency and predictable outcomes from day one.
              </p>

              {/* Vertical progress line */}
              <div style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 1, height: 80, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em' }}>5 STAGES</span>
              </div>
            </motion.div>
          </div>

          {/* Right: steps */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.12 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'grid', gridTemplateColumns: '80px 1fr',
                  gap: '2rem', padding: '2.5rem 0',
                  borderBottom: '1px solid var(--line)',
                  alignItems: 'start',
                }}
                onMouseEnter={e => {
                  e.currentTarget.querySelector('.step-num').style.color = 'var(--accent)'
                  e.currentTarget.querySelector('.step-num').style.borderColor = 'var(--accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.querySelector('.step-num').style.color = 'var(--muted)'
                  e.currentTarget.querySelector('.step-num').style.borderColor = 'var(--line-bright)'
                }}
              >
                <div className="step-num" style={{
                  fontFamily: 'var(--font-display)', fontSize: 28,
                  color: 'var(--muted)', letterSpacing: '0.05em',
                  border: '1px solid var(--line-bright)',
                  width: 56, height: 56,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'color 0.2s, border-color 0.2s',
                  flexShrink: 0,
                }}>{step.num}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.05em', marginBottom: '0.75rem' }}>{step.title.toUpperCase()}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300 }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { .process-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  )
}
