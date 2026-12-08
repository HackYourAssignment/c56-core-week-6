import fs from "node:fs";
import chalk from "chalk";

const filePath = "books.json";

function loadBooks() {
  // TODO: Implement this function
  // Read from books.json
  // Handle missing file (create empty array)
  // Handle invalid JSON (notify user, use empty array)
  // Use try-catch for error handling
  try {
    const readBooksString = fs.readFileSync(filePath, "utf8");
    const data = JSON.parse(readBooksString);
    return data;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    } else if (error.name === "SyntaxError") {
      console.log("Invalid JSON format.");
      return [];
    } else {
      console.log("Unexpected error:", error.message);
      return [];
    }
  }
}

function saveBooks(books) {
  // TODO: Implement this function
  // Write books array to books.json
  // Use try-catch for error handling
  try {
    const booksToString = JSON.stringify(books, null, 2);
    fs.writeFileSync(filePath, booksToString);
  } catch (error) {
    console.log("Error saving books:", error.message);
  }
}

function addBook(book) {
  // TODO: Implement this function
  const books = loadBooks();
  books.push(book);
  saveBooks(books);
}

function getUnreadBooks() {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  const unreadBooks = books.filter((book) => book.read === false);
  return unreadBooks;
}

function getBooksByGenre(genre) {
  // TODO: Implement this function using filter()
  const books = loadBooks();
  const result = books.filter((book) => {
    return book.genre === genre;
  });
  return result;
}

function markAsRead(id) {
  // TODO: Implement this function using map()
  const books = loadBooks();
  const readBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    } else {
      return book;
    }
  });
  saveBooks(readBooks);
  return readBooks;
}

function getTotalBooks() {
  // TODO: Implement this function using length
  const books = loadBooks();
  const total = books.length;
  return total;
}

function hasUnreadBooks() {
  // TODO: Implement this function using some()
  const books = loadBooks();
  const unredBook = books.some((book) => book.read === false);
  return unredBook;
}

function printAllBooks() {
  // TODO: Implement this function
  // Loop through and display with chalk
  // Use green for read books, yellow for unread
  // Use cyan for titles
  const books = loadBooks();
  for (const book of books) {
    if (book.read === true) {
      console.log(`${chalk.cyan(book.title)} - ${chalk.green("Read")}`);
    } else if (book.read === false) {
      console.log(`${chalk.cyan(book.title)} - ${chalk.yellow("Unread")}`);
    }
  }
}

function printSummary() {
  // TODO: Implement this function
  // Show statistics with chalk
  // Display total books, read count, unread count
  // Use bold for stats
  const totalBooks = getTotalBooks();
  const unreadBooks = getUnreadBooks().length;
  const readBooks = totalBooks - unreadBooks;
  console.log(`Total Books: ${chalk.bold(totalBooks)}`);
  console.log(`Read: ${chalk.bold(readBooks)}`);
  console.log(`Unread: ${chalk.bold(unreadBooks)}`);
}

addBook({
  id: 6,
  title: "Pride and Prejudice",
  author: "Jane Austen",
  genre: "Romance",
  read: true,
});

export { printAllBooks, printSummary, getBooksByGenre, markAsRead };
