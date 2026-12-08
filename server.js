
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "QUIZ LIVE Bridge is running" });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/events", (req, res) => {
  const { type, username, comment } = req.body || {};

  if (!type) {
    return res.status(400).json({ error: "Missing event type" });
  }

  if (type === "comment") {
    const answer = String(comment || "").trim().toUpperCase();
    const valid = ["A", "B", "C", "D"].includes(answer);

    return res.json({
      received: true,
      username: username || "Viewer",
      answer,
      valid
    });
  }

  return res.json({ received: true, type });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`QUIZ LIVE Bridge running on ${PORT}`);
});
