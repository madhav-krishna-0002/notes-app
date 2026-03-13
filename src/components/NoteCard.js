import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function NoteCard({ note }) {
  const { deleteNote } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    setTimeout(() => deleteNote(note.id), 300);
  };

  return (
    <div
      className={`note-card ${deleting ? 'note-deleting' : ''}`}
      style={{ '--note-color': note.color }}
    >
      <div className="note-color-bar" />
      <div className="note-body">
        <h3 className="note-title">{note.title}</h3>
        <p className="note-content">{note.content}</p>
      </div>
      <div className="note-footer">
        <span className="note-date">{formatDate(note.createdAt)}</span>
        <div className="note-actions">
          {confirmDelete ? (
            <>
              <button className="btn-confirm-del" onClick={handleDelete}>Delete?</button>
              <button className="btn-cancel-del" onClick={() => setConfirmDelete(false)}>No</button>
            </>
          ) : (
            <button className="note-delete-btn" onClick={handleDelete} title="Delete note">🗑️</button>
          )}
        </div>
      </div>
    </div>
  );
}
