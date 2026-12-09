// Place here the file operation functions for loading and saving books
const fs = require('fs');
const chalk = require('chalk');

function loadBooks() {
  try {
    const data = fs.readFileSync('books.json', 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      saveBooks([]);
      return [];
    }

    console.log('Invalid books.json. Starting with an empty list.');
    return [];
  }
}

function saveBooks(books) {
  try {
    fs.writeFileSync('books.json', JSON.stringify(books, null, 2));
  } catch (error) {
    console.log('Could not save books.');
  }
}

function addBook(book) {
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

function getUnreadBooks() {
  const books = loadBooks();
  return books.filter((book) => book.read === false);
}
function getBooksByGenre(genre) {
  const books = loadBooks();
  return books.filter((book) => book.genre === genre);
}

function markAsRead(id) {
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
  const books = loadBooks();
  return books.length;
}
function hasUnreadBooks() {
  const books = loadBooks();
  return books.some((book) => book.read === false);
}

function printAllBooks() {
  const books = loadBooks();

  for (const book of books) {
    const status = book.read ? chalk.green('Read') : chalk.yellow('Unread');

    console.log(`${status} - ${chalk.cyan(book.title)}`);
  }
}
function printSummary() {
  const books = loadBooks();

  const total = books.length;
  const read = books.filter((book) => book.read).length;
  const unread = books.filter((book) => !book.read).length;

  console.log(chalk.bold('READING LIST SUMMARY'));
  console.log(chalk.bold(`Total books: ${total}`));
  console.log(chalk.bold(`Books read: ${read}`));
  console.log(chalk.bold(`Books unread: ${unread}`));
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
