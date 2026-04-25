import { useState, useMemo } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Newsletter } from '../components/Newsletter';

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(500);
  const [sortBy, setSortBy] = useState('popular');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(p => {
      const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const priceMatch = p.price <= priceRange;
      return categoryMatch && priceMatch;
    });

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      filtered.reverse();
    }

    return filtered;
  }, [selectedCategory, priceRange, sortBy]);

  return (
    <main className="container" style={{ padding: '2rem 0 4rem' }}>
      <section style={{ display: 'grid', gap: '2rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '2rem', background: 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(99,102,241,0.15))' }}>
          <p style={{ margin: 0, color: '#7dd3fc', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Featured collection</p>
          <h1 className="page-title" style={{ marginTop: '1rem', maxWidth: 680 }}>
            Discover premium gear for your next urban adventure.
          </h1>
          <p style={{ marginTop: '1.2rem', maxWidth: 720, color: '#cbd5e1', lineHeight: 1.75 }}>
            A modern storefront with {products.length}+ curated products, fast shopping flow, and clear product presentation for every shopper.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>Category</label>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.6rem 1rem',
                  borderRadius: 8,
                  border: 'none',
                  background: selectedCategory === cat ? '#38bdf8' : 'rgba(148, 163, 184, 0.1)',
                  color: selectedCategory === cat ? '#020617' : '#cbd5e1',
                  cursor: 'pointer',
                  fontWeight: selectedCategory === cat ? 700 : 500,
                  transition: 'all 150ms'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>Max Price: ${priceRange}</label>
          <input
            type="range"
            min="0"
            max="300"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            style={{ width: '100%', cursor: 'pointer' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem 1rem',
              borderRadius: 8,
              border: '1px solid rgba(148, 163, 184, 0.2)',
              background: 'rgba(15, 23, 42, 0.5)',
              color: 'inherit',
              cursor: 'pointer'
            }}
          >
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ margin: 0 }}>Shop the latest drops</h2>
            <p style={{ margin: '0.5rem 0 0', color: '#94a3b8' }}>Fast browsing, polished product cards, and easy checkout.</p>
          </div>
          <span style={{ color: '#cbd5e1', background: 'rgba(148, 163, 184, 0.1)', padding: '0.5rem 1rem', borderRadius: 999, fontSize: '0.9rem' }}>{filteredProducts.length} products</span>
        </div>
      </section>

      {filteredProducts.length > 0 ? (
        <section className="grid grid-3" style={{ marginBottom: '3rem' }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(148, 163, 184, 0.05)', borderRadius: 24 }}>
          <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>No products found matching your filters.</p>
        </div>
      )}

      <Newsletter />
    </main>
  );
}
