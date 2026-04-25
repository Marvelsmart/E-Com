import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(148, 163, 184, 0.1)', background: 'rgba(15, 23, 42, 0.5)', marginTop: '4rem' }}>
      <div className="container" style={{ padding: '3rem 0' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
          <div>
            <p style={{ margin: 0, fontWeight: 700, marginBottom: '1rem' }}>Aurora Shop</p>
            <p style={{ color: '#cbd5e1', fontSize: '0.9rem', margin: '0 0 1rem' }}>Premium goods, modern feel.</p>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '1.2rem' }}>
              <a href="#" style={{ cursor: 'pointer' }}>f</a>
              <a href="#" style={{ cursor: 'pointer' }}>𝕏</a>
              <a href="#" style={{ cursor: 'pointer' }}>📷</a>
            </div>
          </div>
          <div>
            <p style={{ margin: '0 0 1rem', fontWeight: 700 }}>Shop</p>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <Link to="/" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Products</Link>
              <Link to="/about" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>About</Link>
              <Link to="/contact" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Contact</Link>
              <Link to="/faq" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>FAQ</Link>
            </div>
          </div>
          <div>
            <p style={{ margin: '0 0 1rem', fontWeight: 700 }}>Account</p>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <Link to="/profile" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Profile</Link>
              <Link to="/orders" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Orders</Link>
              <Link to="/wishlist" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Wishlist</Link>
              <Link to="/settings" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Settings</Link>
            </div>
          </div>
          <div>
            <p style={{ margin: '0 0 1rem', fontWeight: 700 }}>Legal</p>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <a href="#" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Privacy Policy</a>
              <a href="#" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Terms of Service</a>
              <a href="#" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Cookie Policy</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '0.85rem', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ margin: 0 }}>© 2026 Aurora Shop. All rights reserved.</p>
          <p style={{ margin: 0 }}>Built with React + TypeScript for modern shopping experiences.</p>
        </div>
      </div>
    </footer>
  );
}
