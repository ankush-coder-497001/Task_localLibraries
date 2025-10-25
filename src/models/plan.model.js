const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Plan name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Plan description is required']
  },
  duration: {
    type: Number,  // in days
    required: [true, 'Plan duration is required']
  },
  price: {
    type: Number,
    required: [true, 'Plan price is required']
  },
  mealsPerDay: {
    type: Number,
    required: [true, 'Number of meals per day is required']
  },
  mealOptions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Meal'
  }],
  features: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  category: {
    type: String,
    enum: ['weight-loss', 'muscle-gain', 'maintenance', 'vegan', 'keto'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Plan', planSchema);