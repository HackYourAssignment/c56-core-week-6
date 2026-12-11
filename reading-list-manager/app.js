// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

// Your implementation here
const {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
} = require('./readingList');

console.log('📚 MY READING LIST 📚\n');

// Load books on startup
loadBooks();

// Display all books
printAllBooks();

// Show summary
printSummary();

// Display unread books
console.log('\nUnread Books:');
console.log(getUnreadBooks());

// Display read books
console.log('\nRead Books:');
console.log(loadBooks().filter((book) => book.read));

// Filter books by genre
console.log('\nFantasy Books:');
console.log(getBooksByGenre('Fantasy'));

// Add a new book
if (!loadBooks().some((book) => book.id === 6)) {
  addBook({
    id: 6,
    title: 'Matilda',
    author: 'Roald Dahl',
    genre: 'Fantasy',
    read: false,
  });
}

// Mark a book as read
markAsRead(2);

// Check for unread books
console.log('\nHas unread books:', hasUnreadBooks());

// Display updated reading list
console.log('\nUpdated Reading List:');
printAllBooks();
printSummary();
