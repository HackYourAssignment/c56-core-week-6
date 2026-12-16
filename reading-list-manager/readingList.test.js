import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  getBooksByGenre,
  getUnreadBooks,
  addBook,
  markAsRead,
} from './readingList.js';

const originalDirectory = process.cwd();

const sampleBooks = [
  {
    id: 1,
    title: '1984',
    author: 'George Orwell',
    genre: 'Fiction',
    read: false,
  },
  {
    id: 2,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    read: true,
  },
];

let testDirectory;

beforeEach(() => {
  testDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'reading-list-test-'));

  process.chdir(testDirectory);

  fs.writeFileSync('books.json', JSON.stringify(sampleBooks, null, 2));
});

afterEach(() => {
  process.chdir(originalDirectory);

  fs.rmSync(testDirectory, {
    recursive: true,
    force: true,
  });
});

describe('Reading List Manager', () => {
  test('getBooksByGenre ignores case and spaces', () => {
    const result = getBooksByGenre('  FICTION  ');

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('1984');
  });

  test('getUnreadBooks returns only unread books', () => {
    const result = getUnreadBooks();

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('1984');
    expect(result[0].read).toBe(false);
  });

  test('addBook creates a new book without mutating the input', () => {
    const newBook = {
      title: 'Atomic Habits',
      author: 'James Clear',
      genre: 'Self-Help',
      read: false,
    };

    addBook(newBook);

    const savedBooks = JSON.parse(fs.readFileSync('books.json', 'utf8'));

    expect(savedBooks).toHaveLength(3);
    expect(savedBooks[2].id).toBe(3);
    expect(savedBooks[2].title).toBe('Atomic Habits');
    expect(newBook.id).toBeUndefined();
  });

  test('markAsRead updates the correct book', () => {
    const result = markAsRead(1);

    const savedBooks = JSON.parse(fs.readFileSync('books.json', 'utf8'));

    expect(savedBooks[0].read).toBe(true);
    expect(savedBooks[1].read).toBe(true);
    expect(result[0].read).toBe(true);
  });

  test('markAsRead does not save when the ID is unknown', () => {
    const before = fs.readFileSync('books.json', 'utf8');

    markAsRead(99999);

    const after = fs.readFileSync('books.json', 'utf8');

    expect(after).toBe(before);
  });

  test('addBook does not overwrite malformed JSON', () => {
    fs.writeFileSync('books.json', '{invalid json');

    addBook({
      title: 'Test',
      author: 'Test',
      genre: 'Test',
      read: false,
    });

    expect(fs.readFileSync('books.json', 'utf8')).toBe('{invalid json');
  });

  test('markAsRead does not overwrite non-array JSON', () => {
    fs.writeFileSync('books.json', '{}');

    markAsRead(1);

    expect(fs.readFileSync('books.json', 'utf8')).toBe('{}');
  });
});
