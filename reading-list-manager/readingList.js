const fs = require("fs");
const path = require("path");
const chalk = require("chalk");

const FILE_PATH = path.join(__dirname, "books.json");

function saveBooks(books) {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(books, null, 2), "utf-8");
  } catch (error) {
    console.error(chalk.red(`Error saving books: ${error.message}`));
  }
}

function loadBooks() {
  try {
    if (!fs.existsSync(FILE_PATH)) {
      console.log(
        chalk.yellow("books.json not found. Creating a new empty list...")
      );
      saveBooks([]);
      return [];
    }

    const data = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error(
      chalk.red(
        `Invalid JSON or error reading books.json (${error.message}). Using empty array.`
      )
    );
    return [];
  }
}

function addBook(book) {
  const books = loadBooks();
  const nextId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

  const newBook = {
    id: book.id || nextId,
    title: book.title,
    author: book.author,
    genre: book.genre,
    read: Boolean(book.read)
  };

  books.push(newBook);
  saveBooks(books);
  return newBook;
}

function getUnreadBooks() {
  const books = loadBooks();
  return books.filter((book) => !book.read);
}

function getBooksByGenre(genre) {
  const books = loadBooks();
  return books.filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase()
  );
}

function markAsRead(id) {
  const books = loadBooks();
  let found = false;

  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      found = true;
      return { ...book, read: true };
    }
    return book;
  });

  if (found) {
    saveBooks(updatedBooks);
  } else {
    console.log(chalk.red(`Book with ID ${id} not found.`));
  }

  return updatedBooks;
}

function getTotalBooks() {
  return loadBooks().length;
}

function hasUnreadBooks() {
  return loadBooks().some((book) => !book.read);
}

function printAllBooks(booksList = loadBooks(), heading = "All Books:") {
  console.log(`\n${chalk.bold(heading)}`);
  if (booksList.length === 0) {
    console.log(chalk.gray("No books to display."));
    return;
  }

  booksList.forEach((book, index) => {
    const title = chalk.cyan(book.title);
    const status = book.read ? chalk.green("✓ Read") : chalk.yellow("⚠ Unread");

    console.log(
      `${index + 1}. ${title} by ${book.author} (${book.genre}) ${status}`
    );
  });
}

function printSummary() {
  const total = getTotalBooks();
  const unreadCount = getUnreadBooks().length;
  const readCount = total - unreadCount;

  console.log(`\n${chalk.bold("📊 SUMMARY 📊")}`);
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold.green(`Read: ${readCount}`));
  console.log(chalk.bold.yellow(`Unread: ${unreadCount}`));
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
  printSummary
};
