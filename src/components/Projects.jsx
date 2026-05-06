import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id: '001',
    tag: 'Residential',
    title: 'Riverside Meadows Subdivision',
    location: 'Kathmandu Valley',
    year: '2023',
    desc: '48-lot residential subdivision with full road network, utility corridors, stormwater retention, and municipal permit coordination.',
    color: '#1a2e1a',
    accent: '#4ade80',
    metrics: ['48 lots', '12 km roads', '18 months'],
  },
  {
    id: '002',
    tag: 'Infrastructure',
    title: 'Northern Bypass Corridor',
    location: 'Banepa–Dhulikhel',
    year: '2022',
    desc: '6.2 km two-lane highway realignment through mountainous terrain with stormwater channels, retaining walls, and traffic signal design.',
    color: '#1a1a2e',
    accent: '#818cf8',
    metrics: ['6.2 km', '3 tunnels', '24 months'],
  },
  {
    id: '003',
    tag: 'Commercial',
    title: 'Apex Business Park',
    location: 'Lalitpur, Nepal',
    year: '2023',
    desc: 'Site grading, access roads, and utility master plan for a 12-hectare mixed-use commercial development serving 40+ businesses.',
    color: '#2e1a0e',
    accent: '#fb923c',
    metrics: ['12 ha site', '40+ tenants', '20 months'],
  },
  {
    id: '004',
    tag: 'Government',
    title: 'Municipal Stormwater Upgrade',
    location: 'Pokhara Metropolitan',
    year: '2024',
    desc: 'Detention basin redesign and pipe network replacement for a flood-prone urban catchment serving 15,000 residents.',
    color: '#0e1a2e',
    accent: '#38bdf8',
    metrics: ['15k residents', '8 km network', '16 months'],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>SELECTED WORK</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '0.02em', lineHeight: 0.9 }}>
              PROJECTS
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em' }}
          >
            {projects.length} FEATURED / 200+ TOTAL
          </motion.p>
        </div>

        {/* Projects */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === p.id ? p.color : 'var(--bg-3)',
                border: `1px solid ${hovered === p.id ? p.accent + '40' : 'var(--line)'}`,
                padding: '2rem',
                transition: 'all 0.35s ease',
                cursor: 'default',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {/* Top row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  padding: '3px 10px',
                  border: `1px solid ${hovered === p.id ? p.accent + '60' : 'var(--line-bright)'}`,
                  color: hovered === p.id ? p.accent : 'var(--muted)',
                  letterSpacing: '0.15em',
                  transition: 'all 0.3s',
                }}>{p.tag.toUpperCase()}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.1em' }}>{p.year}</span>
              </div>

              {/* Project ID */}
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: hovered === p.id ? p.accent + '20' : 'var(--line)', lineHeight: 1, userSelect: 'none', transition: 'color 0.3s' }}>
                #{p.id}
              </div>

              {/* Title */}
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '0.04em', marginBottom: 4, transition: 'color 0.2s' }}>
                  {p.title.toUpperCase()}
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em' }}>{p.location.toUpperCase()}</div>
              </div>

              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.7, fontWeight: 300, flexGrow: 1 }}>{p.desc}</p>

              {/* Metrics */}
              <div style={{ display: 'flex', gap: 16, borderTop: `1px solid ${hovered === p.id ? p.accent + '30' : 'var(--line)'}`, paddingTop: '1rem', transition: 'border-color 0.3s' }}>
                {p.metrics.map((m, mi) => (
                  <div key={mi}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: hovered === p.id ? p.accent : 'var(--white)', transition: 'color 0.3s' }}>{m}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: hovered === p.id ? p.accent : 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', transition: 'color 0.3s' }}>
                <span>VIEW CASE STUDY</span>
                <ArrowUpRight size={11} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
