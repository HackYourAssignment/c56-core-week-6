import chalk from 'chalk';
import {
  loadBooks,
  addBook,
  printAllBooks,
  printSummary,
  getBooksByGenre,
  getUnreadBooks,
  markAsRead,
  getTotalBooks,
  hasUnreadBooks,
} from './readingList.js';
// TODO: Implement the main application logic here
// 1. Load books on startup
const books = loadBooks();
console.log('Books loaded successfully!');
console.log(`Total books loaded: ${books.length}`);

// 4. Add example of filtering by genre or read/unread status
console.log('\n📖 BOOKS BY GENRE: Fantasy');
const fantasyBooks = getBooksByGenre('Fantasy');
console.log(fantasyBooks);

console.log('\n📚 UNREAD BOOKS:');
const unreadBooks = getUnreadBooks();
console.log(unreadBooks);

// 5. Add example of marking a book as read
console.log('\nUpdating book status...');
markAsRead(1);
console.log(chalk.bold.cyan('\n📚 MY READING LIST 📚\n'));
// 2. Display all books
printAllBooks();

// 3. Show summary statistics
printSummary();
