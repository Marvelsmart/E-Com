import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../state/CartContext';
import { useAuth } from '../state/AuthContext';

export function Header() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.1)', padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #38bdf8, #a5b4fc)' }} />
          <div>
            <p style={{ margin: 0, fontWeight: 700, letterSpacing: '0.04em', fontSize: '1rem' }}>Aurora</p>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem' }}>Premium Store</p>
          </div>
        </Link>

        {/* Search Bar */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.65rem 1rem',
              borderRadius: 999,
              border: '1px solid rgba(148, 163, 184, 0.2)',
              background: 'rgba(15, 23, 42, 0.5)',
              color: 'inherit',
              fontSize: '0.9rem'
            }}
          />
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexShrink: 0 }}>
          <Link to="/about" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>About</Link>
          <Link to="/contact" style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Contact</Link>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', paddingLeft: '1.5rem', borderLeft: '1px solid rgba(148, 163, 184, 0.1)' }}>
            <Link to="/wishlist" style={{ position: 'relative', fontSize: '1.2rem' }}>❤️</Link>
            
            <Link to="/cart" style={{ position: 'relative' }}>
              🛒
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-0.5rem',
                  right: '-0.5rem',
                  background: '#38bdf8',
                  color: '#020617',
                  borderRadius: '999px',
                  padding: '0.15rem 0.4rem',
                  fontSize: '0.7rem',
                  fontWeight: 700
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#cbd5e1'
                  }}
                >
                  👤 {user.name}
                </button>
                {showMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    borderRadius: 12,
                    minWidth: 180,
                    marginTop: '0.5rem',
                    zIndex: 1000
                  }}>
                    <Link to="/profile" style={{ display: 'block', padding: '0.75rem 1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.1)', color: '#cbd5e1' }}>Profile</Link>
                    <Link to="/orders" style={{ display: 'block', padding: '0.75rem 1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.1)', color: '#cbd5e1' }}>Orders</Link>
                    <Link to="/settings" style={{ display: 'block', padding: '0.75rem 1rem', borderBottom: '1px solid rgba(148, 163, 184, 0.1)', color: '#cbd5e1' }}>Settings</Link>
                    <button
                      onClick={() => { logout(); setShowMenu(false); }}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        color: '#fca5a5',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
