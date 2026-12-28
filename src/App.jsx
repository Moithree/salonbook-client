import { useEffect, useState } from 'react';
import { HashRouter } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import { apiRequest, getToken, setToken } from './services/api';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!getToken()) return;
    apiRequest('/api/auth/me')
      .then((data) => setUser(data.user || data))
      .catch(() => setToken(''));
  }, []);

  function handleLogout() {
    setToken('');
    setUser(null);
  }

  return (
    <HashRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f9fafb' }}>
        <Navbar user={user} onLogout={handleLogout} />
        <main style={{ flex: 1 }}>
          <AppRoutes user={user} onAuth={setUser} />
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}