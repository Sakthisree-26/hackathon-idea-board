import express from "express";
import cors from "cors";
import pkg from "pg";
import "dotenv/config";

const { Pool } = pkg;
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Connection string comes from an environment variable — set locally in .env,
// and set in Render's dashboard when deployed. Never commit the real value.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // required for Supabase
});

// Health check — useful to confirm the backend is alive when you deploy
app.get("/", (req, res) => {
  res.send("Idea Board API is running");
});

// Get all ideas, newest first
app.get("/ideas", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, description, created_at FROM ideas ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch ideas" });
  }
});

// Submit a new idea
app.post("/ideas", async (req, res) => {
  const { title, description } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  try {
    const result = await pool.query(
      "INSERT INTO ideas (title, description) VALUES ($1, $2) RETURNING id, title, description, created_at",
      [title.trim(), (description || "").trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save idea" });
  }
});

app.listen(PORT, () => {
  console.log(`Idea Board API listening on port ${PORT}`);
});
