const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');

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

function nextLoanCode(loans) {
  let maxNum = 0;
  for (const loan of loans) {
    const match = /^PM(\d+)$/.exec(loan.code);
    if (match) {
      const num = Number(match[1]);
      if (num > maxNum) maxNum = num;
    }
  }
  return `PM${String(maxNum + 1).padStart(3, '0')}`;
}

function borrowBook(bookArg, readerArg) {
  const bookInput = cleanCode(bookArg);
  const readerInput = cleanCode(readerArg);
  if (!bookInput || !readerInput) {
    return { code: 1, errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'] };
  }
  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const book = books.find((b) => b.code.toUpperCase() === bookInput.toUpperCase());
  if (!book) {
    return { code: 1, errors: [`Không có sách ${bookInput}`] };
  }
  const reader = readers.find((r) => r.code.toUpperCase() === readerInput.toUpperCase());
  if (!reader) {
    return { code: 1, errors: [`Không có bạn đọc ${readerInput}`] };
  }

  const now = today();
  const readerLoans = loans.filter((l) => l.reader === reader.code && l.return_date === null);
  if (readerLoans.some((l) => l.due_date < now)) {
    return { code: 1, errors: [`${reader.code} có sách quá hạn, cần trả trước khi mượn`] };
  }
  if (readerLoans.length >= 3) {
    return { code: 1, errors: [`${reader.code} đang mượn 3 cuốn, không mượn thêm được`] };
  }
  if (availableCopies(book, loans) <= 0) {
    return { code: 1, errors: [`Sách ${book.code} đã hết bản`] };
  }

  const code = nextLoanCode(loans);
  const due = addDays(now, 14);
  loans.push({
    code,
    book: book.code,
    reader: reader.code,
    borrow_date: now,
    due_date: due,
    return_date: null,
  });
  writeData('loans', loans);
  return {
    code: 0,
    lines: [`Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(due)}`],
  };
}

function returnBook(loanArg) {
  const loanInput = cleanCode(loanArg);
  if (!loanInput) {
    return { code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] };
  }
  const loans = readData('loans');
  const loan = loans.find((l) => l.code.toUpperCase() === loanInput.toUpperCase());
  if (!loan) {
    return { code: 1, errors: [`Không có phiếu ${loanInput}`] };
  }
  if (loan.return_date !== null) {
    return { code: 1, errors: [`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`] };
  }
  const now = today();
  loan.return_date = now;
  writeData('loans', loans);
  const late = daysBetween(loan.due_date, now);
  const suffix = late > 0 ? ` (trễ ${late} ngày)` : '';
  return {
    code: 0,
    lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`],
  };
}

function listOverdue() {
  const now = today();
  const loans = readData('loans');
  const overdueLoans = loans
    .filter((l) => l.return_date === null && l.due_date < now)
    .sort((a, b) => (a.due_date < b.due_date ? -1 : a.due_date > b.due_date ? 1 : a.code.localeCompare(b.code)));
  if (overdueLoans.length === 0) {
    return { code: 0, lines: ['Không có phiếu quá hạn'] };
  }
  const lines = overdueLoans.map(
    (l) => `${l.code} | ${l.book} | ${l.reader} | hạn ${formatDate(l.due_date)} | trễ ${daysBetween(l.due_date, now)} ngày`,
  );
  return { code: 0, lines };
}

function foldText(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

function findBooks(keywordArg) {
  const query = foldText(keywordArg);
  if (!query) {
    return { code: 1, errors: ['Cách dùng: node src/app.js find <từ khóa>'] };
  }
  const books = readData('books');
  const loans = readData('loans');
  const matched = books.filter(
    (b) => foldText(b.name).includes(query) || foldText(b.author).includes(query),
  );
  if (matched.length === 0) {
    return { code: 0, lines: ['Không tìm thấy sách phù hợp'] };
  }
  return { code: 0, lines: matched.map((b) => formatBookLine(b, loans)) };
}

module.exports = { cleanCode, availableCopies, formatBookLine, listBooks, borrowBook, returnBook, listOverdue, findBooks };
