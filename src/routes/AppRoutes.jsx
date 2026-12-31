import { Navigate, Route, Routes } from 'react-router-dom';
import Admin from '../pages/Admin';
import Bookings from '../pages/Bookings';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Services from '../pages/Services';

export default function AppRoutes({ user, onAuth }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services user={user} />} />
      <Route path="/login" element={<Login onAuth={onAuth} />} />
      <Route path="/register" element={<Register onSuccess={onAuth} />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/admin" element={<Admin user={user} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}