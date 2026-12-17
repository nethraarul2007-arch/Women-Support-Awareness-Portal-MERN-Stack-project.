const mongoose = require('mongoose');

const CATEGORIES = ["Women's Rights", 'Government Schemes', 'Helplines', 'Support Organizations'];

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  category: { type: String, required: [true, 'Category is required'], enum: { values: CATEGORIES, message: 'Invalid category' } },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
  },
  contactNumber: { type: String, trim: true, default: '' },
  websiteLink: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: (v) => !v || /^https?:\/\/[^\s$.?#].[^\s]*$/i.test(v),
      message: 'Website link must be a valid URL',
    },
  },
  dateAdded: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Resource', resourceSchema);
module.exports.CATEGORIES = CATEGORIES;
