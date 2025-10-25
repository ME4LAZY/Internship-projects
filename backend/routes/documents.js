'use strict';
const express = require('express');
const multer = require('multer');
const Document = require('../models/Document');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });


router.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  const doc = await new Document({
    filename: req.file.originalname,
    ownerAadhaar: req.body.aadhaar
  }).save();
  res.json({ message: 'File uploaded', document: doc });
});


router.post('/share', async (req, res) => {
  const { filename, shareWith } = req.body;
  const doc = await Document.findOne({ filename });
  if (!doc) return res.status(404).json({ message: 'Not found' });
  doc.sharedWith.push(shareWith);
  await doc.save();
  res.json({ message: `Shared with ${shareWith}` });
});


router.get('/:aadhaar', async (req, res) => {
  const docs = await Document.find({ ownerAadhaar: req.params.aadhaar });
  res.json(docs);
});

module.exports = router;
