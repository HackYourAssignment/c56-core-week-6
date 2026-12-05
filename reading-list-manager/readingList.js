// Place here the file operation functions for loading and saving books
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import chalk from "chalk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling
  let books;

  try {
    books = JSON.parse(
      fs.readFileSync(path.join(__dirname, "./books.json"), "utf-8"),
    );
    return books;
  } catch (error) {
    if (error.name === "SyntaxError") {
      console.error("Invalid JSON", error.message);
    } else if (error.code === "ENOENT") {
      console.error("File not found", error.message);
    } else {
      console.error("Error reading books.json:", error.message);
    }

    books = [];
  }
  return books;
}

export function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    fs.writeFileSync(
      path.join(__dirname, "./books.json"),
      JSON.stringify(books, null, 2),
      "utf-8",
    );
  } catch (error) {
    console.error("Error writing to books.json:", error.message);
  }
}

export function addBook(book) {
  // TODO: Implement this function
  try {
    const books = loadBooks();
    books.push(book);
    saveBooks(books);
  } catch (error) {
    console.error("Error adding book:", error.message);
  }
}

export function getUnreadBooks() {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter((book) => !book.read);
}

export function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  return books.filter((book) => book.genre === genre);
}

export function markAsRead(id) {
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

export function getTotalBooks() {
  // TODO: Implement this function using length
  const books = loadBooks();
  return books.length;
}

export function hasUnreadBooks() {
  // TODO: Implement this function using some()
  const books = loadBooks();
  return books.some((book) => !book.read);
}

export function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  books.forEach((book, index) => {
    const title = chalk.cyan(book.title);
    const readStatus = book.read
      ? chalk.green("✓ Read")
      : chalk.yellow("⚠ Unread");
    console.log(
      `${index + 1}. ${title} by ${book.author} (${book.genre}) ${readStatus}`,
    );
  });
}

export function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const books = loadBooks();
  const totalBooks = books.length;
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = totalBooks - readCount;

  console.log(chalk.bold("📊 Summary 📊"));
  console.log(chalk.bold(`Total Books: ${totalBooks}`));
  console.log(chalk.bold(`Read: ${readCount}`));
  console.log(chalk.bold(`Unread: ${unreadCount}`));
}
