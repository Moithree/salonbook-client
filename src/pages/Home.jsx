import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section style={{ maxWidth: 920, margin: '40px auto', padding: '0 20px' }}>
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 12,
          padding: 32,
        }}
      >
        <h1 style={{ fontSize: 34, margin: '0 0 12px', color: '#111827' }}>
          Book Your Salon Appointment Online
        </h1>
        <p style={{ color: '#4b5563', lineHeight: 1.6, margin: '0 0 24px' }}>
          Choose a service, pick a time slot, and pay securely via Stripe sandbox. Booking status updates
          automatically after webhook confirmation.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link
            to="/services"
            style={{
              background: '#111827',
              color: '#ffffff',
              padding: '10px 18px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Browse Services & Book
          </Link>
          <Link
            to="/bookings"
            style={{
              background: '#ffffff',
              border: '1px solid #111827',
              color: '#111827',
              padding: '10px 18px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            View My Bookings
          </Link>
        </div>
      </div>
    </section>
  );
}