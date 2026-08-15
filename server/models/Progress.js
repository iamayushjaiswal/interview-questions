const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  completed: [{ type: Number }],
  bookmarked: [{ type: Number }]
});

module.exports = mongoose.models.Progress || mongoose.model('Progress', progressSchema);
