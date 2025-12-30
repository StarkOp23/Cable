// models/Customer.js - NO MIDDLEWARE VERSION
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide customer name'],
    trim: true
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
  },
  address: {
    type: String,
    trim: true
  },
  connectionType: {
    type: String,
    required: [true, 'Please specify connection type'],
    enum: ['cable', 'wifi', 'both'],
    lowercase: true
  },
  connectionDate: {
    type: Date,
    default: Date.now
  },
  monthlyCharge: {
    type: Number,
    default: 0
  },
  pendingAmount: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  notes: {
    type: String,
    trim: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// REMOVE THE PRE-SAVE MIDDLEWARE COMPLETELY
// customerSchema.pre('save', function(next) {
//   this.updatedAt = new Date();
//   next();
// });

// Index for faster searches
customerSchema.index({ name: 'text', phone: 'text' });

module.exports = mongoose.model('Customer', customerSchema);