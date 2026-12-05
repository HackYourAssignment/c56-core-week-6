// This is the entrypoint for your application.
// node app.js

// TODO: Implement the main application logic here
// 1. Load books on startup
// 2. Display all books
// 3. Show summary statistics
// 4. Add example of filtering by genre or read/unread status
// 5. Add example of marking a book as read
import * as readingList from "./readingList.js";

console.log("📚 MY READING LIST 📚\n");

// Your implementation here
readingList.loadBooks();

readingList.printAllBooks();
console.log("\n");
readingList.printSummary();

readingList.getBooksByGenre("Fiction");

readingList.markAsRead(1);
