import { useAuth } from '../state/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <main className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Please log in to view your profile.</p>
        <Link to="/login" className="btn btn-primary">Go to Login</Link>
      </main>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '2rem' }}>My Account</h1>
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <img src={user.avatar} alt={user.name} style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <h2 style={{ margin: 0 }}>{user.name}</h2>
              <p style={{ color: '#94a3b8', margin: '0.5rem 0 0' }}>{user.email}</p>
              <Link to="/settings" className="btn btn-secondary" style={{ marginTop: '1rem', padding: '0.65rem 1rem', fontSize: '0.9rem' }}>Edit Profile</Link>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ margin: 0, marginBottom: '1rem' }}>Quick Links</h3>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <Link to="/orders" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📦 Order History</Link>
              <Link to="/wishlist" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>❤️ Wishlist</Link>
              <Link to="/settings" style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>⚙️ Settings</Link>
            </div>
          </div>
          <button className="btn btn-secondary" onClick={handleLogout} style={{ marginTop: '1.5rem' }}>Sign Out</button>
        </div>
      </div>
    </main>
  );
}
