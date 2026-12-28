import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <header style={{ borderBottom: '1px solid #e5e7eb', background: '#fff' }}>
      <nav
        style={{
          maxWidth: 1040,
          margin: '0 auto',
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          flexWrap: 'wrap',
        }}
      >
        <Link to="/" style={{ fontWeight: 700, fontSize: 20, textDecoration: 'none', color: '#111827' }}>
          SalonBook
        </Link>
        <Link to="/services" style={{ textDecoration: 'none', color: '#374151' }}>
          Services
        </Link>
        <Link to="/bookings" style={{ textDecoration: 'none', color: '#374151' }}>
          My Bookings
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin" style={{ textDecoration: 'none', color: '#4f46e5', fontWeight: 600 }}>
            Admin
          </Link>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              <span style={{ fontSize: 14, color: '#4b5563' }}>
                {user.email} ({user.role})
              </span>
              <button
                type="button"
                onClick={onLogout}
                style={{ padding: '6px 12px', cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" style={{ textDecoration: 'none', fontWeight: 600, color: '#111827' }}>
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}