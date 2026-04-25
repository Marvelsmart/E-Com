import { Link } from 'react-router-dom';
import { useCart } from '../state/CartContext';

export function Cart() {
  const { state, dispatch, cartTotal } = useCart();

  if (state.items.length === 0) {
    return (
      <main className="container" style={{ padding: '4rem 0' }}>
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h1 className="page-title" style={{ marginBottom: '1rem' }}>Your cart is empty</h1>
          <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>Add items to get started with your order.</p>
          <Link to="/" className="btn btn-primary">Continue shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '2rem' }}>Shopping cart</h1>
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr', alignItems: 'start' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          {state.items.map(item => (
            <div key={item.product.id} style={{ padding: '1.5rem', borderBottom: '1px solid rgba(148, 163, 184, 0.125)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <img src={item.product.image} alt={item.product.name} style={{ width: 120, height: 120, borderRadius: 12, objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.product.name}</h3>
                <p style={{ color: '#94a3b8', margin: '0.5rem 0 0' }}>${item.product.price} each</p>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button className="btn btn-secondary" onClick={() => dispatch({ type: 'DECREMENT', productId: item.product.id })} style={{ padding: '0.5rem 0.75rem' }}>−</button>
                  <span style={{ minWidth: 40, textAlign: 'center' }}>{item.quantity}</span>
                  <button className="btn btn-secondary" onClick={() => dispatch({ type: 'INCREMENT', productId: item.product.id })} style={{ padding: '0.5rem 0.75rem' }}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>${(item.quantity * item.product.price).toFixed(2)}</p>
                <button className="btn btn-secondary" onClick={() => dispatch({ type: 'REMOVE', productId: item.product.id })} style={{ marginTop: '0.75rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '2rem', position: 'sticky', top: '2rem' }}>
          <h2 style={{ margin: 0, marginBottom: '1.5rem' }}>Order summary</h2>
          <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(148, 163, 184, 0.125)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tax</span>
              <span>${(cartTotal * 0.08).toFixed(2)}</span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: 700, fontSize: '1.25rem' }}>
            <span>Total</span>
            <span>${(cartTotal * 1.08).toFixed(2)}</span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>Proceed to checkout</button>
          <Link to="/" className="btn btn-secondary" style={{ width: '100%', display: 'block', textAlign: 'center' }}>Continue shopping</Link>
        </div>
      </div>
    </main>
  );
}
