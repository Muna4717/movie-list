const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  genre: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  poster: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['unwatched', 'watched'],
    default: 'unwatched'
  },
  review: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);