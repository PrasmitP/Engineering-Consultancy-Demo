import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Map, Construction, Droplets, Building2, FileCheck, HardHat, ArrowUpRight } from 'lucide-react'

const services = [
  { icon: Map, label: 'Land Development', num: '01', desc: 'Site grading, utility layout, subdivision design, and zoning compliance for residential and commercial land projects of any scale.' },
  { icon: Construction, label: 'Roads & Highways', num: '02', desc: 'Geometric design, pavement analysis, and traffic engineering for roads, intersections, and major highway corridors.' },
  { icon: Droplets, label: 'Drainage & Stormwater', num: '03', desc: 'Hydrological analysis, retention/detention system design, and regulatory-compliant stormwater management plans.' },
  { icon: Building2, label: 'Structural Engineering', num: '04', desc: 'Foundation design, retaining walls, bridges, and comprehensive structural analysis for civil and commercial structures.' },
  { icon: FileCheck, label: 'Permitting & Approvals', num: '05', desc: 'End-to-end management of zoning, construction, environmental, and utility approvals with government agencies.' },
  { icon: HardHat, label: 'Construction Oversight', num: '06', desc: 'On-site inspection, contractor coordination, and code-compliance monitoring throughout all construction phases.' },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>WHAT WE DO</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '0.02em', lineHeight: 0.9 }}>
              OUR<br />SERVICES
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ maxWidth: 300, color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300, paddingTop: '1rem' }}
          >
            Full-spectrum civil engineering expertise — from the first site visit to the final construction sign-off.
          </motion.p>
        </div>

        {/* Services grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 0, border: '1px solid var(--line)' }}>
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  padding: '2.5rem',
                  borderRight: (i % 3 !== 2) ? '1px solid var(--line)' : 'none',
                  borderBottom: i < 3 ? '1px solid var(--line)' : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'background 0.3s',
                  cursor: 'default',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-dim2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Number */}
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, color: 'var(--line-bright)', position: 'absolute', top: 16, right: 20, lineHeight: 1, userSelect: 'none' }}>{s.num}</div>

                <div style={{
                  width: 40, height: 40,
                  border: '1px solid var(--line-bright)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}>
                  <Icon size={18} color="var(--accent)" />
                </div>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.05em', marginBottom: '0.75rem' }}>{s.label.toUpperCase()}</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300 }}>{s.desc}</p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: '1.5rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em' }}>
                  <span>LEARN MORE</span>
                  <ArrowUpRight size={12} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
