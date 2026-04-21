const router = require('express').Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const adminUser = process.env.ADMIN_USERNAME || 'shubham';
  const adminHash = process.env.ADMIN_PASSWORD_HASH;

  if (username !== adminUser) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  let valid = false;
  if (adminHash) {
    valid = await bcrypt.compare(password, adminHash);
  } else {
    // fallback plain text for dev (set ADMIN_PASSWORD in .env)
    valid = password === process.env.ADMIN_PASSWORD;
  }

  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '24h' });
  res.json({ token });
});

module.exports = router;
