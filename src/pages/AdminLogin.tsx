import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../state/AdminContext';

export function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { adminLogin } = useAdmin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await adminLogin(username, password);
      navigate('/admin');
    } catch (error: any) {
      setError(error.message || 'Admin login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container" style={{ padding: '4rem 0', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)' }}>
      <div className="card" style={{ width: '100%', maxWidth: 450, padding: '3rem' }}>
        <h1 style={{ margin: 0, marginBottom: '1.5rem', fontSize: '2rem' }}>Admin Login</h1>
        <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>Enter your admin credentials to access the control panel.</p>

        {error && (
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 12, marginBottom: '1.5rem', color: '#fca5a5', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Admin Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 12,
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.5)',
                color: 'inherit',
                fontSize: 'inherit'
              }}
              placeholder="admin"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Admin Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 12,
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.5)',
                color: 'inherit',
                fontSize: 'inherit'
              }}
              placeholder="••••••••"
            />
            <small style={{ color: '#cbd5e1', marginTop: '0.25rem', display: 'block' }}>Minimum 6 characters</small>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            {isLoading ? 'Logging in...' : 'Login to Admin Panel'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(148, 163, 184, 0.125)', textAlign: 'center', color: '#cbd5e1', fontSize: '0.9rem' }}>
          <p style={{ margin: 0 }}>⚠️ This is the admin control panel. Authorized personnel only.</p>
        </div>
      </div>
    </main>
  );
}
