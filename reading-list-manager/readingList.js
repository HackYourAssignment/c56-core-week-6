import promptSync from "prompt-sync";
import { red, green, yellow, cyan, bold } from "./constants.js";
import { saveBooks, loadBooks, BOOKS_PATH } from "./storage.js";

const prompt = promptSync();

function ensureIsArray(books) {
  if (!Array.isArray(books)) {
    return [];
  }
  return books;
}

function addBook(book) {
  try {
    const currentBooks = ensureIsArray(loadBooks());

    let newBook = book;
    if (!newBook) {
      console.log("Enter the book details:");
      const title = prompt("Title: ").trim();
      const author = prompt("Author: ").trim();
      const genre = prompt("Genre: ").trim();
      const readInput = prompt("Read (Y/N): ").trim().toUpperCase();

      newBook = {
        title,
        author,
        genre,
        read: readInput === "Y" ? true : false,
      };
    }

    const id = currentBooks.length + 1;

    newBook = { id: id, ...newBook };
    const updatedBooks = [...currentBooks, newBook];
    saveBooks(BOOKS_PATH, updatedBooks);
    console.log(`${green(newBook.title)} is added successfully.`);
    return updatedBooks;
  } catch (error) {
    console.log(`Error while adding book: ${red(error.message)}`);
    return [];
  }
}

function getUnreadBooks() {
  let books = loadBooks();
  try {
    const list = ensureIsArray(books);
    return list.filter((book) => !book.read);
  } catch (error) {
    console.log(`Error while getting unread books: ${red(error.message)}`);
    return [];
  }
}

function getBooksByGenre(genre) {
  let books = loadBooks();
  try {
    const list = ensureIsArray(books);
    const targetGenre = String(genre).trim().toLowerCase();
    const matchedGenre = list.filter(
      (book) => String(book.genre || "").toLowerCase() === targetGenre,
    );
    return matchedGenre;
  } catch (error) {
    console.log(`Error while filtering by genre: ${red(error.message)}`);
    return [];
  }
}

function markAsRead(id) {
  const books = loadBooks();
  try {
    const list = ensureIsArray(books);
    const findId = list.find((book) => String(book.id) === String(id));
    if (!findId) {
      console.log(`There is no book with this ${red(id)}`);
    } else if (findId.read === false) {
      const updatedBooks = list.map((book) =>
        String(book.id) === String(id) ? { ...book, read: true } : book,
      );
      saveBooks(BOOKS_PATH, updatedBooks);
      console.log(`${green("Good Job.Book is Marked as Read")}.`);
    } else {
      console.log(`${"The book is already read."}`);
    }
  } catch (error) {
    console.log(`Error while marking book as read: ${red(error.message)}`);
  }
}

function getTotalBooks() {
  let books = loadBooks();
  return ensureIsArray(books).length;
}

function hasUnreadBooks() {
  let books = loadBooks();
  return books.some((book) => !book.read);
}

function showBooks(books) {
  try {
    const list = ensureIsArray(books);
    if (list.length === 0) {
      console.log(yellow("No books to display."));
      return;
    }

    console.log(`${green("===================")}`);
    list.forEach((book, index) => {
      const status = book.read ? green("✔ Read") : yellow("⚠ Unread");
      const authorPart = book.author ? ` by ${book.author}` : "";
      console.log(
        `${index + 1}. ${cyan(book.title)}${authorPart} (${book.genre}) ${status}`,
      );
    });
  } catch (error) {
    console.log(`Error while displaying books: ${red(error.message)}`);
  }
}

function printAllBooks() {
  let books = loadBooks();
  console.log("\nAll Books:");
  showBooks(books);
}

function printSummary() {
  let books = ensureIsArray(loadBooks());
  const total = getTotalBooks(books);
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = getUnreadBooks(books).length;

  console.log(`${green("\n📊 SUMMARY 📊")}`);
  console.log(`Total Books: ${bold(total)}`);
  console.log(`Read: ${bold(green(readCount))}`);
  console.log(`Unread: ${bold(yellow(unreadCount))}`);
}

export {
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  printAllBooks,
  printSummary,
  showBooks,
};
