export function About() {
  return (
    <main className="container" style={{ padding: '3rem 0' }}>
      <div style={{ maxWidth: 800 }}>
        <h1 className="page-title" style={{ marginBottom: '2rem' }}>About Aurora Shop</h1>

        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, marginBottom: '1rem' }}>Our Story</h2>
          <p style={{ color: '#cbd5e1', lineHeight: 1.8, marginBottom: '1rem' }}>
            Aurora Shop was founded in 2020 with a simple mission: to bring premium, beautifully designed products directly to you. We believe that great design and quality should be accessible to everyone.
          </p>
          <p style={{ color: '#cbd5e1', lineHeight: 1.8 }}>
            From humble beginnings, we've grown into a trusted destination for thousands of customers worldwide, all united by a passion for excellence and innovation.
          </p>
        </div>

        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, marginBottom: '1rem' }}>Our Values</h2>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'minmax(0, 1fr)', marginTop: '1rem' }}>
            <div>
              <h3 style={{ margin: 0, marginBottom: '0.5rem', color: '#38bdf8' }}>Quality First</h3>
              <p style={{ margin: 0, color: '#cbd5e1' }}>Every product is carefully selected and tested to ensure it meets our high standards.</p>
            </div>
            <div>
              <h3 style={{ margin: 0, marginBottom: '0.5rem', color: '#38bdf8' }}>Customer Focused</h3>
              <p style={{ margin: 0, color: '#cbd5e1' }}>Your satisfaction is our priority. We're here to support you every step of the way.</p>
            </div>
            <div>
              <h3 style={{ margin: 0, marginBottom: '0.5rem', color: '#38bdf8' }}>Sustainable</h3>
              <p style={{ margin: 0, color: '#cbd5e1' }}>We're committed to eco-friendly practices and responsible sourcing.</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ margin: 0, marginBottom: '1rem' }}>By The Numbers</h2>
          <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginTop: '1.5rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#38bdf8' }}>50K+</div>
              <p style={{ color: '#cbd5e1', margin: '0.5rem 0 0' }}>Happy Customers</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#38bdf8' }}>200+</div>
              <p style={{ color: '#cbd5e1', margin: '0.5rem 0 0' }}>Products</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#38bdf8' }}>150K+</div>
              <p style={{ color: '#cbd5e1', margin: '0.5rem 0 0' }}>Orders Shipped</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
