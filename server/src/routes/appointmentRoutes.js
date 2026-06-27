import express from 'express';
import Appointment from '../models/Appointment.js';
import { protect, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const appointment = await Appointment.create({ ...req.body, patientId: req.user.id });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const appointments = await Appointment.find(
      req.user.role === 'patient' ? { patientId: req.user.id } : {}
    ).populate('patientId', 'name email').populate('doctorId', 'name department');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id/status', protect, authorizeRoles('doctor', 'admin'), async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
