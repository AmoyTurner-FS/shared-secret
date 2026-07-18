require("dotenv").config();

const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`The secret key is: ${process.env.SECRET_KEY}`);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
