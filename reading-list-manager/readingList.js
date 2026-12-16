import fs from 'fs';
import chalk from 'chalk';

export function loadBooks() {
  try {
    const data = fs.readFileSync('books.json', 'utf8');
    const parsedData = JSON.parse(data);
    if (!Array.isArray(parsedData)) {
      console.log('ERROR: Invalid books data');
      return null;
    }
    return parsedData;
  } catch (error) {
    if (error.code === 'ENOENT') {
      try {
        console.log('Creating a new books.json file...');
        fs.writeFileSync('books.json', '[]'); // Create an empty books.json file
        return [];
      } catch (writeError) {
        console.log(
          `Error creating the books.json file: ${writeError.message}`
        );
        return null;
      }
    } else if (error.name === 'SyntaxError') {
      console.log('Invalid JSON in books.json.');
      return null;
    } else {
      console.log(`Error loading the books: ${error.message}`);
      return null;
    }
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
  if (books === null) {
    return;
  }

  let maxId = 0;
  for (const existingBook of books) {
    if (existingBook.id > maxId) {
      maxId = existingBook.id;
    }
  }

  const newBook = {
    ...book,
    id: maxId + 1,
  };

  books.push(newBook);

  const saved = saveBooks(books);

  if (saved === false) {
    return;
  }
}

export function getUnreadBooks() {
  const books = loadBooks();
  if (books === null) {
    return;
  }
  const unreadBooks = books.filter((book) => !book.read);
  return unreadBooks;
}

export function getBooksByGenre(genre) {
  const books = loadBooks();

  if (books === null) {
    return;
  }

  const searchGenre = genre.trim().toLowerCase();

  const booksByGenre = books.filter(
    (book) => book.genre.trim().toLowerCase() === searchGenre
  );

  return booksByGenre;
}

export function markAsRead(id) {
  const books = loadBooks();

  if (books === null) {
    return;
  }
  const bookExists = books.some((book) => book.id === id);

  if (!bookExists) {
    console.log(`Book with ID ${id} not found.`);
    return;
  }
  const markedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true };
    }

    return book;
  });

  const saved = saveBooks(markedBooks);

  if (saved === false) {
    return;
  }

  return markedBooks;
}

export function getTotalBooks() {
  const books = loadBooks();
  if (books === null) {
    return;
  }
  return books.length;
}

export function hasUnreadBooks() {
  const books = loadBooks();
  if (books === null) {
    return;
  }
  const unreadBooks = books.some((book) => book.read === false);
  return unreadBooks;
}

export function printAllBooks() {
  const books = loadBooks();
  if (books === null) {
    return;
  }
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

  if (books === null) {
    return;
  }
  const totalBooks = books.length;
  const readBooks = books.filter((book) => book.read === true);
  const unreadbooks = books.filter((book) => book.read === false);
  console.log(chalk.bold('\n📊 SUMMARY 📊\n'));
  console.log(chalk.bold(`Total Books: ${totalBooks}`));
  console.log(chalk.bold(`Read: ${readBooks.length}`));
  console.log(chalk.bold(`Unread: ${unreadbooks.length}`));
}
