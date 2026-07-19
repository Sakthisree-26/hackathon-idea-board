import { useEffect, useState } from "react";

// Set locally in frontend/.env as VITE_API_URL=http://localhost:4000
// Set on Vercel in Project Settings -> Environment Variables as the live Render URL.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [ideas, setIdeas] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchIdeas = async () => {
    try {
      const res = await fetch(`${API_URL}/ideas`);
      if (!res.ok) throw new Error("Failed to load ideas");
      const data = await res.json();
      setIdeas(data);
    } catch (err) {
      setError("Could not reach the backend. Is it deployed and running?");
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/ideas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error("Failed to submit idea");
      setTitle("");
      setDescription("");
      await fetchIdeas();
    } catch (err) {
      setError("Could not submit your idea. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header>
        <h1>🚀 Hackathon Idea Board</h1>
        <p>Submit your project idea. Everyone sees it live.</p>
      </header>

      <form onSubmit={handleSubmit} className="idea-form">
        <input
          type="text"
          placeholder="Idea title (e.g. AI Study Buddy)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="One-line description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Idea"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="idea-list">
        {ideas.map((idea) => (
          <li key={idea.id}>
            <strong>{idea.title}</strong>
            {idea.description && <p>{idea.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
