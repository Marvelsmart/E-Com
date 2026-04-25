import { Link } from 'react-router-dom';

export function Contact() {
  return (
    <main className="container" style={{ padding: '3rem 0' }}>
      <div style={{ maxWidth: 700, marginBottom: '3rem' }}>
        <h1 className="page-title" style={{ marginBottom: '1rem' }}>Get in Touch</h1>
        <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ margin: 0, marginBottom: '1.5rem' }}>Send us a Message</h3>
          <form style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
              <input type="text" placeholder="Your name" style={{ width: '100%', padding: '0.75rem', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)', color: 'inherit' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
              <input type="email" placeholder="your@email.com" style={{ width: '100%', padding: '0.75rem', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)', color: 'inherit' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
              <textarea placeholder="Your message..." rows={5} style={{ width: '100%', padding: '0.75rem', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)', color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit' }} />
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="card" style={{ padding: '2rem' }}>
            <h4 style={{ margin: 0, marginBottom: '1rem' }}>📧 Email</h4>
            <a href="mailto:support@aurorahop.com" style={{ color: '#38bdf8' }}>support@aurorahop.com</a>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <h4 style={{ margin: 0, marginBottom: '1rem' }}>📱 Phone</h4>
            <a href="tel:+1234567890" style={{ color: '#38bdf8' }}>+1 (234) 567-890</a>
          </div>
          <div className="card" style={{ padding: '2rem' }}>
            <h4 style={{ margin: 0, marginBottom: '1rem' }}>⏰ Hours</h4>
            <p style={{ margin: 0, color: '#cbd5e1' }}>Mon-Fri: 9am - 6pm<br/>Sat: 10am - 4pm<br/>Sun: Closed</p>
          </div>
        </div>
      </div>
    </main>
  );
}
