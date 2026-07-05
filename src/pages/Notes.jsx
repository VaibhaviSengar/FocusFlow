import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useDashboard } from "../context/DashboardContext";

const Notes = () => {
  const { notes, setNotes } = useDashboard();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editContent, setEditContent] = useState("");

  const addNote = () => {
    if (!title.trim() || !content.trim()) return;

    const newNote = {
  id: Date.now(),
  title,
  content,
  pinned: false,
  createdAt: new Date().toISOString(),
};

    setNotes([newNote, ...notes]);

    setTitle("");
    setContent("");
  };

  const deleteNote = (id) => {
  setNotes(notes.filter((note) => note.id !== id));
};

const togglePin = (id) => {
  setNotes(
    notes.map((note) =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    )
  );
};

const startEditing = (note) => {
  setEditingId(note.id);
  setEditTitle(note.title);
  setEditContent(note.content);
};

const saveNote = () => {
  if (!editTitle.trim() || !editContent.trim()) return;

  setNotes(
    notes.map((note) =>
      note.id === editingId
        ? {
            ...note,
            title: editTitle,
            content: editContent,
          }
        : note
    )
  );

  setEditingId(null);
  setEditTitle("");
  setEditContent("");
};

  const filteredNotes = [...notes]
  .filter((note) => {
    const text = (
  note.title +
  note.content
).toLowerCase();

    return text.includes(search.toLowerCase());
  })
  .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const totalSubjects = new Set(
    notes.map((note) => note.subject)
  ).size;

  return (
    <div className="space-y-6">

      {/* Heading */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-extrabold text-slate-900">
            📝 Study Notes
          </h1>

          <p className="text-gray-500 mt-2">
            Save important concepts for quick revision.
          </p>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-5">

        <Card>

          <h3 className="text-gray-500">
            Total Notes
          </h3>

          <p className="text-4xl font-bold mt-3">
            {notes.length}
          </p>

        </Card>

        <Card>

          <h3 className="text-gray-500">
            Pinned
          </h3>

          <p className="text-4xl font-bold text-yellow-500 mt-3">
            {notes.filter((n) => n.pinned).length}
          </p>

        </Card>

        <Card>

  <h3 className="text-gray-500">
    Recent Notes
  </h3>

  <p className="text-4xl font-bold text-indigo-600 mt-3">
    {
      notes.filter(note => {
        const today = new Date().toDateString();
        return new Date(note.createdAt).toDateString() === today;
      }).length
    }
  </p>

</Card>

      </div>

      {/* Add Note */}

      <Card>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows="5"
            placeholder="Write your study note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border rounded-xl p-3 resize-none"
          />

          <Button onClick={addNote}>
            Add Note
          </Button>

        </div>

      </Card>

      {/* Search */}

      <Card>

        <div className="relative">

          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl p-3 pl-10"
          />

        </div>

      </Card>
            <div className="space-y-5">

        {filteredNotes.length === 0 && (

          <Card>

            <div className="text-center py-12">

              <div className="text-6xl mb-3">
                📝
              </div>

              <h2 className="text-2xl font-bold">
                No Notes Yet
              </h2>

              <p className="text-gray-500 mt-2">
                Add your first study note.
              </p>

            </div>

          </Card>

        )}

        {filteredNotes.map((note) => (

          <Card key={note.id}>

            {editingId === note.id ? (

              <div className="space-y-3">

                <input
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(e.target.value)
                  }
                  className="w-full border rounded-xl p-3"
                />

                <textarea
                  rows="5"
                  value={editContent}
                  onChange={(e) =>
                    setEditContent(e.target.value)
                  }
                  className="w-full border rounded-xl p-3"
                />

                <Button onClick={saveNote}>
                  Save Changes
                </Button>

              </div>

            ) : (

              <>
                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-bold flex items-center gap-2">

                      {note.pinned && "📌"}

                      {note.title}

                    </h2>

                  </div>

                  <div className="flex gap-3 text-xl">

                    <button
                      onClick={() => startEditing(note)}
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() => togglePin(note.id)}
                    >
                      📌
                    </button>

                    <button
                      onClick={() =>
                        deleteNote(note.id)
                      }
                    >
                      🗑️
                    </button>

                  </div>

                </div>

                <p className="mt-5 whitespace-pre-wrap text-gray-700">

                  {note.content}

                </p>

              </>

            )}

          </Card>

        ))}
              </div>

    </div>
  );
};

export default Notes;