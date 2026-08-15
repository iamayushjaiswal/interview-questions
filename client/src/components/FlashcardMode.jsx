import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, CheckCircle, Bookmark, Lightbulb, Cpu, MessageSquare, X } from 'lucide-react';

export default function FlashcardMode({
  questions,
  completedIds,
  bookmarkedIds,
  onToggleCompleted,
  onToggleBookmarked,
  onClose
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentQ = questions[currentIndex];
  const isCompleted = currentQ ? completedIds.includes(currentQ.id) : false;
  const isBookmarked = currentQ ? bookmarkedIds.includes(currentQ.id) : false;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        nextCard();
      } else if (e.key === 'ArrowLeft') {
        prevCard();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, questions.length]);

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % questions.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + questions.length) % questions.length);
  };

  if (!currentQ) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: '#fff' }}>
        <h2>No questions available for this filter.</h2>
        <button onClick={onClose} className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to List
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '850px',
      margin: '20px auto',
      width: '95%',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      {/* Top Bar: Progress & Exit */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'var(--text-muted)'
      }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
          Flashcard <span style={{ color: '#fff' }}>{currentIndex + 1}</span> of <span style={{ color: '#fff' }}>{questions.length}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.8rem', background: 'rgba(255, 255, 255, 0.08)', padding: '4px 10px', borderRadius: '12px' }}>
            Press <kbd style={{ background: '#000', padding: '2px 6px', borderRadius: '4px' }}>Space</kbd> to flip • <kbd style={{ background: '#000', padding: '2px 6px', borderRadius: '4px' }}>← / →</kbd> to navigate
          </span>
          <button onClick={onClose} className="btn btn-secondary" style={{ padding: '6px 12px' }}>
            <X size={16} /> Exit
          </button>
        </div>
      </div>

      {/* Main Flashcard container */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="glass-panel"
        style={{
          minHeight: '380px',
          padding: '36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          cursor: 'pointer',
          border: isFlipped ? '1px solid rgba(236, 72, 153, 0.4)' : '1px solid var(--border-glow)',
          boxShadow: isFlipped ? '0 10px 40px rgba(236, 72, 153, 0.15)' : '0 10px 40px rgba(99, 102, 241, 0.15)',
          position: 'relative',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {/* Card Header: Category & Bookmark */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="badge badge-react" style={{ fontSize: '0.8rem' }}>
            {currentQ.category}
          </span>

          <div style={{ display: 'flex', gap: '8px' }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => onToggleBookmarked(currentQ.id)}
              className="btn btn-secondary"
              style={{ padding: '6px 10px', color: isBookmarked ? '#ec4899' : 'inherit' }}
            >
              <Bookmark size={16} fill={isBookmarked ? '#ec4899' : 'none'} />
            </button>
            <button
              onClick={() => onToggleCompleted(currentQ.id)}
              className="btn"
              style={{
                padding: '6px 12px',
                fontSize: '0.8rem',
                background: isCompleted ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(255, 255, 255, 0.08)',
                color: isCompleted ? '#fff' : 'var(--text-muted)'
              }}
            >
              <CheckCircle size={15} /> {isCompleted ? 'Mastered' : 'Mark Done'}
            </button>
          </div>
        </div>

        {/* Card Body */}
        {!isFlipped ? (
          /* FRONT SIDE: QUESTION */
          <div style={{ margin: '30px 0', textAlign: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: '#a5b4fc', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              Question #{currentQ.id}
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '12px', color: '#fff', lineHeight: 1.4 }}>
              {currentQ.title}
            </h2>
            <div style={{ marginTop: '30px', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <RotateCw size={14} /> Click or press Space to reveal answer
            </div>
          </div>
        ) : (
          /* BACK SIDE: ANSWER DETAILS */
          <div style={{ margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '14px', animation: 'fadeIn 0.25s ease' }}>
            {currentQ.analogy && (
              <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px 16px', borderRadius: '8px', borderLeft: '3px solid #6366f1' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#a5b4fc', textTransform: 'uppercase' }}>
                  💡 Analogy
                </div>
                <div style={{ fontSize: '0.95rem', color: '#e0e7ff', fontStyle: 'italic', marginTop: '2px' }}>
                  "{currentQ.analogy}"
                </div>
              </div>
            )}

            {currentQ.explanation && (
              <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px 16px', borderRadius: '8px', borderLeft: '3px solid #06b6d4' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase' }}>
                  ⚙️ Technical Concept
                </div>
                <div style={{ fontSize: '0.9rem', color: '#d1d5db', marginTop: '2px', lineHeight: 1.5 }}>
                  {currentQ.explanation}
                </div>
              </div>
            )}

            {currentQ.answer && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px 16px', borderRadius: '8px', borderLeft: '3px solid #10b981' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#34d399', textTransform: 'uppercase' }}>
                  🗣️ Say It Like This
                </div>
                <div style={{ fontSize: '0.95rem', color: '#ecfdf5', fontWeight: 600, marginTop: '2px', lineHeight: 1.5 }}>
                  "{currentQ.answer}"
                </div>
              </div>
            )}
          </div>
        )}

        {/* Card Footer indicator */}
        <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textAlign: 'center' }}>
          {isFlipped ? 'Click card to show question' : 'Click card to flip'}
        </div>
      </div>

      {/* Navigation Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={prevCard} className="btn btn-secondary" style={{ padding: '10px 20px' }}>
          <ArrowLeft size={18} /> Previous
        </button>

        <button 
          onClick={() => {
            onToggleCompleted(currentQ.id);
            nextCard();
          }} 
          className="btn btn-primary"
          style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
        >
          <CheckCircle size={18} /> Got it! (Next)
        </button>

        <button onClick={nextCard} className="btn btn-secondary" style={{ padding: '10px 20px' }}>
          Next <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
