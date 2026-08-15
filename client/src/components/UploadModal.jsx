import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { getApiUrl } from '../config';

export default function UploadModal({ isOpen, onClose, onRefreshQuestions }) {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const sampleJson = [
    {
      "category": "React.js",
      "title": "Custom Hook vs Utility Function",
      "analogy": "A custom hook is a power strip with built-in sensors; a utility function is just a plain adapter.",
      "explanation": "Custom hooks can call other React hooks (useState, useEffect) internally to reuse stateful logic.",
      "answer": "I use custom hooks whenever logic needs React state lifecycle hooks, and plain utility functions for pure data transformations."
    }
  ];

  const handleImport = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      let parsed;
      try {
        parsed = JSON.parse(jsonText);
      } catch (err) {
        throw new Error('Invalid JSON format. Please format as a valid JSON array.');
      }

      if (!Array.isArray(parsed)) {
        throw new Error('JSON root must be an array of question objects.');
      }

      const res = await fetch(getApiUrl('/api/questions/upload-json'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: parsed })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to import.');

      setSuccess(data.message);
      setJsonText('');
      setTimeout(() => {
        onRefreshQuestions();
        onClose();
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '540px',
        width: '100%',
        padding: '30px',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Upload size={22} color="var(--accent-primary)" />
          <h2 style={{ fontSize: '1.25rem' }}>Import Custom Questions</h2>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.4 }}>
          Paste a JSON array of question objects to extend your current question bank.
        </p>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', padding: '10px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '14px' }}>
            <AlertCircle size={15} style={{ verticalAlign: '-2px' }} /> {error}
          </div>
        )}

        {success && (
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#6ee7b7', padding: '10px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '14px' }}>
            <CheckCircle2 size={15} style={{ verticalAlign: '-2px' }} /> {success}
          </div>
        )}

        <textarea
          rows={8}
          placeholder={JSON.stringify(sampleJson, null, 2)}
          value={jsonText}
          onChange={e => setJsonText(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--border-glass)',
            color: '#38bdf8',
            fontFamily: 'monospace',
            fontSize: '0.85rem',
            outline: 'none',
            marginBottom: '16px'
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button onClick={handleImport} disabled={loading || !jsonText.trim()} className="btn btn-primary">
            <Upload size={16} /> Import Questions
          </button>
        </div>
      </div>
    </div>
  );
}
