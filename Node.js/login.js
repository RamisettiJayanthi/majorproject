const express = require("express");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Mock database (replace with real DB later)
const users = [
  { username: "ramisetti", passwordHash: bcrypt.hashSync("12345", 10), firstName: "Ramisetti" }
];

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (user && bcrypt.compareSync(password, user.passwordHash)) {
    res.json({ success: true, firstName: user.firstName });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));