import fs from "node:fs";
import chalk from "chalk";

const filePath = new URL("./books.json", import.meta.url);

let books = [];

function loadBooks() {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    books = JSON.parse(data);

    if (!Array.isArray(books)) {
      throw new Error("Book data must be an array");
    }
  } catch (error) {
    books = [];

    if (error.code === "ENOENT") {
      console.log(chalk.yellow("File not found. Creating books.json"));
      saveBooks(books);
    } else {
      console.log(chalk.red("Error loading books:", error.message));
    }
  }

  return books;
}

function saveBooks(books) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2), "utf8");

    return true;
  } catch (error) {
    console.log(chalk.red("Error saving books:", error.message));
    return false;
  }
}

function addBook(book) {
  if (books.some((item) => item.id === book.id)) {
    console.log(chalk.yellow("Book ID already exists!"));
    return;
  }

  const updatedBooks = [...books, book];

  if (saveBooks(updatedBooks)) {
    books = updatedBooks;
    console.log(chalk.green("Book added successfully!"));
  }
}

function getUnreadBooks() {
  return books.filter((book) => book.read === false);
}

function getBooksByGenre(genre) {
  return books.filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase()
  );
}

function markAsRead(id) {
  if (!books.some((book) => book.id === id)) {
    console.log(chalk.red("Book not found!"));
    return;
  }

  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }

    return book;
  });

  if (saveBooks(updatedBooks)) {
    books = updatedBooks;
    console.log(chalk.green("Book marked as read!"));
  }
}

function getTotalBooks() {
  return books.length;
}

function hasUnreadBooks() {
  return books.some((book) => book.read === false);
}

function printAllBooks() {
  console.log(chalk.bold("\n=== ALL BOOKS ==="));

  for (const book of books) {
    const color = book.read ? chalk.green : chalk.yellow;
    const status = book.read ? "Read" : "Unread";

    console.log(
      color(
        `${book.id}. ${chalk.cyan(book.title)} | ${book.author} | ${book.genre} | ${status}`
      )
    );
  }
}

function printSummary() {
  const total = getTotalBooks();
  const unread = getUnreadBooks().length;
  const read = total - unread;

  console.log(chalk.bold("\n=== SUMMARY ==="));
  console.log(chalk.bold(`Total books: ${total}`));
  console.log(chalk.bold.green(`Read books: ${read}`));
  console.log(chalk.bold.yellow(`Unread books: ${unread}`));
  console.log(chalk.bold(`Has unread books: ${hasUnreadBooks()}`));
}

export {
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
