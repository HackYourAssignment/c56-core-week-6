const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

// dirname makes this work even if I run node from another folder
const FILE_PATH = path.join(__dirname, 'books.json');

function loadBooks() {
  try {
    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      saveBooks([]);
      return [];
    }
    if (error instanceof SyntaxError) {
      console.log(
        chalk.red(
          '📚 Oops! Your book list got scrambled. Starting with an empty shelf.'
        )
      );
      return [];
    }
    console.log(
      chalk.red('😵 Could not open your bookshelf: ' + error.message)
    );
    return [];
  }
}

function saveBooks(books) {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(books, null, 2));
  } catch (error) {
    console.log(chalk.red('💾 Could not save your books: ' + error.message));
  }
}

function addBook(book) {
  const books = loadBooks();
  const biggestId = books.reduce((max, b) => Math.max(max, b.id), 0);
  const newBook = { id: biggestId + 1, read: false, ...book };

  books.push(newBook);
  saveBooks(books);
  return newBook;
}

function getUnreadBooks() {
  return loadBooks().filter((book) => !book.read);
}

function getBooksByGenre(genre) {
  return loadBooks().filter(
    (book) => book.genre.toLowerCase() === genre.toLowerCase()
  );
}

function markAsRead(id) {
  const updatedBooks = loadBooks().map((book) =>
    book.id === id ? { ...book, read: true } : book
  );
  saveBooks(updatedBooks);
  return updatedBooks;
}

function getTotalBooks() {
  return loadBooks().length;
}

function hasUnreadBooks() {
  return loadBooks().some((book) => !book.read);
}

function printAllBooks() {
  const books = loadBooks();

  if (books.length === 0) {
    console.log(chalk.gray('Your shelf is empty. Time to add a book! 📖'));
    return;
  }

  console.log('All Books:');
  books.forEach((book, index) => {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');
    const line = `${index + 1}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre})`;
    const colorLine = book.read ? chalk.green(line) : chalk.yellow(line);
    console.log(`${colorLine} ${status}`);
  });
}

function printSummary() {
  const total = getTotalBooks();
  const unread = getUnreadBooks().length;
  const read = total - unread;

  console.log('\n📊 SUMMARY 📊');
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold.green(`Read: ${read}`));
  console.log(chalk.bold.yellow(`Unread: ${unread}`));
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
