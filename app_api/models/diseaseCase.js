// app_api/models/diseaseCase.js
const mongoose = require('mongoose');

const diseaseCaseSchema = new mongoose.Schema({
  diseaseName: {
    type: String,
    required: true,
    index: true
  },
  patientName: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  severity: {
    type: String,
    enum: ['Mild', 'Moderate', 'Severe', 'Critical'],
    default: 'Mild'
  },
  status: {
    type: String,
    enum: ['Active', 'Recovered', 'Fatal'],
    default: 'Active'
  },
  symptoms: [String],
  // Geospatial data
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  address: {
    type: String,
    required: true
  },
  reportedDate: {
    type: Date,
    default: Date.now,
    required: true
  },
  notes: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create 2dsphere index for geospatial queries
diseaseCaseSchema.index({ location: '2dsphere' });

// Create compound index for better query performance
diseaseCaseSchema.index({ diseaseName: 1, reportedDate: -1 });

mongoose.model('DiseaseCase', diseaseCaseSchema);
