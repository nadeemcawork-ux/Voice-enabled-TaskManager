const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    date: { type: String, required: true }, // e.g. "2026-08-15"
    time: { type: String, required: true }, // e.g. "14:30"
    reminder: {
      type: String,
      enum: ['at_time', '5_min', '10_min', '30_min', '1_hour'],
      default: 'at_time',
    },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);