import chalk from "chalk";
import fs from "node:fs";

export const BOOKS_PATH = new URL("../books.json", import.meta.url);

export function loadBooks() {
  try {
    const data = JSON.parse(fs.readFileSync(BOOKS_PATH, "utf8"));
    return data;
  } catch (error) {
    console.log(chalk.red(`Could not load books: ${error.message}`));
    return [];
  }
}
