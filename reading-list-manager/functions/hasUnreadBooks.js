import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";

export function hasUnreadBooks() {
  const books = loadBooks();
  const hasUnread = books.some((tx) => tx.read === false);

  if (hasUnread) {
    console.log(chalk.yellow("You still have unread books."));
  } else {
    console.log(chalk.green("You have read every book!"));
  }

  return hasUnread;
}
