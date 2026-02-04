import mongoose from 'mongoose';

const ServiceRequestSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customerName: String,
  address: String,
  mainCategory: {
    type: String,
    required: [true, 'Please provide a main category'],
  },
  subCategory: {
    type: String,
    required: [true, 'Please provide a sub category'],
  },
  issueDescription: {
    type: String,
    required: [true, 'Please describe the issue'],
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'resolved'],
    default: 'pending',
  },
  assignedAdminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  adminNotes: {
    type: String,
  },
  scheduledTime: {
    type: Date,
  },
  feedback: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.ServiceRequest || mongoose.model('ServiceRequest', ServiceRequestSchema);
