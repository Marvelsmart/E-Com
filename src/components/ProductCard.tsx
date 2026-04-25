import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../state/CartContext';
import { useWishlist } from '../state/WishlistContext';
import type { Product } from '../data/products';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const { dispatch } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    dispatch({ type: 'ADD', product });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <article className="card shadow-soft" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', height: 240, overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
          {product.badge && (
            <span style={{
              background: '#22c55e',
              color: '#020617',
              borderRadius: 999,
              padding: '0.4rem 0.7rem',
              fontWeight: 700,
              fontSize: '0.75rem'
            }}>
              {product.badge}
            </span>
          )}
          <button
            onClick={toggleWishlist}
            style={{
              background: inWishlist ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 36,
              height: 36,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              transition: 'all 180ms ease'
            }}
          >
            {inWishlist ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
      <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{product.category}</span>
          <span style={{ fontWeight: 700, color: '#38bdf8' }}>${product.price}</span>
        </div>
        <h3 style={{ margin: 0, marginBottom: '0.5rem', fontSize: '1.1rem', lineHeight: 1.3 }}>{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
          <span>⭐ {product.rating}</span>
          <span style={{ color: '#94a3b8' }}>({product.reviews} reviews)</span>
        </div>
        <p style={{ color: '#cbd5e1', margin: '0 0 auto 0', fontSize: '0.9rem', minHeight: 48, lineHeight: 1.5 }}>{product.description}</p>
        <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem' }}>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary"
            style={{ width: '100%', fontSize: '0.9rem' }}
          >
            {isAdded ? '✓ Added!' : 'Add to Cart'}
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-secondary" style={{ width: '100%', textAlign: 'center', fontSize: '0.9rem' }}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
