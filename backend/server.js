const express = require("express");
const app = express();

app.get("/api/dashboard", (req, res) => {
  res.json({
    message: "Welcome to Dashboard"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

