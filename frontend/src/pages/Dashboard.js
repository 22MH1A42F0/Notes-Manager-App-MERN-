import React, { useEffect, useState } from 'react';
import API from '../api/api';
import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchNotes = async () => {
    try {
      const res = await API.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      alert('Could not fetch notes');
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleCreate = (note) => setNotes(prev => [note, ...prev]);
  const handleUpdate = (updated) => setNotes(prev => prev.map(n => n._id === updated._id ? updated : n));
  const handleDelete = (id) => setNotes(prev => prev.filter(n => n._id !== id));

  return (
    <div>
      <h2>Your Notes</h2>
      <NoteForm onCreate={handleCreate} editing={editing} onUpdate={handleUpdate} onCancel={() => setEditing(null)} />
      <div className="notes-grid">
        {notes.map(note => (
          <NoteCard key={note._id} note={note} onEdit={() => setEditing(note)} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
