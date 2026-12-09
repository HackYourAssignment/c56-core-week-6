import fs from 'fs';
import chalk from 'chalk';

export function loadBooks() {
  try {
    const data = fs.readFileSync('books.json', 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      try {
        console.log('Creating a new books.json file...');
        fs.writeFileSync('books.json', '[]'); // Create an empty books.json file
      } catch (writeError) {
        console.log(
          `Error creating the books.json file: ${writeError.message}`
        );
      }
    } else if (error.name === 'SyntaxError') {
      console.log('Invalid JSON in books.json.');
    } else {
      console.log(`Error loading the books: ${error.message}`);
    }

    return [];
  }
}

export function saveBooks(books) {
  try {
    const convertedToJson = JSON.stringify(books, null, 2);
    fs.writeFileSync('books.json', convertedToJson);
    return 'Books saved successfully!';
  } catch (error) {
    console.log(`Error saving the books: ${error.message}`);
    return false;
  }
}

export function addBook(book) {
  const books = loadBooks();
  let maxId = 0;
  for (const book of books) {
    if (book.id > maxId) {
      maxId = book.id;
    }
  }
  book.id = maxId + 1; // Assign a unique ID to the new book
  books.push(book);
  saveBooks(books);
}

export function getUnreadBooks() {
  const books = loadBooks();
  const unreadBooks = books.filter((book) => !book.read);
  return unreadBooks;
}

export function getBooksByGenre(genre) {
  const books = loadBooks();
  const booksByGenre = books.filter((book) => book.genre === genre);
  return booksByGenre;
}

export function markAsRead(id) {
  const books = loadBooks();
  const markRead = books.map((book) => {
    if (book.id === id) {
      book.read = true;
    }
    return book;
  });
  saveBooks(markRead);
  return markRead;
}

export function getTotalBooks() {
  const books = loadBooks();
  return books.length;
}

export function hasUnreadBooks() {
  const books = loadBooks();
  const unreadBooks = books.some((book) => book.read === false);
  return unreadBooks;
}

export function printAllBooks() {
  const books = loadBooks();
  for (const book of books) {
    let status = '';
    if (book.read) {
      status = chalk.green('✓ Read');
    } else {
      status = chalk.yellow('⚠ Unread');
    }
    console.log(
      `${book.id}. `,
      chalk.cyan(book.title),
      ` by ${book.author} (${book.genre})`,
      status
    );
  }
}

export function printSummary() {
  const books = loadBooks();
  const totalBooks = getTotalBooks();
  const readBooks = books.filter((book) => book.read === true);
  const unreadbooks = books.filter((book) => book.read === false);
  console.log(chalk.bold('\n📊 SUMMARY 📊\n'));
  console.log(chalk.bold(`Total Books: ${totalBooks}`));
  console.log(chalk.bold(`Read: ${readBooks.length}`));
  console.log(chalk.bold(`Unread: ${unreadbooks.length}`));
}
