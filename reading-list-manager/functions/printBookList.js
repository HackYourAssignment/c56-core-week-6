import chalk from "chalk";

export function printBookList(books) {
  if (books.length === 0) {
    console.log("  (no books)");
    return;
  }

  for (const book of books) {
    const title = chalk.cyan(book.title);

    if (book.read) {
      console.log(chalk.green(`- ${title} by ${book.author} (read)`));
    } else {
      console.log(chalk.yellow(`- ${title} by ${book.author} (unread)`));
    }
  }
}
