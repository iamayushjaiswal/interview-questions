import React from 'react';
import { Search, Filter, CheckCircle, Bookmark, Circle, Sparkles, RefreshCw } from 'lucide-react';

export default function ProgressHeader({
  questions,
  completedIds,
  bookmarkedIds,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  searchQuery,
  setSearchQuery,
  categories
}) {
  const totalCount = questions.length;
  const completedCount = completedIds.length;
  const bookmarkedCount = bookmarkedIds.length;
  const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Category stats helper
  const getCategoryStats = (cat) => {
    const catQuestions = questions.filter(q => q.category === cat);
    const catTotal = catQuestions.length;
    const catCompleted = catQuestions.filter(q => completedIds.includes(q.id)).length;
    const catPercent = catTotal > 0 ? Math.round((catCompleted / catTotal) * 100) : 0;
    return { catTotal, catCompleted, catPercent };
  };

  return (
    <div className="glass-panel" style={{
      maxWidth: '1280px',
      width: '95%',
      margin: '0 auto 24px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      {/* Top Banner: Progress Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        alignItems: 'center'
      }}>
        {/* Total Progress Ring / Stat Card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          background: 'rgba(0, 0, 0, 0.3)',
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glass)'
        }}>
          {/* Circular Progress */}
          <div style={{ position: 'relative', width: '80px', height: '80px', flexShrink: 0 }}>
            <svg width="80" height="80" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="3.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="3.5"
                strokeDasharray={`${percentComplete}, 100`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dasharray 0.6s ease-in-out' }}
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontWeight: 800,
              fontSize: '1.1rem',
              color: '#fff'
            }}>
              {percentComplete}%
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Mastery Progress
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, margin: '2px 0 4px', color: '#fff' }}>
              {completedCount} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ {totalCount} Done</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '12px' }}>
              <span><Bookmark size={12} color="#ec4899" style={{ verticalAlign: '-1px' }} /> {bookmarkedCount} Bookmarked</span>
              <span><Circle size={12} color="#9ca3af" style={{ verticalAlign: '-1px' }} /> {totalCount - completedCount} Remaining</span>
            </div>
          </div>
        </div>

        {/* Category Breakdown Bars */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          background: 'rgba(0, 0, 0, 0.2)',
          padding: '16px 20px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glass)'
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
            Category Progress
          </div>
          {categories.filter(c => c !== 'All').map(cat => {
            const { catTotal, catCompleted, catPercent } = getCategoryStats(cat);
            return (
              <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                  <span style={{ color: 'var(--text-main)' }}>{cat}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{catCompleted}/{catTotal} ({catPercent}%)</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${catPercent}%`,
                    height: '100%',
                    background: cat === 'MongoDB' ? '#10b981' : cat === 'Express.js' ? '#f59e0b' : cat === 'React.js' ? '#06b6d4' : cat === 'Node.js' ? '#84cc16' : '#a855f7',
                    transition: 'width 0.5s ease-out',
                    borderRadius: '3px'
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls Bar: Search & Filters */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justify: 'space-between',
        alignItems: 'center',
        paddingTop: '12px',
        borderTop: '1px solid var(--border-glass)'
      }}>
        {/* Category Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="btn"
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                borderRadius: '20px',
                background: selectedCategory === cat ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.05)',
                color: selectedCategory === cat ? '#fff' : 'var(--text-muted)',
                border: '1px solid ' + (selectedCategory === cat ? 'var(--accent-primary)' : 'var(--border-glass)')
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Status Filters */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end', minWidth: '280px' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: '320px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search questions or terms..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 36px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid var(--border-glass)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Status Dropdown */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid var(--border-glass)',
              color: '#fff',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="all">Status: All</option>
            <option value="completed">Status: Completed</option>
            <option value="uncompleted">Status: To Learn (Uncompleted)</option>
            <option value="bookmarked">Status: Bookmarked ⭐</option>
          </select>
        </div>
      </div>
    </div>
  );
}
