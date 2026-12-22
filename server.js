import express from "express";

const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send(
    "Updated Node.js application using Jenkins CI/CD!*************################",
  );
});

app.get("/api/students", (req, res) => {
  res.json([
    { id: 1, name: "Ravi", branch: "CSE" },
    { id: 2, name: "Kiran", branch: "AIML" },
    { id: 3, name: "Sita", branch: "CSE" },
    { id: 4, name: "John", branch: "ECE" }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
