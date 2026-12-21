import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#10141c',
        color: '#e8e4da',
        fontFamily: "Georgia, 'Times New Roman', serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: 12, color: '#c9a96a', margin: 0 }}>
        TRANSIT — House of Hospitality
      </p>
      <h1 style={{ fontWeight: 400, fontSize: 42, margin: 0 }}>This room does not exist.</h1>
      <p style={{ color: '#b5b0a4', margin: 0 }}>
        The house keeps six addresses. Return to the constellation index to choose your door.
      </p>
      <Link
        href="/"
        style={{
          color: '#c9a96a',
          textDecoration: 'none',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontSize: 13,
          border: '1px solid #c9a96a',
          padding: '10px 18px',
        }}
      >
        Back to the constellation
      </Link>
    </div>
  );
}
