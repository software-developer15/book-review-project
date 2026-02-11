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

/* ---------------- TASK 1 ---------------- */
/* Get all books */
app.get("/books", (req, res) => {
  res.json(books);
});

/* ---------------- TASK 2 ---------------- */
/* Get book by ISBN */
app.get("/books/isbn/:isbn", (req, res) => {
  const book = books[req.params.isbn];
  book ? res.json(book) : res.status(404).json({ message: "Book not found" });
});

/* ---------------- TASK 3 ---------------- */
/* Get books by Author */
app.get("/books/author/:author", (req, res) => {
  let result = {};
  for (let key in books) {
    if (books[key].author.toLowerCase() === req.params.author.toLowerCase()) {
      result[key] = books[key];
    }
  }
  res.json(result);
});

/* ---------------- TASK 4 ---------------- */
/* Get books by Title */
app.get("/books/title/:title", (req, res) => {
  let result = {};
  for (let key in books) {
    if (books[key].title.toLowerCase() === req.params.title.toLowerCase()) {
      result[key] = books[key];
    }
  }
  res.json(result);
});

/* ---------------- TASK 5 ---------------- */
/* Get book review */
app.get("/books/review/:isbn", (req, res) => {
  const book = books[req.params.isbn];
  book
    ? res.json(book.reviews)
    : res.status(404).json({ message: "Book not found" });
});

/* ---------------- TASK 6 ---------------- */
/* Add new book */
app.post("/books", (req, res) => {
  const { isbn, title, author } = req.body;

  if (!isbn || !title || !author) {
    return res.status(400).json({ message: "Missing fields" });
  }

  if (books[isbn]) {
    return res.json({ message: "Book already exists" });
  }

  books[isbn] = { title, author, reviews: {} };

  res.json({ message: "Book added successfully" });
});

/* ---------------- TASK 7 ---------------- */
/* Register new user */
app.post("/register", (req, res) => {
  users.push(req.body);
  res.json({ message: "User registered successfully" });
});

/* ---------------- TASK 8 ---------------- */
/* Login user */
app.post("/login", (req, res) => {
  const user = users.find(
    u => u.username === req.body.username && u.password === req.body.password
  );

  user
    ? res.json({ message: "Login successful" })
    : res.status(401).json({ message: "Invalid credentials" });
});

/* ---------------- TASK 9 ---------------- */
/* Add / Modify review */
app.put("/review/:isbn", (req, res) => {
  const book = books[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.reviews[req.body.username] = req.body.review;

  res.json({ message: "Review added/updated successfully" });
});

/* ---------------- TASK 10 ---------------- */
/* Delete review */
app.delete("/review/:isbn/:username", (req, res) => {
  const book = books[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  delete book.reviews[req.params.username];

  res.json({ message: "Review deleted successfully" });
});

/* ---------------- TASK 11–14 (AXIOS) ---------------- */

async function runFinalTasks() {
  try {
    // Task 11
    const allBooks = await axios.get("http://localhost:3000/books");
    console.log("\nTask 10 - Get all Books:");
    console.log(allBooks.data);

    // Task 12
    axios
      .get("http://localhost:3000/books/isbn/111")
      .then(res => {
        console.log("\nTask 11 - Search by ISBN:");
        console.log(res.data);
      });

    // Task 13
    const authorBooks = await axios.get(
      "http://localhost:3000/books/author/John"
    );
    console.log("\nTask 12 - Search by Author:");
    console.log(authorBooks.data);

    // Task 14
    const titleBooks = await axios.get(
      "http://localhost:3000/books/title/Node Basics"
    );
    console.log("\nTask 13 - Search by Title:");
    console.log(titleBooks.data);

    console.log("\n✅ Axios tasks completed successfully");
  } catch (error) {
    console.log("Error:", error.message);
  }
}

/* ---------------- SERVER START ---------------- */
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  runFinalTasks();
});