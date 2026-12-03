import * as readingList from "./readingList.js";

const book = {
  title: "Clean Code",
  author: "Robert C. Martin",
  genre: "Programming",
};

readingList.addBook(book);
readingList.markAsRead(1);

readingList.printAllBooks();
console.log();

readingList.getUnreadBooks();
console.log();

readingList.getBooksByGenre("Fiction");
console.log();

readingList.getTotalBooks();
readingList.hasUnreadBooks();
console.log();

readingList.printSummary();
