import chalk from 'chalk';
import { readFileSync, writeFileSync } from 'node:fs';
import checkIsValidBook from './util/validator.js';

export function loadBooks() {
  let books = [];

  try {
    books = JSON.parse(
      readFileSync(new URL('./books.json', import.meta.url), 'utf8')
    );
  } catch (err) {
    throw new Error('Failed to load books:', err);
  }

  return books;
}

export function saveBooks(books) {
  if (!books.length) {
    console.warn('Nothing to save. Aborting sbooks saving...');
    return;
  }

  const isValid = books.every((book) => checkIsValidBook(book));
  if (!isValid) {
    console.warn('Invalid data provided. Aborting sbooks saving...');
    return;
  }
  try {
    const filePath = new URL('./books.json', import.meta.url);

    writeFileSync(filePath, JSON.stringify(books, null, 2) + '\n', 'utf8');
  } catch (err) {
    throw new Error('Failed to save books:', err);
  }
}

export function addBook(book) {
  if (!book || typeof book !== 'object' || !checkIsValidBook(book)) {
    console.warn('Invalid book');
    return;
  }
  try {
    const books = loadBooks();
    books.push(book);
    saveBooks(books);
  } catch (err) {
    throw new Error('Failed to add book:', err);
  }
}

export function getUnreadBooks() {
  let books = [];
  try {
    books = loadBooks();
  } catch (err) {
    console.error('Failed to get unread books:', err);
  } finally {
    return books.filter((book) => !book.read);
  }
}

export function getBooksByGenre(genre) {
  if (!genre) {
    console.error('Genre is not provided');
    return;
  }
  let books = [];
  try {
    books = loadBooks();
  } catch (err) {
    console.error('Failed to get unread books:', err);
  } finally {
    return books.filter(
      (book) => book.genre.trim().toLowerCase() === genre.trim().toLowerCase()
    );
  }
}

export function markAsRead(id) {
  if (id === null || id === undefined) {
    console.warn('Invalid id');
    return;
  }
  try {
    const books = loadBooks();

    saveBooks(
      books.map((book) => {
        if (book.id === id) {
          return { ...book, read: true };
        }
        return book;
      })
    );
  } catch (err) {
    throw new Error('Failed to add book:', err);
  }
}

export function getTotalBooks() {
  let books = [];
  try {
    books = loadBooks();
  } catch (err) {
    console.error('Failed to get unread books:', err);
  } finally {
    return books.length;
  }
}

export function hasUnreadBooks() {
  let books = [];
  try {
    books = loadBooks();
  } catch (err) {
    console.error('Failed to get unread books:', err);
  } finally {
    return books.some((book) => !book.read);
  }
}

export function printAllBooks() {
  let books = [];
  try {
    books = loadBooks();
    if (!books.length) {
      console.log(chalk.blueBright('Your library is currently empty...'));
      return;
    }

    console.log('All books:');
    books.forEach((book, indx) => {
      const title = chalk.cyan(book.title);
      const status = book.read
        ? `✅ ${chalk.green('Read')}`
        : `⚠️ ${chalk.yellow('Unread')}`;
      console.log(
        `${indx + 1}. ${title} by ${book.author} ${book.genre} - ${status}`
      );
    });
  } catch (err) {
    console.error('Failed to print books:', err);
  }
}

export function printSummary() {
  try {
    const total = loadBooks();
    const unread = getUnreadBooks();
    const read = total.length - unread.length;

    if (!total.length) {
      console.log(chalk.blueBright('Your library is currently empty...'));
      console.log(chalk.blueBright('The statistics is unavailable...'));
      return;
    }

    console.log(`Total books: ${chalk.bold(total.length)}`);
    console.log(`Read: ${chalk.bold(read)}`);
    console.log(`Unread: ${chalk.bold(unread.length)}`);
  } catch (err) {
    console.error('Failed to print books:', err);
  }
}
