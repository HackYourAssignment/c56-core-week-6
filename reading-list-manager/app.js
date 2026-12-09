// This is the entrypoint for your application.
// node app.js
const readingList = require('./readingList');

console.log('📚 MY READING LIST 📚\n');

const books = readingList.loadBooks();

console.log('ALL BOOKS:');
readingList.printAllBooks();
console.log('\nBOOKS IN PROGRAMMING GENRE:');
console.log(readingList.getBooksByGenre('Programming'));
console.log('\nUNREAD BOOKS:');
console.log(readingList.getUnreadBooks());
console.log('\nADDING A NEW BOOK:');

if (!books.some((book) => book.id === 6)) {
  readingList.addBook({
    id: 6,
    title: 'The Power of Habit',
    author: 'Charles Duhigg',
    genre: 'Self-help',
    read: false,
  });
}
console.log('\nMARKING BOOK AS READ:');
readingList.markAsRead(4);

console.log('\nUPDATED READING LIST:');
readingList.printAllBooks();
readingList.printSummary();
