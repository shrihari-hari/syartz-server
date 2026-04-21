const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  sizes: [String],
  shapes: [String],
  includes: String,
  bestFor: String,
  startingPrice: { type: Number, required: true },
  emoji: String,
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Service', serviceSchema);
