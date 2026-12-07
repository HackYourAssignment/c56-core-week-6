// Place here the file operation functions for loading and saving books
const fs = require("fs");
const path = require("path");
const chalk = require("chalk");

const filePath = path.join(__dirname, "books.json");

function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling
  try {
    const text = fs.readFileSync(filePath, "utf8");
    const books = JSON.parse(text);
    return books;
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log("books.json not found. Starting with an empty list.");
    } else if (error.name === "SyntaxError") {
      console.log("books.json is invalid. Starting with an empty list.");
    } else {
      console.log(error.message);
    }
    return [];
  }
}

function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    const text = JSON.stringify(books, null, 2);
    fs.writeFileSync(filePath, text);
  } catch (error) {
    console.log("Could not save books:", error.message);
  }
}

function addBook(book) {
  // TODO: Implement this function
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

function getUnreadBooks() {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter((book) => book.read === false);
}

function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter((book) => book.genre === genre);
}

function markAsRead(id) {
  // TODO: Implement this function using map()
  const books = loadBooks();
  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }
    return book;
  });
  saveBooks(updatedBooks);
}

function getTotalBooks() {
  // TODO: Implement this function using length
  const books = loadBooks();
  return books.length;
}

function hasUnreadBooks() {
  // TODO: Implement this function using some()
  const books = loadBooks();
  return books.some((book) => book.read === false);
}

function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  console.log("All Books:");
  for (let i = 0; i < books.length; i++) {
    const book = books[i];
    const title = chalk.cyan(book.title);
    let status;
    if (book.read) {
      status = chalk.green("✓ Read");
    } else {
      status = chalk.yellow("⚠ Unread");
    }
    console.log(
      `${i + 1}. ${title} by ${book.author} (${book.genre}) ${status}`,
    );
  }
}

function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const total = getTotalBooks();
  const unread = getUnreadBooks().length;
  const read = total - unread;

  console.log(chalk.bold("\n📊 SUMMARY 📊"));
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold(`Read: ${read}`));
  console.log(chalk.bold(`Unread: ${unread}`));
}

module.exports = {
  loadBooks,
  saveBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  getTotalBooks,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
};
