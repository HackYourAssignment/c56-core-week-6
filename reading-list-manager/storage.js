import path from "path";
import { fileURLToPath } from "url";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { red, green, yellow } from "./constants.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BOOKS_PATH = path.join(__dirname, "books.json");

function loadBooks() {
  try {
    if (!existsSync(BOOKS_PATH)) {
      mkdirSync(path.dirname(BOOKS_PATH), { recursive: true });
      writeFileSync(BOOKS_PATH, JSON.stringify([], null, 2), "utf8");
      console.log(
        yellow(`No books file found at ${BOOKS_PATH}. Created empty list.`),
      );
      return [];
    }

    const data = readFileSync(BOOKS_PATH, "utf8");
    const parsedBooks = JSON.parse(data);

    if (!Array.isArray(parsedBooks)) {
      console.log(yellow("Invalid books.json format. Using an empty array."));
      return [];
    }
    return parsedBooks;
  } catch (error) {
    console.log(
      yellow(
        `Error while loading books (${error.message}). Using empty array.`,
      ),
    );
    return [];
  }
}

function saveBooks(filePathOrBooks, maybeBooks) {
  try {
    const targetPath =
      typeof filePathOrBooks === "string" ? filePathOrBooks : BOOKS_PATH;
    const books =
      typeof filePathOrBooks === "string" ? maybeBooks : filePathOrBooks;

    mkdirSync(path.dirname(targetPath), { recursive: true });
    const formattedBooks = JSON.stringify(books, null, 2);
    writeFileSync(targetPath, formattedBooks, "utf8");
  } catch (error) {
    console.log(`Error while saving books: ${red(error.message)}`);
  }
}

export { saveBooks, loadBooks, BOOKS_PATH };
