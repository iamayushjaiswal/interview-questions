const express = require('express');
const router = express.Router();
const { getUserProgress, toggleProgress } = require('../db');
const { authenticateToken } = require('../middleware/auth');

// Get user progress
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'guest';
    const progress = await getUserProgress(userId);
    res.json(progress);
  } catch (err) {
    console.error('Error fetching progress:', err);
    res.status(500).json({ error: 'Failed to fetch user progress.' });
  }
});

// Toggle completion or bookmark
router.post('/toggle', authenticateToken, async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'guest';
    const { questionId, type } = req.body; // type: 'completed' | 'bookmarked'

    if (!questionId || !['completed', 'bookmarked'].includes(type)) {
      return res.status(400).json({ error: 'Valid questionId and type (completed|bookmarked) are required.' });
    }

    const updatedProgress = await toggleProgress(userId, parseInt(questionId, 10), type);
    res.json(updatedProgress);
  } catch (err) {
    console.error('Error toggling progress:', err);
    res.status(500).json({ error: 'Failed to update progress.' });
  }
});

module.exports = router;
