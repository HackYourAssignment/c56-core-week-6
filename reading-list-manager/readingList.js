// Place here the file operation functions for loading and saving books
const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const filePath = path.join(__dirname, 'books.json');

// Load books from the JSON file
function loadBooks() {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const books = JSON.parse(data);

    if (!Array.isArray(books)) {
      throw new Error('Invalid book list');
    }

    return books;
  } catch (error) {
    if (error.code === 'ENOENT') {
      saveBooks([]);
    } else {
      console.log(chalk.red('Error loading books'));
    }

    return [];
  }
}

// Save books to the JSON file
function saveBooks(books) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
  } catch (error) {
    console.log(chalk.red('Error saving books'));
  }
}

// Add a new book
function addBook(book) {
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

// Get unread books
function getUnreadBooks() {
  return loadBooks().filter((book) => !book.read);
}

// Get books by genre
function getBooksByGenre(genre) {
  return loadBooks().filter((book) => book.genre === genre);
}

// Mark a book as read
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

// Get total number of books
function getTotalBooks() {
  return loadBooks().length;
}

// Check if there are unread books
function hasUnreadBooks() {
  return loadBooks().some((book) => !book.read);
}

// Display all books
function printAllBooks() {
  const books = loadBooks();

  console.log('All Books:');

  books.forEach((book) => {
    const status = book.read ? chalk.green('Read') : chalk.yellow('Unread');

    console.log(
      `${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) - ${status}`
    );
  });
}

// Display summary statistics
function printSummary() {
  const total = getTotalBooks();
  const unread = getUnreadBooks().length;
  const read = total - unread;

  console.log(chalk.bold('\nSUMMARY'));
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
