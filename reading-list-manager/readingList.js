// Place here the file operation functions for loading and saving books
const fs = require('fs');
const chalk = require('chalk');

function loadBooks() {
  try {
    const data = fs.readFileSync('books.json', 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    console.log(chalk.red('Invalid JSON in books.json. Using an empty list.'));
    return [];
  }
}

function saveBooks(books) {
  try {
    fs.writeFileSync('books.json', JSON.stringify(books));
  } catch (error) {
    console.log(chalk.red('Could not save books: ' + error.message));
  }
}

function addBook(book) {
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}
function getUnreadBooks() {
   return loadBooks().filter((book) => !book.read);
}

function getBooksByGenre(genre) {
  return loadBooks().filter((book) => book.genre === genre);
}

function markAsRead(id) {
  const books = loadBooks().map((book) =>
    book.id === id ? { ...book, read: true } : book
  );
  saveBooks(books);
}

function getTotalBooks() {
    return loadBooks().length;
}

function hasUnreadBooks() {
  return loadBooks().some((book) => !book.read);}

function printAllBooks() {
  console.log('All Books:');
  for (const book of loadBooks()) {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');
    console.log(
      `${book.id}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`
    );
  }
}

function printSummary() {
  const total = getTotalBooks();
  const unread = getUnreadBooks().length;
  const read = total - unread;
  console.log('📊 SUMMARY 📊');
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