import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { apiRequest } from '../services/api';

export default function Admin({ user }) {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') return;
    apiRequest('/api/admin/bookings')
      .then((data) => setBookings(Array.isArray(data) ? data : data.bookings || []))
      .catch((err) => setError(err.message));
  }, [user]);

  if (user && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <section style={{ maxWidth: 920, margin: '32px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: 16 }}>Admin Bookings</h1>
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      <ul style={{ display: 'grid', gap: 10, paddingLeft: 18 }}>
        {bookings.map((b) => (
          <li key={b._id || b.id}>
            {b.user?.email || 'Customer'} — {b.service?.name || 'Service'} — {b.date} {b.timeSlot} —{' '}
            <strong>{b.paymentStatus || b.status || 'pending'}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}