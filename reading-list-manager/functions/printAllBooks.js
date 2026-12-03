import chalk from "chalk";
import { loadBooks } from "./loadBooks.js";
import { printBookList } from "./printBookList.js";

export function printAllBooks() {
  const books = loadBooks();

  console.log(chalk.bold("MY READING LIST"));
  console.log("All Books:");
  printBookList(books);
}
