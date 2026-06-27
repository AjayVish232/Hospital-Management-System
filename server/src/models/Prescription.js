import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    notes: { type: String, required: true },
    medicines: [{ name: String, dosage: String }],
    fileUrl: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('Prescription', prescriptionSchema);
