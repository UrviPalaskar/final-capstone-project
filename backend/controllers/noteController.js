import Note from "../models/Note.js";

export const createNote = async (req, res) => {
  const { title, content, color } = req.body;

  const note = await Note.create({
    user: req.user,
    title,
    content,
    color
  });

  console.log("NOTE SAVED:", note);

  res.status(201).json(note);
};


export const getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
  res.json(notes);
};

export const deleteNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  if (note.user.toString() !== req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await note.deleteOne();
  res.json({ message: "Note removed" });
};
