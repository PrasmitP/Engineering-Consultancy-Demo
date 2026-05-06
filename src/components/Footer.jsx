export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      borderTop: '1px solid var(--line)',
      padding: '2.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      background: 'var(--bg)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 24, height: 24, border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(45deg)' }}>
          <span style={{ transform: 'rotate(-45deg)', fontFamily: 'var(--font-display)', fontSize: 11, color: 'var(--accent)' }}>N</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.12em' }}>
          © {year} NIROULA PRIVATE ENGINEERING CONSULTANCY
        </span>
      </div>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {['Privacy', 'Terms', 'Licensing'].map(l => (
          <a key={l} href="#" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.12em', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >{l.toUpperCase()}</a>
        ))}
      </div>
    </footer>
  )
}
