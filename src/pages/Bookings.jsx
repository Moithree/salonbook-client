import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/bookings/my')
      .then((data) => setBookings(Array.isArray(data) ? data : data.bookings || []))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section style={{ maxWidth: 820, margin: '32px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: 16 }}>My Bookings</h1>
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      <ul style={{ display: 'grid', gap: 10, paddingLeft: 18 }}>
        {bookings.map((b) => (
          <li key={b._id || b.id}>
            {b.service?.name || 'Service'} — {b.date} {b.timeSlot} —{' '}
            <strong>{b.paymentStatus || b.status || 'pending'}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}