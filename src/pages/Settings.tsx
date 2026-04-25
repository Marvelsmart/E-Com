import { useAuth } from '../state/AuthContext';
import { Link } from 'react-router-dom';

export function Settings() {
  const { user, updateProfile } = useAuth();

  if (!user) {
    return (
      <main className="container" style={{ padding: '4rem 0' }}>
        <Link to="/login" className="btn btn-primary">Sign in required</Link>
      </main>
    );
  }

  const handleUpdateName = () => {
    const newName = prompt('Enter new name:', user.name);
    if (newName) updateProfile(newName);
  };

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '2rem' }}>Settings</h1>
      <div className="card" style={{ padding: '2rem', maxWidth: 600 }}>
        <section style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(148, 163, 184, 0.125)' }}>
          <h3 style={{ margin: 0, marginBottom: '1rem' }}>Profile Settings</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>Name</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input type="text" disabled value={user.name} style={{ flex: 1, padding: '0.75rem', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)', color: 'inherit' }} />
                <button className="btn btn-secondary" onClick={handleUpdateName} style={{ padding: '0.75rem 1rem' }}>Change</button>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>Email</label>
              <input type="email" disabled value={user.email} style={{ width: '100%', padding: '0.75rem', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)', color: 'inherit' }} />
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(148, 163, 184, 0.125)' }}>
          <h3 style={{ margin: 0, marginBottom: '1rem' }}>Notifications</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
              <span>Email me about new products</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
              <span>Send order updates</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ cursor: 'pointer' }} />
              <span>Marketing emails</span>
            </label>
          </div>
        </section>

        <section>
          <h3 style={{ margin: 0, marginBottom: '1rem' }}>Danger Zone</h3>
          <button className="btn btn-secondary" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5' }}>
            Delete Account
          </button>
        </section>
      </div>
    </main>
  );
}
