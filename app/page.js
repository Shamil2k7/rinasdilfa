import Link from 'next/link';

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'Georgia, serif',
        backgroundColor: '#faf7f2',
        color: '#2c221e',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: '0.75rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#8c6d46',
          marginBottom: '0.75rem',
        }}
      >
        weddinginvitelik.ink
      </p>
      <h1 style={{ fontSize: '2rem', fontWeight: 500, margin: '0 0 1rem' }}>
        Bespoke Wedding Invitations
      </h1>
      <p style={{ maxWidth: '420px', lineHeight: 1.6, color: '#5c4b43', marginBottom: '2rem' }}>
        Each couple&apos;s celebration lives at its own dedicated route.
      </p>
      <Link
        href="/rinas-dilfa"
        style={{
          display: 'inline-block',
          padding: '0.85rem 1.75rem',
          border: '1px solid #8c6d46',
          color: '#4b0915',
          textDecoration: 'none',
          letterSpacing: '0.15em',
          fontSize: '0.85rem',
          textTransform: 'uppercase',
        }}
      >
        View Rinas &amp; Dilfa
      </Link>
    </main>
  );
}
