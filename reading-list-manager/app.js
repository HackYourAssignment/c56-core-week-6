// This is the entrypoint for your application.
// node app.js
import {
  getBooksByGenre,
  loadBooks,
  markAsRead,
  printAllBooks,
  printSummary,
} from './readingList.js';
// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

loadBooks(); 

console.log('📚 MY READING LIST 📚\n');
printAllBooks();
printSummary();

console.log(`Fiction books: ${getBooksByGenre('fiction').length}`);
markAsRead(15);



