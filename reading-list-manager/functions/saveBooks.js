import chalk from "chalk";
import fs from "node:fs";

export const BOOKS_PATH = new URL("../books.json", import.meta.url);

export function saveBooks(books) {
  try {
    fs.writeFileSync(BOOKS_PATH, JSON.stringify(books, null, 2));
  } catch (error) {
    console.log(chalk.red(`Could not save books: ${error.message}`));
  }
}
