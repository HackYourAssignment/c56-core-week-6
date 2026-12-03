import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";

export function getUnreadBooks() {
  const books = loadBooks();
  const unreadBooks = books.filter((tx) => tx.read === false);

  console.log(chalk.bold(`Unread books (${unreadBooks.length}):`));
  printBookList(unreadBooks);

  return unreadBooks;
}
