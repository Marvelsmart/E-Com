import { useState } from 'react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is your return policy?',
      a: 'We offer 30-day returns on most items. Products must be unworn and in original packaging.'
    },
    {
      q: 'How long does shipping take?',
      a: 'Standard shipping takes 5-7 business days. Express shipping available for 2-3 day delivery.'
    },
    {
      q: 'Do you offer international shipping?',
      a: 'Yes! We ship to 150+ countries. International shipping rates calculated at checkout.'
    },
    {
      q: 'Can I cancel my order?',
      a: 'Orders can be cancelled within 24 hours. Contact support for assistance.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay.'
    },
    {
      q: 'How do I track my order?',
      a: 'You\'ll receive a tracking link via email once your order ships. Track it anytime in your order history.'
    }
  ];

  return (
    <main className="container" style={{ padding: '3rem 0' }}>
      <h1 className="page-title" style={{ marginBottom: '1rem', textAlign: 'center' }}>Frequently Asked Questions</h1>
      <p style={{ textAlign: 'center', color: '#cbd5e1', maxWidth: 600, margin: '0 auto 3rem' }}>
        Find answers to common questions about Aurora Shop, shipping, returns, and more.
      </p>

      <div style={{ maxWidth: 700, margin: '0 auto', display: 'grid', gap: '1rem' }}>
        {faqs.map((faq, index) => (
          <div key={index} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              style={{
                width: '100%',
                padding: '1.5rem',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: 'inherit',
                fontSize: '1rem',
                fontWeight: 600,
                textAlign: 'left'
              }}
            >
              {faq.q}
              <span style={{ fontSize: '1.5rem', transition: 'transform 200ms' }}>
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            {openIndex === index && (
              <div style={{ padding: '0 1.5rem 1.5rem', color: '#cbd5e1', lineHeight: 1.7, borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
