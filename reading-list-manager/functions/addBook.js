import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";
import { saveBooks } from "./saveBooks.js";

export function addBook(book) {
  const books = loadBooks();

  const alreadyExists = books.some(
    (tx) => tx.title === book.title && tx.author === book.author,
  );
  if (alreadyExists) {
    console.log(`"${book.title}" is already in your list`);
    return;
  }

  const newId = Math.max(0, ...books.map((tx) => tx.id)) + 1;
  const newBook = { id: newId, read: false, ...book };

  books.push(newBook);
  saveBooks(books);

  console.log(chalk.bold(`Added book #${newBook.id}:`));
  printBookList([newBook]);

  return newBook;
}
