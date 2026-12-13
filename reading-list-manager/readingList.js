const fs = require('fs');
const chalk = require('chalk');
const path = require('path');

function loadBooks() {
  try {
    const data = fs.readFileSync(path.join(__dirname, 'books.json'), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log('Books file not found. Creating an empty list.');
      saveBooks([]);
      return [];
    }

    if (error instanceof SyntaxError) {
      console.log('Invalid JSON. Starting with an empty list.');
      return [];
    }

    console.log('Error loading books:', error.message);
    return [];
  }
}

function saveBooks(books) {
  try {
    const data = JSON.stringify(books, null, 2);
    fs.writeFileSync(path.join(__dirname, 'books.json'), data);
    console.log(chalk.green('Books saved successfully!'));
  } catch (error) {
    console.log(chalk.red('Error saving books:', error.message));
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

  console.log('\nAll Books:');

  books.forEach((book) => {
    const status = book.read ? chalk.green('Read') : chalk.yellow('Unread');

    console.log(chalk.cyan(book.title));
    console.log(`Author: ${book.author}`);
    console.log(`Genre: ${book.genre}`);
    console.log(`Status: ${status}`);
    console.log('----------------------');
  });
}

function printSummary() {
  const books = loadBooks();

  const total = books.length;
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = books.filter((book) => !book.read).length;

  console.log(chalk.bold('\nReading Summary'));
  console.log(chalk.bold(`Total books: ${total}`));
  console.log(chalk.bold(`Read: ${readCount}`));
  console.log(chalk.bold(`Unread: ${unreadCount}`));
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
