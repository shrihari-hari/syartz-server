const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  totalOrders: { type: Number, default: 300 },
  happyCustomers: { type: Number, default: 250 },
  rating: { type: Number, default: 4.5 },
  yearsActive: { type: Number, default: 3 }
});

module.exports = mongoose.model('Stats', statsSchema);
