import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found-wrap" style={{
      backgroundColor: 'var(--background)',
      color: 'var(--foreground)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: 'var(--gutter)'
    }}>
      <span className="label" style={{ marginBottom: '1.5rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.6875rem' }}>404 Error</span>
      <h1 style={{
        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
        fontWeight: 300,
        letterSpacing: '-0.04em',
        lineHeight: 1.1,
        marginBottom: '2rem',
        maxWidth: '18ch'
      }}>
        This page could not be found.
      </h1>
      <Link href="/" style={{
        fontSize: 'clamp(1rem, 1.2vw, 1.25rem)',
        color: 'var(--foreground-secondary)',
        textDecoration: 'none',
        borderBottom: '1px solid var(--foreground-secondary)',
        paddingBottom: '0.2rem',
        transition: 'color 0.3s ease, border-color 0.3s ease'
      }}>
        Return Home
      </Link>
    </main>
  );
}
