
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { email, password } = req.body || {};
  const db = JSON.parse(fs.readFileSync(path.join(__dirname, "db.json"), "utf8"));
  const user = db.users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({
      token: user.token || "fake-jwt-token",
      user: { id: user.id, email: user.email },
    });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(4000, () => console.log("✅ Login API running on http://localhost:4000/api/login"));
