import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link, Mail } from 'lucide-react'

const team = [
  { initials: 'RN', name: 'Rajesh Niroula', role: 'Principal Engineer, PE', specialty: 'Land Development & Transportation', exp: '15+ yrs', color: '#C8F04A', bg: '#1a1f0a' },
  { initials: 'SN', name: 'Sunita Niroula', role: 'Structural Lead, PE', specialty: 'Bridges, Retaining Walls & Foundations', exp: '12+ yrs', color: '#38bdf8', bg: '#0a1520' },
  { initials: 'AK', name: 'Arun Karki', role: 'Senior CAD Designer', specialty: 'AutoCAD Civil 3D, BIM & Grading', exp: '10+ yrs', color: '#818cf8', bg: '#11112a' },
  { initials: 'PM', name: 'Priya Maharjan', role: 'Project Manager', specialty: 'Permitting, Schedules & Client Liaison', exp: '8+ yrs', color: '#fb923c', bg: '#1f1208' },
]

export default function Team() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="team" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)', background: 'var(--bg-2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
            <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>THE PEOPLE</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '0.02em', lineHeight: 0.9 }}>
            OUR TEAM
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'var(--bg-3)',
                border: '1px solid var(--line)',
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = member.color + '60'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--line)'}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: member.color, opacity: 0.6 }} />

              {/* Avatar */}
              <div style={{
                width: 64, height: 64,
                background: member.bg,
                border: `1px solid ${member.color}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.5rem',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: member.color, letterSpacing: '0.05em' }}>{member.initials}</span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.04em', marginBottom: 4 }}>{member.name.toUpperCase()}</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: member.color, letterSpacing: '0.12em', marginBottom: '1rem' }}>{member.role.toUpperCase()}</div>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.7, fontWeight: 300, marginBottom: '1.5rem' }}>{member.specialty}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>{member.exp} EXP.</span>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Link size={14} color="var(--muted)" style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = member.color}
                    onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                  />
                  <Mail size={14} color="var(--muted)" style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = member.color}
                    onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
