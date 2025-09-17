import React from 'react';
import API from '../api/api';

export default function NoteCard({ note, onEdit, onDelete }) {
  const handleDelete = async () => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await API.delete(`/notes/${note._id}`);
      onDelete(note._id);
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <div className="note-actions">
        <button onClick={onEdit}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}
