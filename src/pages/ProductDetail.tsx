import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../state/CartContext';
import { useWishlist } from '../state/WishlistContext';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState([
    { author: 'Sarah M.', rating: 5, text: 'Amazing quality! Exceeded my expectations.', date: '2026-04-20' },
    { author: 'John D.', rating: 4, text: 'Great product, fast shipping.', date: '2026-04-15' }
  ]);

  const product = useMemo(() => products.find(item => item.id === id), [id]);
  const inWishlist = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <main className="container" style={{ padding: '3rem 0' }}>
        <p>Product not found.</p>
      </main>
    );
  }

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

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewText.trim()) {
      setReviews([...reviews, {
        author: 'You',
        rating: reviewRating,
        text: reviewText,
        date: new Date().toISOString().split('T')[0]
      }]);
      setReviewText('');
      setShowReviewForm(false);
    }
  };

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <button className="btn btn-secondary" onClick={() => navigate(-1)} style={{ marginBottom: '2rem', padding: '0.65rem 1rem' }}>
        ← Back
      </button>

      <div style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', marginBottom: '3rem' }}>
        {/* Image */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>

        {/* Details */}
        <div>
          <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{product.category}</span>
          <h1 style={{ margin: '0.75rem 0', fontSize: '2.2rem' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.3rem' }}>⭐ {product.rating}</span>
              <span style={{ color: '#94a3b8' }}>({product.reviews} reviews)</span>
            </div>
            <span style={{ color: '#22c55e', fontWeight: 700 }}>✓ In Stock</span>
          </div>

          <p style={{ color: '#cbd5e1', lineHeight: 1.8, marginBottom: '1.5rem' }}>{product.description}</p>

          <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(148, 163, 184, 0.05)', borderRadius: 12 }}>
              <span>Price</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#38bdf8' }}>${product.price}</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-primary" onClick={handleAddToCart} style={{ flex: 1 }}>
                {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={toggleWishlist}
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.5rem', fontSize: '1.3rem' }}
              >
                {inWishlist ? '❤️' : '🤍'}
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.1)', paddingTop: '1.5rem' }}>
            <div style={{ display: 'grid', gap: '0.75rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <p style={{ margin: 0 }}>✓ Free shipping on orders over $50</p>
              <p style={{ margin: 0 }}>✓ 30-day money-back guarantee</p>
              <p style={{ margin: 0 }}>✓ 1-year warranty included</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ borderTop: '2px solid rgba(148, 163, 184, 0.1)', paddingTop: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0 }}>Customer Reviews</h2>
          <button
            className="btn btn-secondary"
            onClick={() => setShowReviewForm(!showReviewForm)}
            style={{ padding: '0.65rem 1.2rem' }}
          >
            Write a Review
          </button>
        </div>

        {showReviewForm && (
          <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <form onSubmit={handleSubmitReview} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Rating</label>
                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '1.5rem' }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        opacity: star <= reviewRating ? 1 : 0.3,
                        transition: 'opacity 150ms'
                      }}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Your Review</label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience..."
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: 12,
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    background: 'rgba(15, 23, 42, 0.5)',
                    color: 'inherit',
                    fontFamily: 'inherit',
                    fontSize: 'inherit'
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary">Submit Review</button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowReviewForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: 'grid', gap: '1rem' }}>
          {reviews.map((review, idx) => (
            <div key={idx} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{review.author}</p>
                  <p style={{ margin: '0.25rem 0 0', color: '#94a3b8', fontSize: '0.85rem' }}>{review.date}</p>
                </div>
                <span style={{ fontSize: '1.1rem' }}>{'⭐'.repeat(review.rating)}</span>
              </div>
              <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.6 }}>{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
