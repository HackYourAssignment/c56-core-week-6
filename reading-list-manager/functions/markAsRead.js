import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";
import { saveBooks } from "./saveBooks.js";

export function markAsRead(id) {
  const books = loadBooks();

  if (!books.some((book) => book.id === id)) {
    console.log(`No book found with id ${id}`);
    return;
  }

  const updatedBooks = books.map((book) =>
    book.id === id ? { ...book, read: true } : book,
  );

  saveBooks(updatedBooks);

  const updatedBook = updatedBooks.find((book) => book.id === id);

  console.log(chalk.bold(`Marked book #${updatedBook.id} as read:`));
  printBookList([updatedBook]);

  return updatedBook;
}
