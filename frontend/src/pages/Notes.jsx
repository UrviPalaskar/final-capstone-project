import { useEffect, useState } from "react";
import API from "../services/api";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✅ fetchNotes MUST be defined BEFORE useEffect
  const fetchNotes = async () => {
    const res = await API.get("/api/notes");
    setNotes(res.data);
  };

  const addNote = async () => {
    if (!title || !content) return;
    await API.post("/api/notes", { title, content });
    setTitle("");
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/api/notes/${id}`);
    fetchNotes();
  };

  // ✅ useEffect AFTER function definition
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h2>My Notes</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <button onClick={addNote}>Add Note</button>

      <hr />

      {notes.map(note => (
        <div key={note._id}>
          <h4>{note.title}</h4>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Notes;
