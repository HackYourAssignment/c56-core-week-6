// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

const {
  loadBooks,
  printAllBooks,
  printSummary,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
} = require('./readingList');

console.log('📚 MY READING LIST 📚\n');

// Load books on startup
const books = loadBooks();

// Display all books
printAllBooks();

// Show summary
printSummary();

// Display unread books
console.log('\nUnread Books:');
console.log(getUnreadBooks());

// Filter by genre
console.log('\nFiction Books:');
console.log(getBooksByGenre('Fiction'));

// Mark a book as read
console.log('\nMarking book with ID 6 as read...');
markAsRead(6);

// Display updated list
printAllBooks();

printSummary();
