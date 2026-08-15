import React from 'react';
import { BookOpen, Layers, CheckCircle2, Bookmark, User, LogOut, Upload, Sparkles } from 'lucide-react';

export default function Navbar({ 
  user, 
  viewMode, 
  setViewMode, 
  onOpenAuth, 
  onOpenUpload, 
  onLogout 
}) {
  return (
    <header className="glass-panel" style={{
      margin: '16px auto',
      maxWidth: '1280px',
      width: '95%',
      padding: '14px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px',
      zIndex: 100,
      position: 'sticky',
      top: '12px'
    }}>
      {/* Brand / Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #6366f1, #ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
        }}>
          <BookOpen size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', lineHeight: 1.2, background: 'linear-gradient(90deg, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            MERN 100 Mastery
          </h1>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Interview Questions & Recall Tracker
          </span>
        </div>
      </div>

      {/* Navigation View Toggles */}
      <div style={{
        display: 'flex',
        background: 'rgba(0, 0, 0, 0.3)',
        padding: '4px',
        borderRadius: '12px',
        border: '1px solid var(--border-glass)'
      }}>
        <button
          onClick={() => setViewMode('list')}
          className="btn"
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem',
            borderRadius: '8px',
            background: viewMode === 'list' ? 'var(--accent-primary)' : 'transparent',
            color: viewMode === 'list' ? '#fff' : 'var(--text-muted)'
          }}
        >
          <Layers size={16} /> Question List
        </button>

        <button
          onClick={() => setViewMode('flashcards')}
          className="btn"
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem',
            borderRadius: '8px',
            background: viewMode === 'flashcards' ? 'linear-gradient(135deg, #ec4899, #a855f7)' : 'transparent',
            color: viewMode === 'flashcards' ? '#fff' : 'var(--text-muted)'
          }}
        >
          <Sparkles size={16} /> Flashcards Mode
        </button>
      </div>

      {/* User Auth & Upload Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button 
          onClick={onOpenUpload}
          className="btn btn-secondary"
          style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          title="Import / Upload Custom Questions"
        >
          <Upload size={16} /> Import
        </button>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(99, 102, 241, 0.15)',
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              fontSize: '0.85rem'
            }}>
              <User size={15} color="#818cf8" />
              <span style={{ fontWeight: 600, color: '#e0e7ff' }}>{user.name}</span>
            </div>

            <button 
              onClick={onLogout}
              className="btn btn-secondary"
              style={{ padding: '8px', color: '#f87171' }}
              title="Log out"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={onOpenAuth}
            className="btn btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
          >
            <User size={16} /> Login / Register
          </button>
        )}
      </div>
    </header>
  );
}
