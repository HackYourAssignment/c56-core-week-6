import {
  loadBooks,
  printAllBooks,
  printSummary,
  getUnreadBooks,
  markAsRead,
  getBooksByGenre,
} from './readingList.js';

const books = loadBooks();

console.log('\n📚 MY READING LIST 📚\n');
printAllBooks();

printSummary();
