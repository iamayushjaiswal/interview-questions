import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import ProgressHeader from './components/ProgressHeader';
import QuestionCard from './components/QuestionCard';
import FlashcardMode from './components/FlashcardMode';
import AuthModal from './components/AuthModal';
import UploadModal from './components/UploadModal';
import { getApiUrl } from './config';

export default function App() {
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [completedIds, setCompletedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  // UI state
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'flashcards'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('all'); // 'all' | 'completed' | 'uncompleted' | 'bookmarked'
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'System Design & DevOps'];

  // Fetch Auth & Data on Mount
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    const authHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};

    try {
      // 1. Verify User Session if token exists
      if (token) {
        const userRes = await fetch(getApiUrl('/api/auth/me'), { headers: authHeaders });
        const userData = await userRes.json();
        if (userData.user) setUser(userData.user);
      }

      // 2. Fetch Questions
      const questionsRes = await fetch(getApiUrl('/api/questions'));
      const questionsData = await questionsRes.json();
      setQuestions(questionsData);

      // 3. Fetch User Progress
      const progressRes = await fetch(getApiUrl('/api/progress'), { headers: authHeaders });
      const progressData = await progressRes.json();
      if (progressData) {
        setCompletedIds(progressData.completed || []);
        setBookmarkedIds(progressData.bookmarked || []);
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle Completion Checkbox
  const handleToggleCompleted = async (questionId) => {
    const isNowCompleted = !completedIds.includes(questionId);
    
    // Optimistic UI update
    setCompletedIds(prev => 
      isNowCompleted ? [...prev, questionId] : prev.filter(id => id !== questionId)
    );

    // Celebration effect on completing a question!
    if (isNowCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }

    // Sync with Server
    const token = localStorage.getItem('token');
    const authHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};

    try {
      const res = await fetch(getApiUrl('/api/progress/toggle'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ questionId, type: 'completed' })
      });
      const data = await res.json();
      if (data.completed) {
        setCompletedIds(data.completed);
      }
    } catch (err) {
      console.error('Failed to sync completion state:', err);
    }
  };

  // Toggle Bookmark
  const handleToggleBookmarked = async (questionId) => {
    const isNowBookmarked = !bookmarkedIds.includes(questionId);
    
    // Optimistic UI update
    setBookmarkedIds(prev => 
      isNowBookmarked ? [...prev, questionId] : prev.filter(id => id !== questionId)
    );

    // Sync with Server
    const token = localStorage.getItem('token');
    const authHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};

    try {
      const res = await fetch(getApiUrl('/api/progress/toggle'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ questionId, type: 'bookmarked' })
      });
      const data = await res.json();
      if (data.bookmarked) {
        setBookmarkedIds(data.bookmarked);
      }
    } catch (err) {
      console.error('Failed to sync bookmark state:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    fetchInitialData();
  };

  // Filter questions logic
  const filteredQuestions = questions.filter(q => {
    // 1. Category Filter
    if (selectedCategory !== 'All' && q.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }

    // 2. Status Filter
    if (selectedStatus === 'completed' && !completedIds.includes(q.id)) return false;
    if (selectedStatus === 'uncompleted' && completedIds.includes(q.id)) return false;
    if (selectedStatus === 'bookmarked' && !bookmarkedIds.includes(q.id)) return false;

    // 3. Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      return (
        q.title.toLowerCase().includes(query) ||
        q.analogy.toLowerCase().includes(query) ||
        q.explanation.toLowerCase().includes(query) ||
        q.answer.toLowerCase().includes(query)
      );
    }

    return true;
  });

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
      {/* Sticky Header Navigation */}
      <Navbar
        user={user}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main View Modes */}
      {viewMode === 'flashcards' ? (
        <FlashcardMode
          questions={filteredQuestions}
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          onToggleCompleted={handleToggleCompleted}
          onToggleBookmarked={handleToggleBookmarked}
          onClose={() => setViewMode('list')}
        />
      ) : (
        <main style={{ maxWidth: '1280px', width: '95%', margin: '0 auto' }}>
          {/* Progress & Category Filter Header */}
          <ProgressHeader
            questions={questions}
            completedIds={completedIds}
            bookmarkedIds={bookmarkedIds}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categories={categories}
          />

          {/* Question List View */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Loading 100 MERN Stack Questions...</div>
            </div>
          ) : filteredQuestions.length === 0 ? (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              <h3>No questions match your current filters.</h3>
              <button 
                onClick={() => { setSelectedCategory('All'); setSelectedStatus('all'); setSearchQuery(''); }}
                className="btn btn-outline"
                style={{ marginTop: '16px' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px', fontWeight: 600 }}>
                Showing {filteredQuestions.length} of {questions.length} questions
              </div>
              {filteredQuestions.map(q => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  isCompleted={completedIds.includes(q.id)}
                  isBookmarked={bookmarkedIds.includes(q.id)}
                  onToggleCompleted={handleToggleCompleted}
                  onToggleBookmarked={handleToggleBookmarked}
                />
              ))}
            </div>
          )}
        </main>
      )}

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          fetchInitialData();
        }}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onRefreshQuestions={fetchInitialData}
      />
    </div>
  );
}
