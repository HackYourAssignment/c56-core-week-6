import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";

export function getBooksByGenre(genre) {
  const books = loadBooks();
  const filteredBooks = books.filter((tx) => tx.genre === genre);

  console.log(chalk.bold(`${genre} books (${filteredBooks.length}):`));
  printBookList(filteredBooks);

  return filteredBooks;
}
