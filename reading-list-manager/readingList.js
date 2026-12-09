import fs from 'node:fs';
import chalk from 'chalk';

// Resolve the JSON storage file relative to the current module.
const booksFile = new URL('./books.json', import.meta.url);

// ==============================
// Data Persistence
// ==============================

// Load the reading list from JSON storage.
// Initialize an empty file if it does not exist and handle invalid data.
export function loadBooks() {
  try {
    if (!fs.existsSync(booksFile)) {
      fs.writeFileSync(booksFile, '[]', 'utf8');
      return [];
    }

    const data = fs.readFileSync(booksFile, 'utf8');

    try {
      const books = JSON.parse(data);

      if (!Array.isArray(books)) {
        return [];
      }

      return books;
    } catch (error) {
      console.error('Invalid JSON. Using empty array.');
      return [];
    }
  } catch (error) {
    console.error('Error loading books:', error.message);
    return [];
  }
}

// Persist the updated reading list to JSON storage.
export function saveBooks(books) {
  try {
    const data = JSON.stringify(books, null, 2);
    fs.writeFileSync(booksFile, data, 'utf8');
    return true;
  } catch (error) {
    console.error('Error saving books:', error.message);
    return false;
  }
}

// ==============================
// Book Management
// ==============================

// Add a new book to the existing reading list.
export function addBook(book) {
  try {
    const books = loadBooks();
    books.push(book);
    return saveBooks(books);
  } catch (error) {
    console.error('Error adding book:', error.message);
  }
}

// Update a book's reading status and persist the changes.
export function markAsRead(id) {
  try {
    const books = loadBooks();
    const book = books.find(book => book.id === id);

    if (!book) {
      console.log('Book not found!');
      return false;
    }

    if (book.read) {
      console.log('Book is already marked as read!');
      return false;
    }

    book.read = true;
    return saveBooks(books);
  } catch (error) {
    console.error('Error updating book:', error.message);
    return false;
  }
}

// ==============================
// Book Filtering & Queries
// ==============================

// Retrieve all books that have not yet been read.
export function getUnreadBooks() {
  const books = loadBooks();
  return books.filter(book => book.read === false);
}

// Filter books by genre (case-insensitive).
export function getBooksByGenre(genre) {
  const books = loadBooks();
  return books.filter(book => book.genre.toLowerCase() === genre.toLowerCase());
}

// Return the total number of books in the reading list.
export function getTotalBooks() {
  const books = loadBooks();
  return books.length;
}

// Check whether the reading list contains any unread books.
export function hasUnreadBooks() {
  const books = loadBooks();
  return books.some(book => book.read === false);
}

// ==============================
// Output & Reporting
// ==============================

// Display all books with their reading status.
export function printAllBooks() {
  const books = loadBooks();

  console.log(chalk.bold('All Books:'));

  if (books.length === 0) {
    console.log('No books found.');
    return;
  }

  books.forEach((book, index) => {
    const status = book.read ? chalk.green('✓ Read') : chalk.yellow('⚠ Unread');

    console.log(
      `${index + 1}. ${chalk.cyan(book.title)} by ${book.author} (${book.genre}) ${status}`
    );
  });
}

// Generate and display reading statistics.
export function printSummary() {
  const books = loadBooks();

  const totalBooks = books.length;
  const readCount = books.filter(book => book.read === true).length;
  const unreadCount = books.filter(book => book.read === false).length;

  console.log(chalk.bold.cyan('\n📊 SUMMARY 📊'));
  console.log(chalk.bold(`Total Books: ${totalBooks}`));
  console.log(chalk.green(`Read: ${readCount}`));
  console.log(chalk.yellow(`Unread: ${unreadCount}`));
}
