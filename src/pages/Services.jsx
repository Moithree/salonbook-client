import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, getToken } from '../services/api';

export default function Services({ user }) {
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:00');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiRequest('/api/services')
      .then((data) => {
        const list = Array.isArray(data) ? data : data.services || [];
        setServices(list);
        const firstId = list[0]?._id || list[0]?.id || '';
        if (firstId) setServiceId(firstId);
      })
      .catch((err) => setError(err.message));
  }, []);

  async function handleBook(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!getToken()) {
      navigate('/login');
      return;
    }

    try {
      const bookingRes = await apiRequest('/api/bookings', {
        method: 'POST',
        body: { serviceId, date, timeSlot },
      });
      const bookingId = bookingRes.booking?._id || bookingRes._id || bookingRes.id;

      const checkoutRes = await apiRequest('/api/payments/create-checkout-session', {
        method: 'POST',
        body: { bookingId },
      });

      if (checkoutRes.url) {
        window.location.href = checkoutRes.url;
      } else {
        setMessage('Booking created. Check My Bookings.');
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section style={{ maxWidth: 820, margin: '32px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: 16 }}>Services & Booking</h1>
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      {message && <p style={{ color: '#059669' }}>{message}</p>}

      <form onSubmit={handleBook} style={{ display: 'grid', gap: 12, marginBottom: 28 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Select Service</span>
          <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} required style={{ padding: 10 }}>
            {services.map((s) => {
              const id = s._id || s.id;
              return (
                <option key={id} value={id}>
                  {s.name} — ${s.price}
                </option>
              );
            })}
          </select>
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <span>Date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={{ padding: 10 }} />
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <span>Time Slot</span>
          <input
            type="time"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
            style={{ padding: 10 }}
          />
        </label>

        <button type="submit" style={{ padding: 12, cursor: 'pointer', fontWeight: 600 }}>
          {user ? 'Book & Continue to Stripe' : 'Login to Book'}
        </button>
      </form>

      <h2>Available Services</h2>
      <ul style={{ display: 'grid', gap: 8, paddingLeft: 18 }}>
        {services.map((s) => (
          <li key={s._id || s.id}>
            <strong>{s.name}</strong> — {s.duration || 30} min — ${s.price}
          </li>
        ))}
      </ul>
    </section>
  );
}