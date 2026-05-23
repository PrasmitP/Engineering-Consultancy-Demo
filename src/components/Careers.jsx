import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, ArrowUpRight, Briefcase, ChevronDown, ChevronUp, X, Send, Loader, CheckCircle, Paperclip } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import emailjs from '@emailjs/browser'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)

const positions = [
  {
    id: 'CE-01',
    title: 'Civil Engineer I',
    department: 'Land Development',
    location: 'Dallas, TX',
    type: 'Full-Time',
    level: 'Entry–Mid',
    color: '#C8F04A',
    desc: 'Support design and production of subdivision grading plans, utility layouts, and drainage studies. Work alongside licensed PEs on projects ranging from 10 to 150+ lots.',
    reqs: ['B.S. in Civil Engineering', 'EIT certification preferred', 'AutoCAD Civil 3D experience', 'Strong written communication'],
  },
  {
    id: 'SE-02',
    title: 'Structural Engineer, PE',
    department: 'Structural',
    location: 'Denver, CO',
    type: 'Full-Time',
    level: 'Senior',
    color: '#38bdf8',
    desc: 'Lead structural design of retaining walls, foundations, and bridge components. Manage project deliverables, review junior engineer work, and interface directly with clients.',
    reqs: ['B.S./M.S. in Civil or Structural Engineering', 'Active PE license required', '7+ years structural design experience', 'RISA or SAP2000 proficiency'],
  },
  {
    id: 'BD-03',
    title: 'BIM / CAD Designer',
    department: 'Design & Production',
    location: 'Fort Worth, TX',
    type: 'Full-Time',
    level: 'Mid',
    color: '#818cf8',
    desc: 'Produce detailed civil construction drawings using AutoCAD Civil 3D and Revit. Collaborate with engineers across land development, roadway, and stormwater disciplines.',
    reqs: ['Associate or B.S. in Engineering Technology', '3+ years AutoCAD Civil 3D', 'BIM/Revit experience a plus', 'Attention to drafting standards'],
  },
  {
    id: 'SW-04',
    title: 'Stormwater Project Engineer',
    department: 'Water Resources',
    location: 'Houston, TX',
    type: 'Full-Time',
    level: 'Mid–Senior',
    color: '#fb923c',
    desc: 'Design detention and retention systems, model drainage networks using HEC-HMS and StormCAD, and prepare NPDES permit applications for municipal and commercial clients.',
    reqs: ['B.S. in Civil or Environmental Engineering', 'EIT or PE license', 'HEC-HMS / StormCAD experience', 'Familiarity with Harris County regulations'],
  },
  {
    id: 'PC-05',
    title: 'Permitting Coordinator',
    department: 'Regulatory Affairs',
    location: 'Austin, TX',
    type: 'Contract',
    level: 'Mid',
    color: '#f472b6',
    desc: 'Manage permit submittals and track review cycles across city, county, and state agencies. Serve as the primary liaison between project engineers and regulatory bodies.',
    reqs: ['Experience with Texas municipal permitting', 'Organized and deadline-driven', 'Strong interpersonal skills', 'Technical writing ability'],
  },
]

const perks = [
  { label: 'Hybrid & Flexible', desc: 'Work from home 2 days a week — no micromanagement.' },
  { label: 'PE Exam Support', desc: 'Paid study time and exam fees covered for EIT→PE candidates.' },
  { label: '401(k) Match', desc: '4% employer match, fully vested after year one.' },
  { label: 'Growth Path', desc: 'Clear promotion tracks from EIT to Principal Engineer.' },
  { label: 'Health & Dental', desc: 'Full medical, dental, and vision — employee premium covered.' },
  { label: 'Conference Budget', desc: '$1,500/year for ASCE, conferences, and continuing education.' },
]

function ApplyModal({ position, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [resumeFile, setResumeFile] = useState(null)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setLoading(true)
    setError('')
    try {
      let resumeUrl = 'No resume provided'

      if (resumeFile) {
        const fileName = `${Date.now()}_${form.name.replace(/\s+/g, '_')}_${resumeFile.name}`
        const { error: uploadError } = await supabase.storage
          .from('resumes')
          .upload(fileName, resumeFile)

        if (uploadError) throw new Error(uploadError.message)

        const { data: urlData } = supabase.storage
          .from('resumes')
          .getPublicUrl(fileName)

        resumeUrl = urlData.publicUrl
      }

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_CAREERS_TEMPLATE_ID,
        {
          position_title: position.title,
          position_id: position.id,
          applicant_name: form.name,
          applicant_email: form.email,
          cover_note: form.message || 'No cover note provided',
          resume_url: resumeUrl,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )

      setSent(true)
    } catch (err) {
      console.error('Application error:', err?.status, err?.text, err?.message, err)
      setError(`Error: ${err?.text ?? err?.message ?? 'unknown'}`)
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', background: 'var(--bg-3)',
    border: '1px solid var(--line)', color: 'var(--white)',
    padding: '12px 16px', fontSize: 14,
    fontFamily: 'var(--font-body)', outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '2rem',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg-2)', border: `1px solid ${position.color}40`,
          maxWidth: 520, width: '100%', padding: '2.5rem', position: 'relative',
          maxHeight: '90vh', overflowY: 'auto',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: position.color, opacity: 0.7 }} />

        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--muted)', padding: 4, cursor: 'pointer' }}>
          <X size={18} />
        </button>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: position.color, letterSpacing: '0.2em', marginBottom: '0.5rem' }}>{position.id} · {position.type.toUpperCase()}</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, letterSpacing: '0.04em', marginBottom: '2rem' }}>{position.title.toUpperCase()}</h3>

        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 18px', marginBottom: 20,
                border: `1px solid ${position.color}`,
                borderLeft: `3px solid ${position.color}`,
                background: `${position.color}12`,
              }}
            >
              <CheckCircle size={16} color={position.color} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: position.color, letterSpacing: '0.06em' }}>APPLICATION SENT</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>We'll be in touch within 3 business days.</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>NAME *</label>
              <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                style={inputStyle} placeholder="Your full name"
                onFocus={e => e.target.style.borderColor = position.color}
                onBlur={e => e.target.style.borderColor = 'var(--line)'}
              />
            </div>
            <div>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>EMAIL *</label>
              <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                style={inputStyle} placeholder="your@email.com"
                onFocus={e => e.target.style.borderColor = position.color}
                onBlur={e => e.target.style.borderColor = 'var(--line)'}
              />
            </div>
          </div>
          <div>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>COVER NOTE</label>
            <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
              placeholder="Tell us why you're a great fit..."
              onFocus={e => e.target.style.borderColor = position.color}
              onBlur={e => e.target.style.borderColor = 'var(--line)'}
            />
          </div>

          {/* Resume upload */}
          <div>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>
              RESUME (PDF / DOC)
            </label>
            <label style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 16px', cursor: 'pointer',
              border: `1px solid ${resumeFile ? position.color + '80' : 'var(--line)'}`,
              background: resumeFile ? `${position.color}08` : 'var(--bg-3)',
              transition: 'border-color 0.2s, background 0.2s',
            }}>
              <Paperclip size={14} color={resumeFile ? position.color : 'var(--muted)'} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: resumeFile ? position.color : 'var(--muted)', letterSpacing: '0.05em', flex: 1 }}>
                {resumeFile ? resumeFile.name : 'Click to attach your resume...'}
              </span>
              <input type="file" accept=".pdf,.doc,.docx" style={{ display: 'none' }}
                onChange={e => setResumeFile(e.target.files[0] || null)}
              />
            </label>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.05em', marginTop: 6 }}>
              Accepted formats: PDF, DOC, DOCX
            </p>
          </div>

          {error && (
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#f87171', letterSpacing: '0.05em' }}>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} style={{
            background: position.color, color: '#0a0a0a',
            border: 'none', padding: '14px 28px', marginTop: 4,
            fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
            letterSpacing: '0.15em', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 10,
            cursor: loading ? 'default' : 'pointer',
            opacity: loading ? 0.65 : 1,
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={e => { if (!loading) e.currentTarget.style.opacity = '1' }}
          >
            {loading
              ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> SENDING...</>
              : <>SUBMIT APPLICATION <Send size={14} /></>
            }
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function Careers() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState(null)
  const [applying, setApplying] = useState(null)

  return (
    <section id="careers" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '5rem', flexWrap: 'wrap', gap: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>JOIN THE TEAM</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '0.02em', lineHeight: 0.9 }}>
              OPEN<br />POSITIONS
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ maxWidth: 320, color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300, paddingTop: '1rem' }}
          >
            We're a growing civil engineering firm looking for driven engineers and designers who want to build infrastructure that lasts. Remote-friendly. PE support. Real projects.
          </motion.p>
        </div>

        {/* Perks strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            border: '1px solid var(--line)', marginBottom: '4rem',
          }}
        >
          {perks.map((p, i) => (
            <div key={i} style={{
              padding: '1.5rem',
              borderRight: i < perks.length - 1 ? '1px solid var(--line)' : 'none',
              borderBottom: '1px solid var(--line)',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 6 }}>{p.label.toUpperCase()}</div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', lineHeight: 1.7, letterSpacing: '0.02em' }}>{p.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Positions */}
        <div style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--line)' }}>
          {positions.map((pos, i) => {
            const isOpen = expanded === pos.id
            return (
              <motion.div
                key={pos.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.08 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ borderBottom: i < positions.length - 1 ? '1px solid var(--line)' : 'none' }}
              >
                {/* Row header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : pos.id)}
                  style={{
                    width: '100%', background: isOpen ? 'var(--bg-2)' : 'transparent',
                    border: 'none', padding: '1.75rem 2rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    gap: '1rem', cursor: 'pointer',
                    transition: 'background 0.25s',
                    borderLeft: isOpen ? `3px solid ${pos.color}` : '3px solid transparent',
                  }}
                  onMouseEnter={e => { if (!isOpen) e.currentTarget.style.background = 'var(--bg-3)' }}
                  onMouseLeave={e => { if (!isOpen) e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.15em', minWidth: 56 }}>{pos.id}</div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '0.04em', color: isOpen ? pos.color : 'var(--white)', transition: 'color 0.2s' }}>{pos.title.toUpperCase()}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.12em', marginTop: 4 }}>{pos.department.toUpperCase()}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em' }}>
                      <MapPin size={11} />
                      {pos.location.toUpperCase()}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em' }}>
                      <Clock size={11} />
                      {pos.type.toUpperCase()}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10,
                      padding: '3px 10px', letterSpacing: '0.12em',
                      border: `1px solid ${pos.color}50`,
                      color: pos.color,
                    }}>{pos.level.toUpperCase()}</div>
                    {isOpen ? <ChevronUp size={16} color="var(--muted)" /> : <ChevronDown size={16} color="var(--muted)" />}
                  </div>
                </button>

                {/* Expanded detail */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      padding: '0 2rem 2rem 2rem',
                      background: 'var(--bg-2)',
                      borderLeft: `3px solid ${pos.color}`,
                      display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'start',
                    }}
                  >
                    <div>
                      <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, fontWeight: 300, marginBottom: '1.5rem' }}>{pos.desc}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '0.75rem' }}>
                        <Briefcase size={12} color={pos.color} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: pos.color, letterSpacing: '0.15em' }}>REQUIREMENTS</span>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {pos.reqs.map((r, ri) => (
                          <li key={ri} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: 'var(--muted)', fontSize: 13, lineHeight: 1.6 }}>
                            <div style={{ width: 4, height: 4, background: pos.color, marginTop: 7, flexShrink: 0 }} />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => setApplying(pos)}
                      style={{
                        background: pos.color, color: '#0a0a0a', border: 'none',
                        padding: '12px 24px', cursor: 'pointer', marginTop: '0.5rem',
                        fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
                        letterSpacing: '0.15em', display: 'flex', alignItems: 'center', gap: 8,
                        whiteSpace: 'nowrap', transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                      APPLY NOW <ArrowUpRight size={13} />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            marginTop: '4rem', padding: '2.5rem',
            border: '1px solid var(--line)', borderLeft: '3px solid var(--accent)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '1.5rem', background: 'var(--accent-dim)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.04em', color: 'var(--accent)', marginBottom: 6 }}>DON'T SEE YOUR ROLE?</div>
            <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.7, fontWeight: 300 }}>We're always open to talented engineers and designers. Send us your resume and we'll keep it on file.</p>
          </div>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'transparent', color: 'var(--accent)',
              border: '1px solid var(--accent)', padding: '12px 24px',
              fontFamily: 'var(--font-mono)', fontSize: 11,
              letterSpacing: '0.15em', cursor: 'pointer', transition: 'background 0.2s, color 0.2s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = '#0a0a0a' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent)' }}
          >
            GET IN TOUCH
          </button>
        </motion.div>
      </div>

      {/* Apply modal */}
      {applying && <ApplyModal position={applying} onClose={() => setApplying(null)} />}
    </section>
  )
}
