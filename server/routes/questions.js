const express = require('express');
const router = express.Router();
const { getQuestions, addQuestions } = require('../db');

// Get all questions (with category/search filtering)
router.get('/', async (req, res) => {
  try {
    let questions = await getQuestions();
    const { category, search } = req.query;

    if (category && category !== 'All') {
      questions = questions.filter(q => q.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const query = search.toLowerCase();
      questions = questions.filter(q => 
        q.title.toLowerCase().includes(query) ||
        q.analogy.toLowerCase().includes(query) ||
        q.explanation.toLowerCase().includes(query) ||
        q.answer.toLowerCase().includes(query)
      );
    }

    res.json(questions);
  } catch (err) {
    console.error('Error fetching questions:', err);
    res.status(500).json({ error: 'Failed to fetch questions.' });
  }
});

// Import new questions (JSON upload)
router.post('/upload-json', async (req, res) => {
  try {
    const { questions } = req.body;
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'Invalid payload. Provide an array of questions.' });
    }

    const added = await addQuestions(questions);
    res.status(201).json({ message: `Successfully imported ${added.length} questions.`, added });
  } catch (err) {
    console.error('Import error:', err);
    res.status(500).json({ error: 'Failed to import questions.' });
  }
});

module.exports = router;
