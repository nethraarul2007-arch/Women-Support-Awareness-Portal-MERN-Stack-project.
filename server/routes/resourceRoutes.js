const express = require('express');
const mongoose = require('mongoose');
const Resource = require('../models/Resource');
const protect = require('../middleware/auth');

const router = express.Router();

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const validId = (req, res, next) =>
  mongoose.isValidObjectId(req.params.id) ? next() : res.status(400).json({ message: 'Invalid resource id' });

const handleError = (err, res) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
  }
  res.status(500).json({ message: 'Server error' });
};

// GET /api/resources?search=&category=   (public)
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };
    const resources = await Resource.find(filter).sort({ dateAdded: -1 });
    res.json(resources);
  } catch (err) {
    handleError(err, res);
  }
});

// GET /api/resources/:id   (public)
router.get('/:id', validId, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (err) {
    handleError(err, res);
  }
});

// POST /api/resources   (admin)
router.post('/', protect, async (req, res) => {
  try {
    const { title, category, description, contactNumber, websiteLink } = req.body;
    const resource = await Resource.create({ title, category, description, contactNumber, websiteLink });
    res.status(201).json(resource);
  } catch (err) {
    handleError(err, res);
  }
});

// PUT /api/resources/:id   (admin)
router.put('/:id', protect, validId, async (req, res) => {
  try {
    const { title, category, description, contactNumber, websiteLink } = req.body;
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { title, category, description, contactNumber, websiteLink },
      { new: true, runValidators: true }
    );
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (err) {
    handleError(err, res);
  }
});

// DELETE /api/resources/:id   (admin)
router.delete('/:id', protect, validId, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    handleError(err, res);
  }
});

module.exports = router;
