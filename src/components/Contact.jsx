import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader } from 'lucide-react'
import emailjs from '@emailjs/browser'

const contactInfo = [
  { icon: MapPin, label: 'Office', value: '425 Commerce Dr, Suite 300, Dallas, TX 75201' },
  { icon: Phone, label: 'Phone', value: '+1 (214) 555-0120' },
  { icon: Mail, label: 'Email', value: 'info@civilengineeringllc.com' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri, 8:00 am – 5:00 pm CT' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setLoading(true)
    setError('')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          project_type: form.type || 'Not specified',
          message: form.message || 'No message provided',
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )
      setSent(true)
      setForm({ name: '', email: '', type: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setError(`Failed to send (${err?.status ?? err?.text ?? 'unknown error'}). Please try again or email us directly.`)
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
    <section id="contact" ref={ref} style={{ padding: '8rem 2rem', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Big CTA headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '6rem', textAlign: 'center' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem', justifyContent: 'center' }}>
            <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>GET IN TOUCH</span>
            <div style={{ width: 32, height: 1, background: 'var(--accent)' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 8vw, 96px)', letterSpacing: '0.02em', lineHeight: 0.9 }}>
            LET'S BUILD<br />
            <span style={{ color: 'var(--accent)' }}>SOMETHING</span><br />
            TOGETHER
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {contactInfo.map(({ icon: Icon, label, value }, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 40, height: 40, flexShrink: 0,
                    border: '1px solid var(--line-bright)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={16} color="var(--accent)" />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 4 }}>{label.toUpperCase()}</div>
                    <div style={{ fontSize: 14, color: 'var(--white)', fontWeight: 300 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative block */}
            <div style={{ marginTop: '4rem', padding: '1.5rem', background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderLeft: '3px solid var(--accent)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--accent)', marginBottom: 8 }}>FAST RESPONSE</div>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, fontWeight: 300 }}>
                All enquiries receive a response within 2-4 business day. For urgent projects, call us directly.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>NAME *</label>
                    <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      style={inputStyle} placeholder="Your full name"
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = 'var(--line)'}
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>EMAIL *</label>
                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      style={inputStyle} placeholder="your@email.com"
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = 'var(--line)'}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>PROJECT TYPE</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    style={{ ...inputStyle }}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--line)'}
                  >
                    <option value="">Select a service...</option>
                    <option>Residential subdivision</option>
                    <option>Commercial development</option>
                    <option>Road / highway</option>
                    <option>Drainage / stormwater</option>
                    <option>Permitting only</option>
                    <option>Construction oversight</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', display: 'block', marginBottom: 8 }}>MESSAGE</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    placeholder="Describe your project, site, and timeline..."
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--line)'}
                  />
                </div>

                {error && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#f87171', letterSpacing: '0.05em', marginTop: 4 }}>
                    {error}
                  </p>
                )}
                <button type="submit" disabled={loading} style={{
                  background: 'var(--accent)', color: '#0a0a0a',
                  border: 'none', padding: '16px 32px',
                  fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
                  letterSpacing: '0.15em', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 10, marginTop: 8,
                  transition: 'opacity 0.2s', cursor: loading ? 'default' : 'pointer',
                  opacity: loading ? 0.65 : 1,
                }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = '0.85' }}
                  onMouseLeave={e => { if (!loading) e.currentTarget.style.opacity = '1' }}
                >
                  {loading ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> SENDING...</> : <>SEND ENQUIRY <Send size={14} /></>}
                </button>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '14px 18px',
                        border: '1px solid var(--accent)',
                        borderLeft: '3px solid var(--accent)',
                        background: 'var(--accent-dim)',
                      }}
                    >
                      <CheckCircle size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--accent)', letterSpacing: '0.06em' }}>MESSAGE SENT</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', marginTop: 2 }}>We'll be back in touch within 2-4 business day.</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .contact-inner { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
