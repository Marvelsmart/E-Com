import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section style={{ background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(99, 102, 241, 0.1))', borderRadius: 24, padding: '3rem', marginBottom: '3rem', textAlign: 'center' }}>
      <h2 style={{ margin: 0, marginBottom: '0.5rem' }}>Stay Updated</h2>
      <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>Get the latest products and exclusive offers delivered to your inbox.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', maxWidth: 500, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          style={{
            flex: 1,
            minWidth: 250,
            padding: '0.85rem 1.2rem',
            borderRadius: 999,
            border: '1px solid rgba(148, 163, 184, 0.2)',
            background: 'rgba(15, 23, 42, 0.5)',
            color: 'inherit',
            fontSize: 'inherit'
          }}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '0.85rem 1.5rem' }}>
          {submitted ? '✓ Subscribed!' : 'Subscribe'}
        </button>
      </form>
    </section>
  );
}
