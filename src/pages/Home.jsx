import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section style={{ maxWidth: 920, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: 36, marginBottom: 12 }}>Book Your Salon Appointment Online</h1>
      <p style={{ color: '#4b5563', lineHeight: 1.6, marginBottom: 24 }}>
        Choose a service, pick a time slot, and pay securely via Stripe sandbox. Booking status updates
        automatically after webhook confirmation.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link
          to="/services"
          style={{
            background: '#111827',
            color: '#fff',
            padding: '10px 18px',
            borderRadius: 6,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Browse Services & Book
        </Link>
        <Link
          to="/bookings"
          style={{
            border: '1px solid #d1d5db',
            color: '#111827',
            padding: '10px 18px',
            borderRadius: 6,
            textDecoration: 'none',
          }}
        >
          View My Bookings
        </Link>
      </div>
    </section>
  );
}