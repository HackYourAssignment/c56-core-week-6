const chalk = require('chalk');
const {
  loadBooks,
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
} = require('./readingList');

console.log('📚 MY READING LIST 📚\n');

const books = loadBooks();
console.log(chalk.gray(`Loaded ${books.length} books from books.json\n`));

printAllBooks();

console.log(chalk.bold('\n📕 Still to read:'));
getUnreadBooks().forEach((book) =>
  console.log('  - ' + chalk.cyan(book.title))
);

console.log(chalk.bold('\n🐉 Fantasy books:'));
getBooksByGenre('fantasy').forEach((book) =>
  console.log('  - ' + chalk.cyan(book.title))
);

const newTitle = 'The Alchemist';
const alreadyOnShelf = loadBooks().some((book) => book.title === newTitle);
if (!alreadyOnShelf) {
  const added = addBook({
    title: newTitle,
    author: 'Paulo Coelho',
    genre: 'Fiction',
  });
  console.log(chalk.green(`\n➕ Added "${added.title}" with id ${added.id}`));
}

markAsRead(2);
console.log(chalk.green('✅ Marked book 2 as read'));

if (!hasUnreadBooks()) {
  console.log(chalk.magenta('🏆 You read every book on your shelf!'));
}

console.log();
printAllBooks();
printSummary();
