const express = require("express");
const app = express();
const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello, this is my first Express server!");
});

app.get("/about", (req, res) => {
  res.send("This is the About Page.");
});

app.get("/me", (req, res) => {
  res.send("JUSTIN ALLEY A. CUAROS.");
});

app.get("/age", (req, res) => {
  res.send("1year old");
});

