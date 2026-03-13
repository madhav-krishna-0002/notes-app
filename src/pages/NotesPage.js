import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';

const NOTE_COLORS = ['#ffffff', '#fef9c3', '#dcfce7', '#dbeafe', '#fce7f3', '#ede9fe', '#ffedd5'];

export default function NotesPage() {
  const { userNotes, addNote, currentUser } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', color: '#ffffff' });
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState('');

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.content.trim()) e.content = 'Content is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addNote(form.title, form.content, form.color);
    setForm({ title: '', content: '', color: '#ffffff' });
    setErrors({});
    setShowForm(false);
  };

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: undefined })); };

  const filtered = userNotes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="notes-page">
      {/* Page Header */}
      <div className="notes-header">
        <div>
          <h1 className="notes-title">My Notes</h1>
          <p className="notes-sub">{userNotes.length} note{userNotes.length !== 1 ? 's' : ''} total</p>
        </div>
        <button className="btn-new-note" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Note'}
        </button>
      </div>

      {/* Create Note Form */}
      {showForm && (
        <div className="create-note-form">
          <h3>Create New Note</h3>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Title</label>
              <input type="text" placeholder="Note title..." value={form.title} onChange={set('title')} className={errors.title ? 'input-error' : ''} autoFocus />
              {errors.title && <span className="error-msg">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea placeholder="Write your note here..." value={form.content} onChange={set('content')} rows={5} className={errors.content ? 'input-error' : ''} />
              {errors.content && <span className="error-msg">{errors.content}</span>}
            </div>
            <div className="form-group">
              <label>Note Color</label>
              <div className="color-picker">
                {NOTE_COLORS.map(c => (
                  <button
                    key={c} type="button"
                    className={`color-dot ${form.color === c ? 'color-selected' : ''}`}
                    style={{ background: c }}
                    onClick={() => setForm(p => ({ ...p, color: c }))}
                  />
                ))}
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">Save Note</button>
              <button type="button" className="btn-outline" onClick={() => { setShowForm(false); setForm({ title: '', content: '', color: '#ffffff' }); setErrors({}); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      {userNotes.length > 0 && (
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search notes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}>✕</button>}
        </div>
      )}

      {/* Notes Grid */}
      {userNotes.length === 0 ? (
        <div className="empty-notes">
          <div className="empty-emoji">📝</div>
          <h3>No notes yet</h3>
          <p>Click "New Note" to write your first note!</p>
          <button className="btn-primary" onClick={() => setShowForm(true)}>Create First Note</button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-notes">
          <div className="empty-emoji">🔍</div>
          <h3>No results found</h3>
          <p>Try a different search term</p>
        </div>
      ) : (
        <div className="notes-grid">
          {filtered.map(n => <NoteCard key={n.id} note={n} />)}
        </div>
      )}
    </div>
  );
}