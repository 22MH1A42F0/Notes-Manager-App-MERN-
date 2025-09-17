import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function NoteForm({ onCreate, editing, onUpdate, onCancel }) {
  const [form, setForm] = useState({ title: '', description: '' });

  useEffect(() => {
    if (editing) setForm({ title: editing.title, description: editing.description });
    else setForm({ title: '', description: '' });
  }, [editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        const res = await API.put(`/notes/${editing._id}`, form);
        onUpdate(res.data);
        onCancel();
      } else {
        const res = await API.post('/notes', form);
        onCreate(res.data);
        setForm({ title: '', description: '' });
      }
    } catch (err) {
      alert('Save failed');
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <div>
        <button type="submit">{editing ? 'Update' : 'Add Note'}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
