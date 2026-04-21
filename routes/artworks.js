const router = require('express').Router();
const Artwork = require('../models/Artwork');
const auth = require('../middleware/auth');

// GET all artworks (with optional filters)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.artType) filter.artType = req.query.artType;
    const artworks = await Artwork.find(filter).sort({ createdAt: -1 });
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new artwork (protected)
router.post('/', auth, async (req, res) => {
  try {
    const artwork = new Artwork(req.body);
    await artwork.save();
    res.status(201).json(artwork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH toggle featured (protected)
router.patch('/:id/featured', auth, async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Not found' });
    artwork.featured = !artwork.featured;
    await artwork.save();
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE artwork (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Artwork.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
