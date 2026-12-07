// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

console.log("📚 MY READING LIST 📚\n");

// Your implementation here
const {
  printAllBooks,
  printSummary,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  addBook,
  hasUnreadBooks,
} = require("./readingList");

printAllBooks();
printSummary();

console.log("\nUnread books:");
const unreadBooks = getUnreadBooks();
for (let i = 0; i < unreadBooks.length; i++) {
  console.log("- " + unreadBooks[i].title);
}

console.log("\nSelf-Help books:");
const selfHelpBooks = getBooksByGenre("Self-Help");
for (let i = 0; i < selfHelpBooks.length; i++) {
  console.log("- " + selfHelpBooks[i].title);
}
console.log("\nMarking book 1 as read...");
markAsRead(1);

printAllBooks();
printSummary();
console.log("\nHas unread books?", hasUnreadBooks());
