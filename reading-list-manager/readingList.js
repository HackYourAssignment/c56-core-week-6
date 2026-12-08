import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import chalk from "chalk";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const booksFilePath = path.join(__dirname, "books.json");

export function loadBooks() {
  try {
    const fileContents = fs.readFileSync(booksFilePath, "utf8");
    return JSON.parse(fileContents);
  } catch (error) {
    if (error.code === "ENOENT") {
      console.warn(
        "books.json not found. Starting with an empty reading list.",
      );
      return [];
    }
    console.error("Error reading books.json:", error.message);
    return [];
  }
}

export function saveBooks(books) {
  try {
    const fileContents = `${JSON.stringify(books, null, 2)}\n`;
    fs.writeFileSync(booksFilePath, fileContents, "utf8");
    return true;
  } catch (error) {
    console.error("Error saving books.json:", error.message);
    return false;
  }
}

export function addBook(book) {
  try {
    const books = loadBooks();
    books.push(book);
    return saveBooks(books);
  } catch (error) {
    console.error("Error adding book:", error.message);
    return false;
  }
}

export function getUnreadBooks() {
  try {
    return loadBooks().filter((book) => !book.read);
  } catch (error) {
    console.error("Error getting unread books:", error.message);
    return [];
  }
}

export function getBooksByGenre(genre) {
  try {
    return loadBooks().filter((book) => book.genre === genre);
  } catch (error) {
    console.error("Error getting books by genre:", error.message);
    return [];
  }
}

export function markAsRead(id) {
  try {
    const books = loadBooks().map((book) => {
      if (book.id === id) {
        book.read = true;
      }
      return book;
    });
    return saveBooks(books);
  } catch (error) {
    console.error("Error marking book as read:", error.message);
    return false;
  }
}

export function getTotalBooks() {
  try {
    return loadBooks().length;
  } catch (error) {
    console.error("Error getting total books:", error.message);
    return 0;
  }
}

export function hasUnreadBooks() {
  try {
    return loadBooks().some((book) => !book.read);
  } catch (error) {
    console.error("Error checking for unread books:", error.message);
    return false;
  }
}

export function printAllBooks() {
  try {
    const books = loadBooks();
    console.log(chalk.bold("All Books:"));

    books.forEach((book, index) => {
      let status;
      if (book.read) {
        status = chalk.green("✓ Read");
      } else {
        status = chalk.yellow("⚠ Unread");
      }

      console.log(
        `${index + 1}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`,
      );
    });
  } catch (error) {
    console.error("Error printing all books:", error.message);
  }
}

export function printSummary() {
  try {
    const books = loadBooks();
    const totalBooks = books.length;
    const readBooks = books.filter((book) => book.read).length;
    const unreadBooks = totalBooks - readBooks;

    console.log(`\n${chalk.bold("📊 SUMMARY 📊")}`);
    console.log(chalk.bold(`Total Books: ${totalBooks}`));
    console.log(chalk.bold(`Read: ${readBooks}`));
    console.log(chalk.bold(`Unread: ${unreadBooks}`));
  } catch (error) {
    console.error("Error printing summary:", error.message);
  }
}
