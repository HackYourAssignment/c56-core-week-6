import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";
import { saveBooks } from "./saveBooks.js";

export function markAsRead(id) {
  const books = loadBooks();

  const book = books.find((tx) => tx.id === id);

  if (!book) {
    console.log(`No book found with id ${id}`);
    return;
  }

  book.read = true;

  saveBooks(books);

  console.log(chalk.bold(`Marked book #${book.id} as read:`));
  printBookList([book]);

  return book;
}
