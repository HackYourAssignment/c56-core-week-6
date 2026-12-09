const chalk = require("chalk");
const {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  printAllBooks,
  printSummary
} = require("./readingList");

function run() {
  console.log(chalk.bold.magenta("\n📚 MY READING LIST 📚"));
  const books = loadBooks();
  printAllBooks(books, "All Books:");
  printSummary();

  if (hasUnreadBooks()) {
    printAllBooks(getUnreadBooks(), "Unread Books:");
  }
  printAllBooks(getBooksByGenre("History"), "History Books:");

  console.log(chalk.blue("\n+ Adding 'The Alchemist'..."));
  addBook({
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    read: false
  });

  console.log(chalk.blue("✓ Marking book ID 2 as read..."));
  markAsRead(2);

  printAllBooks(loadBooks(), "Updated Reading List:");
  printSummary();
}

run();
