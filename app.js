const express = require('express');
const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});

