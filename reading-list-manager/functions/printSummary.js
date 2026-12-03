import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";

export function printSummary() {
  const books = loadBooks();
  const totalBooks = books.length;

  let readCount = 0;
  for (const book of books) {
    if (book.read) {
      readCount++;
    }
  }

  const unreadCount = totalBooks - readCount;

  console.log(chalk.bold("SUMMARY"));
  console.log(`Total books:  ${chalk.bold(totalBooks)}`);
  console.log(`Read:         ${chalk.bold.green(readCount)}`);
  console.log(`Unread:       ${chalk.bold.yellow(unreadCount)}`);
}
