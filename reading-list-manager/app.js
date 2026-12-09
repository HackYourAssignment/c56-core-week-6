import {
  loadBooks,
  printAllBooks,
  printSummary,
  getUnreadBooks,
  markAsRead,
  getBooksByGenre,
} from './readingList.js';

const books = loadBooks();

/*
 * TESTED FUNCTIONS
 *
 * The following code was used to test getBooksByGenre(),
 * addBook(), markAsRead(), and getUnreadBooks().
 *
 * All functions were tested successfully and have been
 * commented out to prevent unnecessary execution and
 * duplicate book entries when the application starts.
 */

// Test getBooksByGenre()
/*
const fictionBooks = getBooksByGenre('Fiction');
console.log('📚 Fiction Books 📚');

const booksByGenre = () => {
  fictionBooks.map((book) => {
    console.log(` ${book.id}. ${book.title} by ${book.author}`);
  });
};
booksByGenre();

// Test addBook()
const newBook = {
  title: 'Atomic Habits',
  author: 'James Clear',
  genre: 'Self-Help',
  read: false,
};
addBook(newBook);

// Test markAsRead()
markAsRead(4);

// Test getUnreadBooks()
const unreadBooks = getUnreadBooks();
console.log('\n📖 UNREAD BOOKS 📖');

for (const book of unreadBooks) {
  console.log(`${book.id}. ${book.title} by ${book.author}`);
}
*/

console.log('\n📚 MY READING LIST 📚\n');
printAllBooks();

printSummary();
