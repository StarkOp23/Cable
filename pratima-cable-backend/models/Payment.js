const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Please provide customer reference']
  },
  customerName: {
    type: String,
    required: [true, 'Please provide customer name']
  },
  amount: {
    type: Number,
    required: [true, 'Please provide payment amount'],
    min: [0, 'Amount cannot be negative']
  },
  paymentDate: {
    type: Date,
    required: [true, 'Please provide payment date'],
    default: Date.now
  },
  connectionType: {
    type: String,
    required: [true, 'Please specify connection type'],
    enum: ['cable', 'wifi'],
    lowercase: true
  },
  paymentType: {
    type: String,
    required: [true, 'Please specify payment type'],
    enum: ['cash', 'upi', 'bank_transfer', 'cheque'],
    lowercase: true
  },
  paymentStatus: {
    type: String,
    enum: ['full', 'partial', 'pending'],
    default: 'full'
  },
  pendingAmount: {
    type: Number,
    default: 0,
    min: [0, 'Pending amount cannot be negative']
  },
  transactionId: {
    type: String,
    trim: true
  },
  month: {
    type: String, // Format: "YYYY-MM"
    // NOT REQUIRED - will be set in controller
  },
  year: {
    type: Number,
    // NOT REQUIRED - will be set in controller
  },
  notes: {
    type: String,
    trim: true
  },
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// NO MIDDLEWARE AT ALL - remove all pre-save hooks

// Index for faster queries
paymentSchema.index({ customer: 1, paymentDate: -1 });
paymentSchema.index({ month: 1, year: 1 });
paymentSchema.index({ connectionType: 1 });

module.exports = mongoose.model('Payment', paymentSchema);