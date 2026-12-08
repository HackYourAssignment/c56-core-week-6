// This is the entrypoint for your application.
// node app.js

import {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  printAllBooks,
  printSummary,
} from "./readingList.js";

console.log("📚 MY READING LIST 📚\n");

// 1. Load books on startup
const books = loadBooks();

// 2. Display all books
printAllBooks();

// 3. Show summary statistics
printSummary();

// 4. Filter by genre
console.log("\n=== FICTION BOOKS ===");
console.log(getBooksByGenre("Fiction"));

// Filter unread books
console.log("\n=== UNREAD BOOKS ===");
console.log(getUnreadBooks());

// Filter read books
console.log("\n=== READ BOOKS ===");
console.log(books.filter((book) => book.read === true));

// 5. Add a new book
console.log("\n=== ADD NEW BOOK ===");

addBook({
  id: 6,
  title: "The Alchemist",
  author: "Paulo Coelho",
  genre: "Fiction",
  read: false,
});

// 6. Mark a book as read
console.log("\n=== MARK BOOK AS READ ===");
markAsRead(1);

// 7. Display updated books and summary
printAllBooks();
printSummary();
