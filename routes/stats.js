const router = require('express').Router();
const Stats = require('../models/Stats');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) {
      stats = await Stats.create({});
    }
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/', auth, async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) stats = new Stats();
    Object.assign(stats, req.body);
    await stats.save();
    res.json(stats);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
