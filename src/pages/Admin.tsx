import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../state/AdminContext';

export function Admin() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [products, setProducts] = useState([
    { id: 1, name: 'Wireless Headphones', price: 199.99, stock: 50, category: 'Electronics', status: 'Active' },
    { id: 2, name: 'USB-C Cable', price: 19.99, stock: 200, category: 'Accessories', status: 'Active' },
    { id: 3, name: 'Phone Case', price: 29.99, stock: 150, category: 'Accessories', status: 'Active' }
  ]);
  const [orders, setOrders] = useState([
    { id: 1001, customer: 'John Doe', total: 299.98, status: 'Delivered', date: '2024-04-20' },
    { id: 1002, customer: 'Jane Smith', total: 149.99, status: 'Pending', date: '2024-04-24' },
    { id: 1003, customer: 'Bob Johnson', total: 89.99, status: 'Shipped', date: '2024-04-23' }
  ]);
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', joinDate: '2024-01-15', orders: 5 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joinDate: '2024-02-10', orders: 3 },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', joinDate: '2024-03-05', orders: 8 }
  ]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', category: '' });
  const [newOrder, setNewOrder] = useState({ customer: '', total: '', status: 'Pending' });
  
  const { admin, adminLogout } = useAdmin();
  const navigate = useNavigate();

  // Statistics
  const stats = {
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    totalUsers: users.length,
    totalProducts: products.length
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price && newProduct.stock && newProduct.category) {
      setProducts([...products, {
        id: Math.max(...products.map(p => p.id)) + 1,
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        category: newProduct.category,
        status: 'Active'
      }]);
      setNewProduct({ name: '', price: '', stock: '', category: '' });
    }
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleUpdateOrderStatus = (orderId: number, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const handleDeleteOrder = (id: number) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  if (!admin) {
    return (
      <main className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h1>Access Denied</h1>
        <p style={{ marginBottom: '2rem' }}>You must be logged in as an admin to access this panel.</p>
        <button onClick={() => navigate('/admin-login')} style={{ padding: '0.75rem 1.5rem', cursor: 'pointer' }}>
          Go to Admin Login
        </button>
      </main>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 200px)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '250px',
        background: 'rgba(15, 23, 42, 0.8)',
        borderRight: '1px solid rgba(148, 163, 184, 0.2)',
        padding: '2rem 0',
        position: 'sticky',
        top: 0,
        height: 'calc(100vh - 200px)',
        overflowY: 'auto'
      }}>
        <h2 style={{ padding: '0 1.5rem', marginBottom: '2rem', fontSize: '1.25rem' }}>Admin Panel</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'products', label: '📦 Products' },
            { id: 'orders', label: '🛒 Orders' },
            { id: 'users', label: '👥 Users' },
            { id: 'analytics', label: '📈 Analytics' },
            { id: 'settings', label: '⚙️ Settings' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                padding: '1rem 1.5rem',
                background: activeSection === item.id ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                border: 'none',
                color: activeSection === item.id ? '#3b82f6' : 'inherit',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '0.95rem',
                borderLeft: activeSection === item.id ? '3px solid #3b82f6' : '3px solid transparent',
                transition: 'all 0.3s'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
        
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', borderTop: '1px solid rgba(148, 163, 184, 0.2)', background: 'rgba(15, 23, 42, 0.5)' }}>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.9rem', margin: '0 0 0.25rem 0' }}>Logged in as:</p>
            <p style={{ fontSize: '0.85rem', color: '#3b82f6', fontWeight: 'bold', margin: 0 }}>{admin.username}</p>
          </div>
          <button
            onClick={() => {
              adminLogout();
              navigate('/');
            }}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: '#ef4444',
              border: 'none',
              borderRadius: 8,
              color: 'white',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem' }}>
        {/* Dashboard Section */}
        {activeSection === 'dashboard' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {[
                { label: 'Total Orders', value: stats.totalOrders, color: '#3b82f6' },
                { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, color: '#10b981' },
                { label: 'Total Users', value: stats.totalUsers, color: '#f59e0b' },
                { label: 'Total Products', value: stats.totalProducts, color: '#8b5cf6' }
              ].map((stat, idx) => (
                <div key={idx} style={{
                  padding: '2rem',
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: 12,
                  border: `2px solid ${stat.color}40`,
                  textAlign: 'center'
                }}>
                  <p style={{ color: '#cbd5e1', marginBottom: '0.5rem' }}>{stat.label}</p>
                  <p style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Recent Orders</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: 8 }}>
                      <p style={{ fontSize: '0.9rem' }}><strong>#{order.id}</strong> - {order.customer}</p>
                      <p style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>${order.total.toFixed(2)} • {order.status}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Low Stock Products</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {products.filter(p => p.stock < 100).slice(0, 3).map(product => (
                    <div key={product.id} style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 8 }}>
                      <p style={{ fontSize: '0.9rem' }}><strong>{product.name}</strong></p>
                      <p style={{ fontSize: '0.85rem', color: '#fca5a5' }}>Stock: {product.stock} units</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Section */}
        {activeSection === 'products' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>Product Management</h1>

            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Add New Product</h3>
              <form onSubmit={handleAddProduct} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                <input
                  type="text"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit'
                  }}
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit'
                  }}
                  required
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit'
                  }}
                  required
                />
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit'
                  }}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books</option>
                </select>
                <button type="submit" style={{
                  padding: '0.75rem 1.5rem',
                  background: '#3b82f6',
                  border: 'none',
                  borderRadius: 8,
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>
                  Add Product
                </button>
              </form>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Products List</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(148, 163, 184, 0.2)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Price</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Stock</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)' }}>
                        <td style={{ padding: '1rem' }}>{product.name}</td>
                        <td style={{ padding: '1rem' }}>{product.category}</td>
                        <td style={{ padding: '1rem' }}>${product.price}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            background: product.stock < 50 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                            color: product.stock < 50 ? '#fca5a5' : '#86efac',
                            borderRadius: 4,
                            fontSize: '0.85rem'
                          }}>
                            {product.stock}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            background: 'rgba(16, 185, 129, 0.2)',
                            color: '#86efac',
                            borderRadius: 4,
                            fontSize: '0.85rem'
                          }}>
                            {product.status}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: '#ef4444',
                              border: 'none',
                              borderRadius: 4,
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Section */}
        {activeSection === 'orders' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>Order Management</h1>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(148, 163, 184, 0.2)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Order ID</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Total</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)' }}>
                        <td style={{ padding: '1rem' }}>#{order.id}</td>
                        <td style={{ padding: '1rem' }}>{order.customer}</td>
                        <td style={{ padding: '1rem' }}>${order.total.toFixed(2)}</td>
                        <td style={{ padding: '1rem' }}>{order.date}</td>
                        <td style={{ padding: '1rem' }}>
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            style={{
                              padding: '0.5rem',
                              background: 'rgba(59, 130, 246, 0.1)',
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              borderRadius: 4,
                              color: 'inherit',
                              cursor: 'pointer'
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: '#ef4444',
                              border: 'none',
                              borderRadius: 4,
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Section */}
        {activeSection === 'users' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>User Management</h1>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(148, 163, 184, 0.2)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Join Date</th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>Orders</th>
                      <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.2)' }}>
                        <td style={{ padding: '1rem' }}>#{user.id}</td>
                        <td style={{ padding: '1rem' }}>{user.name}</td>
                        <td style={{ padding: '1rem' }}>{user.email}</td>
                        <td style={{ padding: '1rem' }}>{user.joinDate}</td>
                        <td style={{ padding: '1rem' }}>{user.orders}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: '#ef4444',
                              border: 'none',
                              borderRadius: 4,
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>Analytics</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Top Selling Products</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {products.slice(0, 3).map((product, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.2)'
                    }}>
                      <span>{idx + 1}. {product.name}</span>
                      <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>${product.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Sales by Category</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {['Electronics', 'Accessories', 'Clothing', 'Books'].map((category, idx) => (
                    <div key={idx}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>{category}</span>
                        <span style={{ color: '#cbd5e1' }}>{Math.floor(Math.random() * 100)}%</span>
                      </div>
                      <div style={{
                        height: '8px',
                        background: 'rgba(148, 163, 184, 0.2)',
                        borderRadius: 4,
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${Math.floor(Math.random() * 100)}%`,
                          background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Revenue Summary</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <p style={{ color: '#cbd5e1', marginBottom: '0.5rem' }}>This Month</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>${(Math.random() * 10000).toFixed(2)}</p>
                  </div>
                  <div>
                    <p style={{ color: '#cbd5e1', marginBottom: '0.5rem' }}>Last Month</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#cbd5e1' }}>${(Math.random() * 10000).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <div>
            <h1 style={{ marginBottom: '2rem' }}>Settings</h1>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>General Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '500px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Store Name</label>
                  <input
                    type="text"
                    defaultValue="E-Commerce Store"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 8,
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      background: 'rgba(15, 23, 42, 0.5)',
                      color: 'inherit'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Support Email</label>
                  <input
                    type="email"
                    defaultValue="support@ecommerce.com"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 8,
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      background: 'rgba(15, 23, 42, 0.5)',
                      color: 'inherit'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Currency</label>
                  <select style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: 8,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit'
                  }}>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
                <button style={{
                  padding: '0.75rem 1.5rem',
                  background: '#3b82f6',
                  border: 'none',
                  borderRadius: 8,
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
