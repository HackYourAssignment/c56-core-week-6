const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'books.json');
const chalk = require('chalk');

function loadBooks() {
 
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // File does not exist, return empty array
      return [];
    } else if (error instanceof SyntaxError) {
      console.error('Invalid JSON in books.json. Using empty array.');
      return [];
    } else {
      throw error; // Re-throw other errors
    }
  }
}

function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
  } catch (error) {
    console.error('Error saving books to file:', error.message);
  }
}

function addBook(book) {
  const books = loadBooks();
  const newBook = {
    id:books.length + 1,
    title:book.title,
    author: book.author,
    genre: book.genre,
    read: false
  };
  books.push(newBook);
  saveBooks(books);
}

function getUnreadBooks() {
  const books = loadBooks();
  return books.filter(book => book.read=== false);
}

function getBooksByGenre(genre) {
  const books = loadBooks();
  return books.filter(book => book.genre === genre);
}

function markAsRead(id) {
  const books = loadBooks();
  const updatedBooks = books.map(book => {
    if (book.id === id) {
      return { ...book, read: true };
    }
    return book;
  });
  saveBooks(updatedBooks);
}

function getTotalBooks() {
  // TODO: Implement this function using length
  const books = loadBooks();
  return books.length;
}

function hasUnreadBooks() {
  // TODO: Implement this function using some()
  const books = loadBooks();
  return books.some(book => book.read === false);
}

function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  books.forEach(book => {
    const status = book.read ? '✅Read' : '❌Unread';
    const color = book.read ? chalk.green(book.title) : chalk.yellow(book.title);
    console.log(`${book.id}.${chalk.cyan(book.title)} by ${book.author} (${book.genre})${book.read ? chalk.green(status):chalk.yellow(status) }`);
  });
}

function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const total = getTotalBooks();
  const read = loadBooks().filter(book => book.read).length;
  const unread = total - read;
  console.log('\n' + chalk.bold('📊 SUMMARY 📊'));
  console.log(`${chalk.bold('Total books:')} ${total}`);
  console.log(`${chalk.bold('Read:')} ${read}`);
  console.log(`${chalk.bold('Unread:')} ${unread}`);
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