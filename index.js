const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

/* ---------------- BOOK DATA ---------------- */
let books = {
  "111": { title: "Node Basics", author: "John", reviews: {} },
  "222": { title: "Express Guide", author: "David", reviews: {} }
};

/* ---------------- USER DATA ---------------- */
let users = [];

/* Task 1: Get all books */
app.get("/books", (req, res) => {
  res.json(books);
});

/* Task 2: Get book by ISBN */
app.get("/books/isbn/:isbn", (req, res) => {
  res.json(books[req.params.isbn]);
});

/* Task 3: Get books by Author */
app.get("/books/author/:author", (req, res) => {
  let result = {};
  for (let key in books) {
    if (books[key].author.toLowerCase() === req.params.author.toLowerCase()) {
      result[key] = books[key];
    }
  }
  res.json(result);
});

/* Task 4: Get books by Title */
app.get("/books/title/:title", (req, res) => {
  let result = {};
  for (let key in books) {
    if (books[key].title.toLowerCase() === req.params.title.toLowerCase()) {
      result[key] = books[key];
    }
  }
  res.json(result);
});

/* Task 5: Get book review */
app.get("/books/review/:isbn", (req, res) => {
  res.json(books[req.params.isbn].reviews);
});

/* Task 6: Register new user */
app.post("/register", (req, res) => {
  users.push(req.body);
  res.json({ message: "User registered successfully" });
});

/* Task 7: Login user */
app.post("/login", (req, res) => {
  const user = users.find(
    u => u.username === req.body.username && u.password === req.body.password
  );
  res.json(
    user ? { message: "Login successful" } : { message: "Invalid credentials" }
  );
});

/* Task 8: Add / Modify review */
app.put("/review/:isbn", (req, res) => {
  books[req.params.isbn].reviews[req.body.username] = req.body.review;
  res.json({ message: "Review added/updated successfully" });
});

/* Task 9: Delete review */
app.delete("/review/:isbn/:username", (req, res) => {
  delete books[req.params.isbn].reviews[req.params.username];
  res.json({ message: "Review deleted successfully" });
});

/* ---------------- TASK 10–14 (AXIOS) ---------------- */

async function runFinalTasks() {
  try {
    // Task 10
    const allBooks = await axios.get("http://localhost:3000/books");
    console.log("\nTask 10 - Async Callback Books:");
    console.log(allBooks.data);

    // Task 11
    axios
      .get("http://localhost:3000/books/isbn/111")
      .then(res => {
        console.log("\nTask 11 - Search by ISBN (Promise):");
        console.log(res.data);
      });

    // Task 12
    const authorBooks = await axios.get(
      "http://localhost:3000/books/author/John"
    );
    console.log("\nTask 12 - Search by Author:");
    console.log(authorBooks.data);

    // Task 13
    const titleBooks = await axios.get(
      "http://localhost:3000/books/title/Node Basics"
    );
    console.log("\nTask 13 - Search by Title:");
    console.log(titleBooks.data);

    // Task 14 (Final confirmation)
    console.log("\nTask 14 - Axios tasks completed successfully ✅");

  } catch (error) {
    console.log("Error:", error.message);
  }
}

/* ---------------- SERVER START ---------------- */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  runFinalTasks();
});