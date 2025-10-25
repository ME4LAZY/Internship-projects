'use strict';
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth.js');
const documentRoutes = require('./routes/documents.js');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/securegovt')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('DB error:', err.message));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/docs', documentRoutes);

// serve frontend
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
