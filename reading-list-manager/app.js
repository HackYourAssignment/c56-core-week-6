// This is the entrypoint for your application.
// node app.js

const {
  loadBooks,
  addBook,
  getUnreadBooks,
  markAsRead,
  printAllBooks,
  printSummary,
} = require('./readingList.js');

console.log('📚 MY READING LIST 📚\n');


// TODO: Implement the main application logic here
// 1. Load books on startup
const books = loadBooks();

// 2. Display all books
printAllBooks();
console.log();

// 3. Show summary statistics
printSummary();
console.log();


// 4. Add example of filtering by genre or read/unread status
console.log('Unread Books:');
for (const book of getUnreadBooks()) {
  console.log(book.title);
}

// Add new book
addBook({ id: 6, title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', read: false });



// 5. Add example of marking a book as read
markAsRead(1);




// Your implementation here
