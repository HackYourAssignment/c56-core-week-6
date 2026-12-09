import chalk from 'chalk';
import {
  loadBooks,
  printAllBooks,
  printSummary,
  getBooksByGenre,
  getUnreadBooks,
  markAsRead,
} from './readingList.js';

// Initialize the application by loading the persisted reading list.
const books = loadBooks();

console.log('Books loaded successfully!');
console.log(`Total books loaded: ${books.length}`);

// Demonstrate the filtering functionality using genre and reading status.
console.log('\n📖 BOOKS BY GENRE: Fantasy');
const fantasyBooks = getBooksByGenre('Fantasy');
console.log(fantasyBooks);

console.log('\n📚 UNREAD BOOKS:');
const unreadBooks = getUnreadBooks();
console.log(unreadBooks);

// Update a book's reading status to demonstrate the application functionality.
console.log('\nUpdating book status...');
markAsRead(1);

// Display the complete reading list and its statistics.
console.log(chalk.bold.cyan('\n📚 MY READING LIST 📚\n'));
printAllBooks();
printSummary();
