import { useEffect, useState } from 'react';
import axios from 'axios';

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patientId: '', doctorId: '', notes: '', medicines: [] });

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setAppointments(res.data));
  }, []);

  const createPrescription = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post('/api/prescriptions', form, { headers: { Authorization: `Bearer ${token}` } });
    alert('Prescription created');
  };

  return (
    <section className="card dashboard-card">
      <h2>Doctor Dashboard</h2>
      <h3>Appointments</h3>
      <ul>
        {appointments.map((item) => (
          <li key={item._id}>{item.reason} · {item.date} {item.time} · {item.status}</li>
        ))}
      </ul>
      <h3>Upload Prescription</h3>
      <form onSubmit={createPrescription}>
        <input placeholder="Patient ID" value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })} />
        <input placeholder="Doctor ID" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} />
        <textarea placeholder="Prescription notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">Create Prescription</button>
      </form>
    </section>
  );
}

export default DoctorDashboard;
