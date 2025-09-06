import { useState, useEffect } from "react";
import { Link } from "react-router";

type Riddle = {
  _id: string;
  name: string;
  question: string;
  answer: string;
};

export default function Play() {
  const [riddles, setRiddles] = useState<Riddle[]>([]);
  const [newRiddle, setNewRiddle] = useState({ name: "", question: "", answer: "" });

  // --- Read ---
  useEffect(() => {
    fetchRiddles();
  }, []);

  const fetchRiddles = async () => {
    try {
      const response = await fetch("http://localhost:3005/riddles");
      const data = await response.json();
      setRiddles(data);
    } catch (err) {
      console.error(err);
    }
  };

  // --- Create ---
  const handleCreate = async () => {
    try {
      const response = await fetch("http://localhost:3005/riddles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRiddle),
      });
      if (response.ok) {
        setNewRiddle({ name: "", question: "", answer: "" });
        fetchRiddles();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- Update ---
  const handleUpdate = async (id: string, updated: Partial<Riddle>) => {
    try {
      const response = await fetch(`http://localhost:3005/riddles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (response.ok) fetchRiddles();
    } catch (err) {
      console.error(err);
    }
  };

  // --- Delete ---
  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:3005/riddles/${id}`, {
        method: "DELETE",
      });
      if (response.ok) fetchRiddles();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div>
        <Link to="/">Home</Link> -- <Link to="/Login">Login</Link>
      </div>
      <h2>Riddles Manager</h2>

      {/* יצירת חידה */}
      <h3>Create Riddle</h3>
      <input
        placeholder="Name"
        value={newRiddle.name}
        onChange={(e) => setNewRiddle({ ...newRiddle, name: e.target.value })}
      />
      <input
        placeholder="Question"
        value={newRiddle.question}
        onChange={(e) => setNewRiddle({ ...newRiddle, question: e.target.value })}
      />
      <input
        placeholder="Answer"
        value={newRiddle.answer}
        onChange={(e) => setNewRiddle({ ...newRiddle, answer: e.target.value })}
      />
      <button onClick={handleCreate}>Add Riddle</button>

      {/* הצגת חידות */}
      <h3>All Riddles</h3>
      <ul>
        {riddles.map((r) => (
          <li key={r._id}>
            <b>{r.question}</b> (Ans: {r.answer})
            <button onClick={() => handleUpdate(r._id, { question: r.question + "?" })}>
              Update
            </button>
            <button onClick={() => handleDelete(r._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
