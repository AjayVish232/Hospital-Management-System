import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

const api = axios.create({ baseURL: '/api' });

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!token) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) return <Navigate to="/" replace />;
  return children;
}

function App() {
  const [message, setMessage] = useState('Loading...');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  useEffect(() => {
    api.get('/health').then((res) => setMessage(res.data.message)).catch(() => setMessage('Backend not connected yet'));
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="hero">
          <div className="hero-nav">
            <div>
              <p className="eyebrow">React + Express + MongoDB</p>
              <h1>Hospital Management System</h1>
            </div>
            <div className="nav-links">
              {user ? (
                <>
                  <span className="user-chip">{user.name} · {user.role}</span>
                  <button className="ghost-btn" onClick={logout}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/register">Register</Link>
                </>
              )}
            </div>
          </div>
          <p className="subtitle">Role-based hospital workflows covering patients, doctors, admins, billing, appointments, and pharmacy operations.</p>
        </header>

        <main className="grid">
          <section className="card">
            <h2>Core Modules</h2>
            <ul>
              <li>Patient login and profile</li>
              <li>Doctor dashboard and appointments</li>
              <li>Admin management console</li>
              <li>Appointment booking and approvals</li>
              <li>Prescription upload and viewing</li>
              <li>Billing and pharmacy workflows</li>
            </ul>
          </section>

          <section className="card status-card">
            <h2>System Status</h2>
            <p>{message}</p>
            <p className="hint">The frontend connects to the backend API and supports role-based navigation.</p>
          </section>
        </main>

        <Routes>
          <Route path="/login" element={<LoginPage onAuth={(u) => setUser(u)} />} />
          <Route path="/register" element={<RegisterPage onAuth={(u) => setUser(u)} />} />
          <Route path="/patient" element={<ProtectedRoute role="patient"><PatientDashboard /></ProtectedRoute>} />
          <Route path="/doctor" element={<ProtectedRoute role="doctor"><DoctorDashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to={user ? `/${user.role}` : '/login'} replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
