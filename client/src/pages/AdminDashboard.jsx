import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const data = [
    { name: 'Patients', value: 120 },
    { name: 'Doctors', value: 18 },
    { name: 'Appointments', value: 45 },
    { name: 'Bills', value: 30 }
  ];

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setAppointments(res.data));
  }, []);

  return (
    <section className="card dashboard-card">
      <h2>Admin Dashboard</h2>
      <div className="chart-card">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <h3>All Appointments</h3>
      <ul>
        {appointments.map((item) => (
          <li key={item._id}>{item.reason} · {item.date} {item.time} · {item.status}</li>
        ))}
      </ul>
    </section>
  );
}

export default AdminDashboard;
