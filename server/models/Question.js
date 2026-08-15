const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  category: { type: String, required: true },
  title: { type: String, required: true },
  analogy: { type: String, default: '' },
  explanation: { type: String, default: '' },
  answer: { type: String, default: '' }
});

module.exports = mongoose.models.Question || mongoose.model('Question', questionSchema);
