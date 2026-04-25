import { useWishlist } from '../state/WishlistContext';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Link } from 'react-router-dom';

export function Wishlist() {
  const { wishlist } = useWishlist();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <main className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="card" style={{ padding: '3rem' }}>
          <p style={{ fontSize: '3rem', margin: '0 0 1rem' }}>❤️</p>
          <h1 className="page-title" style={{ marginBottom: '1rem' }}>Your Wishlist is Empty</h1>
          <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>Save your favorite items for later.</p>
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '2rem' }}>My Wishlist ({wishlistProducts.length})</h1>
      <section className="grid grid-3">
        {wishlistProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
