import fs from 'node:fs';
// 1. Load books
export function loadBooks() {
  try {
    if (!fs.existsSync('books.json')) {
      fs.writeFileSync('books.json', '[]', 'utf8');
      return [];
    }
    const data = fs.readFileSync('books.json', 'utf8');
    try {
      const books = JSON.parse(data);
      if (!Array.isArray(books)) {
        return [];
      }
      return books;
    } catch (error) {
      console.error('Invalid JSON. Using empty array.');
      return [];
    }
  } catch (error) {
    console.error('Error loading books:', error.message);
    return [];
  }
}
