const { initDb, getQuestions, getUsers, createUser, getUserProgress, toggleProgress } = require('./db');

async function testBackend() {
  console.log('--- Testing Backend Initialization & DB ---');
  await initDb();

  const questions = await getQuestions();
  console.log(`✅ Loaded ${questions.length} questions from database.`);

  const sampleQ = questions[0];
  console.log(`Sample Question #${sampleQ.id}: [${sampleQ.category}] ${sampleQ.title}`);
  console.log(`Analogy: ${sampleQ.analogy}`);

  // Test progress toggle
  const testUserId = 'test_user_123';
  await toggleProgress(testUserId, 1, 'completed');
  await toggleProgress(testUserId, 1, 'bookmarked');

  const progress = await getUserProgress(testUserId);
  console.log('✅ User progress test:', progress);

  console.log('--- Backend Test Completed Successfully ---');
}

testBackend().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
