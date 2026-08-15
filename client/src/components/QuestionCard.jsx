import React, { useState } from 'react';
import { Check, Bookmark, ChevronDown, ChevronUp, Eye, EyeOff, Lightbulb, Cpu, MessageSquare } from 'lucide-react';

export default function QuestionCard({
  question,
  isCompleted,
  isBookmarked,
  onToggleCompleted,
  onToggleBookmarked
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAnswer, setShowAnswer] = useState(true);

  // Category badge class
  const getBadgeClass = (cat) => {
    switch (cat) {
      case 'MongoDB': return 'badge-mongodb';
      case 'Express.js': return 'badge-express';
      case 'React.js': return 'badge-react';
      case 'Node.js': return 'badge-node';
      case 'System Design & DevOps': return 'badge-sysdesign';
      default: return 'badge-mongodb';
    }
  };

  return (
    <div 
      className={`glass-panel animate-fade-in ${isCompleted ? 'completed-card' : ''}`}
      style={{
        padding: '20px',
        marginBottom: '16px',
        borderLeft: isCompleted ? '4px solid #10b981' : isBookmarked ? '4px solid #ec4899' : '1px solid var(--border-glass)',
        opacity: isCompleted ? 0.92 : 1,
        transition: 'all 0.25s ease'
      }}
    >
      {/* Header row: Checkbox, Title, Category Badge, Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px' }}>
        
        {/* Left: Checkbox & Title */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1 }}>
          {/* Completion Checkbox */}
          <div 
            onClick={() => onToggleCompleted(question.id)}
            className="checkbox-wrapper"
            title={isCompleted ? "Mark as uncompleted" : "Mark as completed"}
            style={{ marginTop: '2px' }}
          >
            <div className={`checkbox-custom ${isCompleted ? 'checked' : ''}`}>
              {isCompleted && <Check size={18} color="#ffffff" strokeWidth={3} />}
            </div>
          </div>

          {/* Question Title & Category */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span className={`badge ${getBadgeClass(question.category)}`}>
                {question.category}
              </span>
              {isCompleted && (
                <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Check size={14} /> Mastered
                </span>
              )}
            </div>

            <h3 
              onClick={() => setIsExpanded(!isExpanded)}
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: isCompleted ? '#e5e7eb' : '#ffffff',
                textDecoration: isCompleted ? 'none' : 'none',
                cursor: 'pointer',
                lineHeight: 1.4
              }}
            >
              {question.title}
            </h3>
          </div>
        </div>

        {/* Right Action Icons: Bookmark & Expand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {/* Bookmark Button */}
          <button
            onClick={() => onToggleBookmarked(question.id)}
            style={{
              background: isBookmarked ? 'rgba(236, 72, 153, 0.2)' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              color: isBookmarked ? '#ec4899' : 'var(--text-muted)',
              transition: 'var(--transition-fast)'
            }}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark Question"}
          >
            <Bookmark size={18} fill={isBookmarked ? '#ec4899' : 'none'} />
          </button>

          {/* Expand / Collapse Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              color: 'var(--text-muted)'
            }}
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* Expandable Answer Section */}
      {isExpanded && (
        <div style={{
          marginTop: '16px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-glass)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          animation: 'fadeIn 0.3s ease'
        }}>
          {/* Active Recall Toggle Bar */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2px' }}>
            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="btn btn-secondary"
              style={{ padding: '4px 12px', fontSize: '0.75rem', borderRadius: '14px' }}
            >
              {showAnswer ? <><EyeOff size={13} /> Active Recall (Hide Answer)</> : <><Eye size={13} /> Reveal Answer</>}
            </button>
          </div>

          {/* Section 1: Analogy ("Think of it like...") */}
          {question.analogy && (
            <div style={{
              background: 'rgba(99, 102, 241, 0.08)',
              borderLeft: '3px solid var(--accent-primary)',
              padding: '12px 16px',
              borderRadius: '0 8px 8px 0'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Lightbulb size={16} /> Think of it like...
              </div>
              <p style={{ fontSize: '0.92rem', color: '#e0e7ff', lineHeight: 1.5, fontStyle: 'italic' }}>
                "{question.analogy}"
              </p>
            </div>
          )}

          {/* Section 2: Technical Explanation ("What's actually happening") */}
          {question.explanation && (
            <div style={{
              background: 'rgba(0, 0, 0, 0.25)',
              borderLeft: '3px solid #06b6d4',
              padding: '12px 16px',
              borderRadius: '0 8px 8px 0'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Cpu size={16} /> What's actually happening
              </div>
              <p style={{ fontSize: '0.92rem', color: '#d1d5db', lineHeight: 1.6 }}>
                {question.explanation}
              </p>
            </div>
          )}

          {/* Section 3: Polish Interview Answer ("Say it like this →") */}
          {question.answer && (
            <div style={{
              background: showAnswer ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.03)',
              borderLeft: '3px solid ' + (showAnswer ? '#10b981' : 'var(--border-glass)'),
              padding: '12px 16px',
              borderRadius: '0 8px 8px 0',
              filter: showAnswer ? 'none' : 'blur(4px)',
              userSelect: showAnswer ? 'auto' : 'none',
              cursor: showAnswer ? 'default' : 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => !showAnswer && setShowAnswer(true)}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <MessageSquare size={16} /> Say it like this →
              </div>
              <p style={{ fontSize: '0.95rem', color: '#ecfdf5', fontWeight: 500, lineHeight: 1.6 }}>
                "{question.answer}"
              </p>
              {!showAnswer && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                  Click to reveal polished answer
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
