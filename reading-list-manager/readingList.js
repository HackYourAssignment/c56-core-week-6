import * as functions from "./functions/index.js";

/**
 * Loads all books from the books.json file.
 * If the file is missing or broken, it logs the error and returns an empty list.
 * @returns {Array} the list of book objects
 */
export function loadBooks() {
  return functions.loadBooks();
}

/**
 * Saves the whole list of books to the books.json file,
 * replacing what was there before.
 * @param {Array} books - the full list of books to save
 */
export function saveBooks(books) {
  return functions.saveBooks(books);
}

/**
 * Adds a new book to the list and gives it the next free id.
 * The book starts as unread unless `read: true` is passed.
 * Does nothing if a book with the same title and author already exists.
 * Prints the book it added.
 * @param {Object} book - the new book: { title, author, genre, read? }
 * @returns {Object|undefined} the added book, or undefined if it already existed
 */
export function addBook(book) {
  return functions.addBook(book);
}

/**
 * Gets all books that have not been read yet, and prints them.
 * @returns {Array} the unread books
 */
export function getUnreadBooks() {
  return functions.getUnreadBooks();
}

/**
 * Gets all books of one genre, for example "Fiction", and prints them.
 * @param {string} genre - the genre to look for
 * @returns {Array} the books in that genre (empty if none match)
 */
export function getBooksByGenre(genre) {
  return functions.getBooksByGenre(genre);
}

/**
 * Marks the book with the given id as read, saves the change,
 * and prints the updated book.
 * @param {number} id - the id of the book to mark as read
 * @returns {Object|undefined} the updated book, or undefined if no book has that id
 */
export function markAsRead(id) {
  return functions.markAsRead(id);
}

/**
 * Counts how many books are in the list, and prints the number.
 * @returns {number} the total number of books
 */
export function getTotalBooks() {
  return functions.getTotalBooks();
}

/**
 * Checks if there is at least one book that has not been read yet,
 * and prints a message saying so.
 * @returns {boolean} true if any book is unread, otherwise false
 */
export function hasUnreadBooks() {
  return functions.hasUnreadBooks();
}

/**
 * Prints every book in the list.
 * Read books are green, unread books are yellow, and titles are cyan.
 */
export function printAllBooks() {
  return functions.printAllBooks();
}

/**
 * Prints statistics about the list in bold:
 * total books, how many are read, and how many are unread.
 */
export function printSummary() {
  return functions.printSummary();
}
