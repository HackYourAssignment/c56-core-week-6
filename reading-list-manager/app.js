import promptSync from "prompt-sync";
import { yellow, cyan, green, red } from "./constants.js";
import { loadBooks } from "./storage.js";
import {
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  printAllBooks,
  printSummary,
  showBooks,
} from "./readingList.js";

const prompt = promptSync();

function AddNewBook() {
  console.log("Enter the book details:");
  const title = prompt("Title: ").trim();
  const author = prompt("Author: ").trim();
  const genre = prompt("Genre: ").trim();
  const readInput = prompt("Read (Y/N): ").trim().toUpperCase();

  const newBook = {
    title,
    author,
    genre,
    read: readInput === "Y",
  };

  const userChoice = prompt(
    `Do you want to save book? ${yellow(newBook.title)} (Y/N): `,
  )
    .trim()
    .toUpperCase();

  if (userChoice === "Y") {
    addBook(newBook);
  } else {
    console.log("Book not saved.");
  }
}

function main() {
  let books = loadBooks();

  console.log("📚 MY READING LIST 📚\n");
  console.log(
    "Welcome to the Reading List Manager! Where do you want to go?:\n",
  );
  console.log("1. View all books");
  console.log("2. View unread books");
  console.log("3. View books by genre");
  console.log("4. Mark a book as read");
  console.log("5. Add a new book");
  console.log("6. View summary");
  console.log("7. Exit\n");

  const userOption = prompt("Enter your choice (1-7): ").trim();
  switch (userOption) {
    case "1": {
      printAllBooks(books);
      break;
    }
    case "2": {
      const unreadBooks = getUnreadBooks(books);
      if (unreadBooks.length === 0) {
        console.log("No unread books found.");
      } else {
        console.log("\nAll the Unread Books.");
        showBooks(unreadBooks);
      }

      break;
    }
    case "3": {
      const genre = prompt("Enter genre: ").trim().toUpperCase();
      const matchingBooks = getBooksByGenre(genre);
      if (matchingBooks.length === 0) {
        console.log("No books found with this genre.");
      } else {
        console.log(`\nBooks in genre "${cyan(genre)}":`);
        showBooks(matchingBooks);
      }
      break;
    }
    case "4": {
      printAllBooks(books);
      const id = prompt("\nEnter the book ID to mark as read: ").trim();
      markAsRead(id);
      break;
    }
    case "5": {
      AddNewBook();
      break;
    }
    case "6": {
      printSummary(books);
      break;
    }
    case "7": {
      console.log(`${yellow("Good Bye!")}`);
      return;
      break;
    }
  }
}
main();
