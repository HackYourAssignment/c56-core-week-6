import {
  printAllBooks,
  printSummary,
  getBooksByGenre,
  markAsRead,
} from "./readingList.js";
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read

// Your implementation here
console.log("📚 MY READING LIST 📚\n");
console.log("All Books:\n");
printAllBooks();
console.log("\n📊 SUMMARY 📊\n");
printSummary();

console.log("\nBooks by genre: Fiction");
console.log(getBooksByGenre("Fiction"));
console.log("\nMark as read:");
console.log(markAsRead(5));
