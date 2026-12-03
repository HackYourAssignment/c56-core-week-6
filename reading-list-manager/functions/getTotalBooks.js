import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";

export function getTotalBooks() {
  const books = loadBooks();
  const total = books.length;

  console.log(`Total books: ${chalk.bold(total)}`);

  return total;
}
