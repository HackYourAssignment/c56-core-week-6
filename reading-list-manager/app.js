// This is the entrypoint for your application.
// Run it with: node app.js (or from the project root: npm start)
import chalk from "chalk";
import {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
} from "./readingList.js";

console.log(chalk.bold("📚 MY READING LIST 📚\n"));

printAllBooks();

printSummary();
