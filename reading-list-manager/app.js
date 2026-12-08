// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

const{
loadBooks,
printAllBooks,
printSummary,
getUnreadBooks,
getBooksByGenre,
markAsRead
}=require('./readingList');
console.log('\n');
console.log('📚 MY READING LIST 📚\n');
markAsRead(1);
const books = loadBooks();
printAllBooks();
printSummary();

console.log('\n📖 Unread Books:');
const unreadBooks = getUnreadBooks();
unreadBooks.forEach(book => {
  console.log(`- ${book.title} by ${book.author} (${book.genre})`);
});
console.log('\n📚  Fiction Books:');
console.log('-------------------');
console.log(getBooksByGenre('Fiction').map(book => `- ${book.title} by ${book.author}`).join('\n'));
