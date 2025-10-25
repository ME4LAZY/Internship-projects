'use strict';
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const router = express.Router();

const userSchema = new mongoose.Schema({
  name: String,
  aadhaar: { type: String, unique: true },
  passwordHash: String
});
const User = mongoose.model('User', userSchema);


router.post('/register', async (req, res) => {
  const { name, aadhaar, password } = req.body;
  if (!name || !aadhaar || !password)
    return res.status(400).json({ message: 'Missing fields' });

  const exists = await User.findOne({ aadhaar });
  if (exists) return res.status(409).json({ message: 'User exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  await new User({ name, aadhaar, passwordHash }).save();

  res.json({ message: 'Registered successfully' });
});


router.post('/login', async (req, res) => {
  const { aadhaar, password } = req.body;
  const user = await User.findOne({ aadhaar });
  if (!user) return res.status(401).json({ message: 'Invalid Aadhaar' });

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return res.status(401).json({ message: 'Wrong password' });

  const token = jwt.sign({ aadhaar }, process.env.JWT_SECRET || 'secret');
  res.json({ message: 'Login success', token });
});

module.exports = router;
