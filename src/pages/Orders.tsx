import { useAuth } from '../state/AuthContext';
import { Link } from 'react-router-dom';

export function Orders() {
  const { user } = useAuth();

  if (!user) {
    return (
      <main className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <Link to="/login" className="btn btn-primary">Sign in to view orders</Link>
      </main>
    );
  }

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2026-04-20',
      total: 298.50,
      status: 'Delivered',
      items: 3
    },
    {
      id: 'ORD-002',
      date: '2026-04-15',
      total: 129.00,
      status: 'Delivered',
      items: 1
    },
    {
      id: 'ORD-003',
      date: '2026-04-10',
      total: 267.99,
      status: 'Shipped',
      items: 2
    }
  ];

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '2rem' }}>Order History</h1>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(148, 163, 184, 0.05)', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Order ID</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Date</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Items</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Total</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                  <td style={{ padding: '1rem' }}>
                    <Link to={`/order/${order.id}`} style={{ color: '#38bdf8' }}>{order.id}</Link>
                  </td>
                  <td style={{ padding: '1rem' }}>{order.date}</td>
                  <td style={{ padding: '1rem' }}>{order.items}</td>
                  <td style={{ padding: '1rem', fontWeight: 700 }}>${order.total.toFixed(2)}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.4rem 0.8rem',
                      borderRadius: 999,
                      background: order.status === 'Delivered' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                      color: order.status === 'Delivered' ? '#86efac' : '#93c5fd'
                    }}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
