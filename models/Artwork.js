const mongoose = require('mongoose');

const artworkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['couple', 'family', 'single'], required: true },
  artType: { type: String, enum: ['wood-burning', 'thread-art', 'blood-painting', 'pencil-sketch'] },
  imageUrl: { type: String, required: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Artwork', artworkSchema);
