require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body.message || "").trim();
    if (!message) return res.status(400).json({ error: "Please enter a message." });
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "AI is not configured yet. Add GEMINI_API_KEY in your .env file." });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" +
      encodeURIComponent(process.env.GEMINI_API_KEY),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: message }] }],
          systemInstruction: { parts: [{ text: "You are ChatMate AI, a helpful, friendly assistant. Give clear, concise and safe answers. If asked to explain a difficult topic, use simple steps." }] }
        })
      }
    );
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "The AI service returned an error." });
    }
    const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "I couldn't generate a response. Please try again.";
    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`ChatMate AI running on port ${port}`));