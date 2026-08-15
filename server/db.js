require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');
const seedQuestions = require('./seedData');

const User = require('./models/User');
const Question = require('./models/Question');
const Progress = require('./models/Progress');

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const QUESTIONS_FILE = path.join(DATA_DIR, 'questions.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');

let isMongoConnected = false;

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern100questions';

async function ensureDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    // Ignore error
  }
}

async function readJson(filePath, defaultValue) {
  try {
    await ensureDir();
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return defaultValue;
  }
}

async function writeJson(filePath, data) {
  await ensureDir();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

async function initDb() {
  await ensureDir();

  // Try connecting to MongoDB
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 3000 // Fast timeout if MongoDB is not running locally
    });
    isMongoConnected = true;
    console.log('🍃 Successfully connected to MongoDB Database!');

    // Seed 100 questions into MongoDB if empty
    const count = await Question.countDocuments();
    if (count === 0) {
      console.log('Seeding 100 MERN questions into MongoDB collection...');
      await Question.insertMany(seedQuestions);
    }
  } catch (err) {
    console.log('ℹ️ MongoDB not detected locally/URI. Falling back to local JSON file storage.');
    isMongoConnected = false;

    // Seed JSON fallback database if empty
    const existingQuestions = await readJson(QUESTIONS_FILE, []);
    if (!existingQuestions || existingQuestions.length === 0) {
      console.log('Seeding 100 MERN interview questions into local JSON file database...');
      await writeJson(QUESTIONS_FILE, seedQuestions);
    }
  }
}

// User operations
async function getUsers() {
  if (isMongoConnected) {
    return await User.find({}).lean();
  }
  return await readJson(USERS_FILE, []);
}

async function findUserByEmail(email) {
  if (isMongoConnected) {
    return await User.findOne({ email: email.toLowerCase() }).lean();
  }
  const users = await getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

async function findUserById(id) {
  if (isMongoConnected) {
    return await User.findOne({ id }).lean();
  }
  const users = await getUsers();
  return users.find(u => u.id === id);
}

async function createUser(userData) {
  if (isMongoConnected) {
    const newDoc = new User(userData);
    await newDoc.save();
    return newDoc.toObject();
  }
  const users = await getUsers();
  users.push(userData);
  await writeJson(USERS_FILE, users);
  return userData;
}

// Question operations
async function getQuestions() {
  if (isMongoConnected) {
    return await Question.find({}).sort({ id: 1 }).lean();
  }
  return await readJson(QUESTIONS_FILE, []);
}

async function addQuestions(newQuestions) {
  const existing = await getQuestions();
  const maxId = existing.reduce((max, q) => Math.max(max, q.id || 0), 0);

  const formatted = newQuestions.map((q, idx) => ({
    id: maxId + idx + 1,
    category: q.category || 'General',
    title: q.title || `Question ${maxId + idx + 1}`,
    analogy: q.analogy || '',
    explanation: q.explanation || '',
    answer: q.answer || ''
  }));

  if (isMongoConnected) {
    await Question.insertMany(formatted);
  } else {
    const updated = [...existing, ...formatted];
    await writeJson(QUESTIONS_FILE, updated);
  }

  return formatted;
}

// User Progress operations
async function getUserProgress(userId) {
  if (isMongoConnected) {
    let doc = await Progress.findOne({ userId }).lean();
    if (!doc) {
      return { completed: [], bookmarked: [] };
    }
    return { completed: doc.completed || [], bookmarked: doc.bookmarked || [] };
  }

  const allProgress = await readJson(PROGRESS_FILE, {});
  return allProgress[userId] || { completed: [], bookmarked: [] };
}

async function toggleProgress(userId, questionId, type) { // type: 'completed' | 'bookmarked'
  if (isMongoConnected) {
    let doc = await Progress.findOne({ userId });
    if (!doc) {
      doc = new Progress({ userId, completed: [], bookmarked: [] });
    }

    const list = doc[type] || [];
    const index = list.indexOf(questionId);

    if (index >= 0) {
      list.splice(index, 1);
    } else {
      list.push(questionId);
    }

    doc[type] = list;
    await doc.save();
    return { completed: doc.completed, bookmarked: doc.bookmarked };
  }

  const allProgress = await readJson(PROGRESS_FILE, {});
  if (!allProgress[userId]) {
    allProgress[userId] = { completed: [], bookmarked: [] };
  }

  const list = allProgress[userId][type] || [];
  const index = list.indexOf(questionId);

  if (index >= 0) {
    list.splice(index, 1);
  } else {
    list.push(questionId);
  }

  allProgress[userId][type] = list;
  await writeJson(PROGRESS_FILE, allProgress);
  return allProgress[userId];
}

module.exports = {
  initDb,
  getUsers,
  findUserByEmail,
  findUserById,
  createUser,
  getQuestions,
  addQuestions,
  getUserProgress,
  toggleProgress
};
