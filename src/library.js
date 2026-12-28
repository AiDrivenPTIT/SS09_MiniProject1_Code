const { readData } = require('./store');

function cleanCode(text) {
  return String(text || '').trim();
}

function availableCopies(book, loans) {
  const activeCount = loans.filter((l) => l.book === book.code && l.return_date === null).length;
  return book.copies - activeCount;
}

function formatBookLine(book, loans) {
  const avail = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${avail}/${book.copies}`;
}

function listBooks() {
  const books = readData('books');
  const loans = readData('loans');
  const lines = books.map((book) => formatBookLine(book, loans));
  return { code: 0, lines };
}

module.exports = { cleanCode, availableCopies, formatBookLine, listBooks };
