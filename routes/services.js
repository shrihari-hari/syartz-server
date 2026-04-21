const router = require('express').Router();
const Service = require('../models/Service');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const services = await Service.find().sort({ order: 1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Seed default services
router.post('/seed', auth, async (req, res) => {
  try {
    await Service.deleteMany({});
    const defaults = [
      {
        name: 'Wood Burning Art',
        slug: 'wood-burning',
        description: 'Handmade portrait burned onto natural wood using a pyrography machine. Rich, rustic, long-lasting finish.',
        sizes: ['A4', 'A3', 'A2', '8×8 inch', '10×10 inch', '12×12 inch'],
        shapes: ['Circle', 'Rectangle'],
        includes: 'Frame + Stand',
        bestFor: 'Couples & Single Portraits',
        startingPrice: 999,
        emoji: '🔥',
        order: 1
      },
      {
        name: 'Thread Art',
        slug: 'thread-art',
        description: 'Modern decorative nail & thread artwork on wooden base. Large format, vibrant, wall-ready.',
        sizes: ['2×2 ft', '2.5×2.5 ft', '3×3 ft'],
        shapes: ['Circle', 'Square', 'Heart'],
        includes: 'No Frame (ready to hang)',
        bestFor: 'Couples & Single, Wall Décor',
        startingPrice: 1499,
        emoji: '🧵',
        order: 2
      },
      {
        name: 'Blood Painting',
        slug: 'blood-painting',
        description: 'Ultra-rare portrait painted using blood as medium. Symbolizes deep emotion, sacrifice, and unique bond.',
        sizes: ['A4', 'A3', 'A2'],
        shapes: [],
        includes: 'Frame',
        bestFor: 'Deeply Personal Gifting',
        startingPrice: 1999,
        emoji: '❤️',
        order: 3
      },
      {
        name: 'Pencil Sketch',
        slug: 'pencil-sketch',
        description: 'Realistic graphite pencil sketch with fine shading and true-to-life detailing.',
        sizes: ['A4', 'A3', 'A2'],
        shapes: [],
        includes: 'Frame',
        bestFor: 'All — Couples, Family, Single',
        startingPrice: 599,
        emoji: '✏️',
        order: 4
      }
    ];
    const inserted = await Service.insertMany(defaults);
    res.json({ message: 'Services seeded', services: inserted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
