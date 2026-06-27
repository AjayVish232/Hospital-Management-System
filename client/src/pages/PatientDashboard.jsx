import { useEffect, useState } from 'react';
import axios from 'axios';

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setAppointments(res.data));
    axios.get('/api/prescriptions', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setPrescriptions(res.data));
  }, []);

  return (
    <section className="card dashboard-card">
      <h2>Patient Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-box"><strong>{appointments.length}</strong><span>Appointments</span></div>
        <div className="stat-box"><strong>{prescriptions.length}</strong><span>Prescriptions</span></div>
      </div>
      <h3>Appointments</h3>
      <ul>
        {appointments.map((item) => (
          <li key={item._id}>{item.reason} · {item.date} {item.time} · {item.status}</li>
        ))}
      </ul>
      <h3>Prescriptions</h3>
      <ul>
        {prescriptions.map((item) => (
          <li key={item._id}>{item.notes}</li>
        ))}
      </ul>
    </section>
  );
}

export default PatientDashboard;
