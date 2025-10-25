'use strict';
const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  filename: String,
  ownerAadhaar: String,
  uploadedAt: { type: Date, default: Date.now },
  sharedWith: [String]
});

module.exports = mongoose.model('Document', documentSchema);
