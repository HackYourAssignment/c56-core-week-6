// Place here the file operation functions for loading and saving books
import fs from 'node:fs';

function loadBooks() {
  try {
    const data = fs.readFileSync('books.JSON', 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      /*
       * If the file does not exist,
       * it should return an empty array
       */
      return [];
    }

    throw error;
  }
}

function saveBooks(books) {
  try {
    const data = JSON.stringify(books, null, 2);
    fs.writeFileSync('books.json', data, 'utf8');
  } catch (error) {
    console.error('Error saving books:', error.message);
  }
}

function addBook(book) {
  try {
    const books = loadBooks();
    books.push(book);
    saveBooks(books);
  } catch (error) {
    console.error('Error adding book:', error.message);
  }
}

function getUnreadBooks() {
  const books = loadBooks();
  return books.filter(book => book.read === false);
}

function getBooksByGenre(genre) {
  const books = loadBooks();
  return books.filter(book => book.genre === genre);
}

function markAsRead(id) {
  try {
    const books = loadBooks();
    const book = books.find(book => book.id === id);
    if (!book) {
      return;
    }
    book.read = true;
    saveBooks(books);
  } catch (error) {
    console.error('Error updating book:', error.message);
  }
}

function getTotalBooks() {
  const books = loadBooks();
  return books.length;
}

function hasUnreadBooks() {
  const books = loadBooks();
  return books.some(book => book.read === false);
}

function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
}

function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
}
