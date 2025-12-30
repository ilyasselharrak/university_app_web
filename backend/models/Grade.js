const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  module: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
    required: true
  },
  value: {
    type: Number,
    required: [true, 'Grade value is required'],
    min: [0, 'Grade cannot be negative'],
    max: [20, 'Grade cannot exceed 20']
  },
  semester: {
    type: Number,
    required: true,
    min: 1,
    max: 2
  },
  academicYear: {
    type: String,
    required: true
  },
  gradeType: {
    type: String,
    enum: ['exam', 'continuous', 'final'],
    default: 'final'
  },
  validated: {
    type: Boolean,
    default: false
  },
  validatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  validatedAt: {
    type: Date,
    default: null
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    default: null
  },
  comments: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});



gradeSchema.index({ student: 1, module: 1, semester: 1, academicYear: 1, gradeType: 1 }, { unique: true });

module.exports = mongoose.model('Grade', gradeSchema);