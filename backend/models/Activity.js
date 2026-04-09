const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  type: { type: String, default: 'Other' },
  category: {
    type: String,
    enum: ['outdoor', 'museum', 'hiking', 'family', 'sports', 'food', 'arts', 'other'],
    default: 'other',
  },
  price: { type: Number, default: 0 },
  rating: { type: Number, default: 4.0 },
  reviewCount: { type: Number, default: 0 },
  ageGroup: { type: String, default: 'All ages' },
  distance: { type: Number, default: 0 },
  locationText: { type: String, default: '' },  // human readable address
  latitude: { type: Number, default: null },     // ← new
  longitude: { type: Number, default: null },    // ← new
  bookingAvailable: { type: Boolean, default: true },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Activity', activitySchema);