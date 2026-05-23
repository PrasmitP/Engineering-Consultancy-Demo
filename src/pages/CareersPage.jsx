import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Careers from '../components/Careers'
import Footer from '../components/Footer'

export default function CareersPage() {
  return (
    <>
      {/* Page navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'sticky', top: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 2rem', height: '64px',
          background: 'rgba(10,10,10,0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32,
            border: '1.5px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: 'rotate(45deg)',
          }}>
            <span style={{ transform: 'rotate(-45deg)', fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--accent)' }}>C</span>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.05em', color: 'var(--white)', lineHeight: 1 }}>CIVIL ENGINEERING</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)', letterSpacing: '0.2em', lineHeight: 1 }}>LLC</div>
          </div>
        </Link>

        {/* Back link */}
        <Link
          to="/"
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--muted)', letterSpacing: '0.15em',
            textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
        >
          <ArrowLeft size={13} />
          BACK TO HOME
        </Link>
      </motion.nav>

      {/* Page hero banner */}
      <div style={{
        borderBottom: '1px solid var(--line)',
        padding: '5rem 2rem 4rem',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `
            linear-gradient(var(--line) 1px, transparent 1px),
            linear-gradient(90deg, var(--line) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '40%', transform: 'translate(-50%, -50%)',
          width: '600px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(200,240,74,0.05) 0%, transparent 70%)',
          zIndex: 0, pointerEvents: 'none',
        }} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
            <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>
              WE'RE HIRING
            </span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(52px, 9vw, 120px)',
            lineHeight: 0.9, letterSpacing: '0.02em',
            color: 'var(--white)', marginBottom: '1.5rem',
          }}>
            BUILD YOUR<br />
            <span style={{ color: 'var(--accent)' }}>CAREER</span><br />
            WITH US
          </h1>
          <p style={{ maxWidth: 460, color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, fontWeight: 300 }}>
            Join a team of licensed engineers and designers delivering real infrastructure across the United States. Growth-oriented, PE-supportive, and remote-friendly.
          </p>
        </motion.div>
      </div>

      <main>
        <Careers />
      </main>

      <Footer />
    </>
  )
}
