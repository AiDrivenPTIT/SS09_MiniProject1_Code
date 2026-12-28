# Kế hoạch triển khai: Thư viện sách (`library`)

**Spec:** `docs/specs/library.md`

**Goal:** Hoàn thiện đủ 4 lệnh theo `docs/contract.md` (`books`, `borrow`, `return`, `overdue`) và lệnh tìm sách `find <từ khóa>` theo spec đã duyệt.

---

### Task 1: Cài đặt lệnh `books` và hàm chuẩn hóa mã, đếm bản còn

**Files:**
- Create: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` (`src/store.js`).
- Produces: `availableCopies(bookCode, books, loans)`, `listBooks()`, lệnh `books` trong `src/app.js`.

- [ ] **Step 1: Viết `src/library.js` (hàm chuẩn hóa mã, đếm bản còn, `listBooks`) và nối `books` vào `src/app.js`**
- [ ] **Step 2: Kiểm bằng lệnh**

Run: `node scripts/try.js books`
Expected: dòng đầu `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, dòng hai `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, dòng cuối `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, mã thoát `0`.

Run: `npm test`
Expected: bộ test hợp đồng chạy được, các ca `books` đều `pass`.

---

### Task 2: Cài đặt lệnh `borrow <mã sách> <mã bạn đọc>`

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `availableCopies` (`src/library.js`, Task 1), `readData`, `writeData` (`src/store.js`), `today`, `addDays`, `formatDate` (`src/dates.js`).
- Produces: `borrowBook(bookInput, readerInput)` và lệnh `borrow` trong `src/app.js`.

- [ ] **Step 1: Viết `borrowBook` theo đúng thứ tự kiểm lỗi của `docs/contract.md` và nối vào `src/app.js`**
- [ ] **Step 2: Kiểm bằng lệnh**

Run: `node scripts/try.js borrow s03 bd05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát `0`.

Run: `node scripts/try.js borrow S03 BD04`
Expected: `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát `1`.

Run: `node scripts/try.js borrow S03 BD03`
Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được`, mã thoát `1`.

Run: `node scripts/try.js borrow S02 BD05`
Expected: `Sách S02 đã hết bản`, mã thoát `1`.

Run: `node scripts/try.js borrow S99 BD05`
Expected: `Không có sách S99`, mã thoát `1`.

Run: `node scripts/try.js borrow S03 BD09`
Expected: `Không có bạn đọc BD09`, mã thoát `1`.

Run: `node scripts/try.js borrow S03`
Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, mã thoát `1`.

---

### Task 3: Cài đặt lệnh `return <mã phiếu>`

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData`, `writeData` (`src/store.js`), `today`, `daysBetween`, `formatDate` (`src/dates.js`).
- Produces: `returnBook(loanInput)` và lệnh `return` trong `src/app.js`.

- [ ] **Step 1: Viết `returnBook` xử lý trả đúng hạn, trả trễ hạn, phiếu không tồn tại, phiếu đã trả và nối vào `src/app.js`**
- [ ] **Step 2: Kiểm bằng lệnh**

Run: `node scripts/try.js return pm004`
Expected: `Đã trả phiếu PM004: S03 của BD03`, mã thoát `0`.

Run: `node scripts/try.js return PM003`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát `0`.

Run: `node scripts/try.js return PM001`
Expected: `Phiếu PM001 đã trả ngày 02/12/2026`, mã thoát `1`.

---

### Task 4: Cài đặt lệnh `overdue`

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` (`src/store.js`), `today`, `daysBetween`, `formatDate` (`src/dates.js`).
- Produces: `listOverdue()` và lệnh `overdue` trong `src/app.js`.

- [ ] **Step 1: Viết `listOverdue` lọc phiếu quá hạn, sắp xếp hạn sớm trước rồi theo mã phiếu, nối vào `src/app.js`**
- [ ] **Step 2: Kiểm bằng lệnh**

Run: `node scripts/try.js overdue`
Expected:
```
PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày
PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày
```

Run: `npm test`
Expected: `# tests 18`, `# pass 18`, `# fail 0`.

---

### Task 5: Cài đặt lệnh `find <từ khóa>` và cập nhật `AGENTS.md`

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: `availableCopies` (`src/library.js`, Task 1), `readData` (`src/store.js`).
- Produces: `findBooks(keyword)`, lệnh `find` trong `src/app.js`, dòng lệnh `find` trong `AGENTS.md`.

- [ ] **Step 1: Viết `findBooks` tìm theo tên hoặc tác giả không dấu, không phân biệt hoa thường, nối vào `src/app.js` và cập nhật `USAGE`, `AGENTS.md`**
- [ ] **Step 2: Kiểm bằng lệnh**

Run: `node scripts/try.js find mang`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát `0`.

Run: `node scripts/try.js find hung`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát `0`.

Run: `node scripts/try.js find xyz`
Expected: `Không tìm thấy sách phù hợp`, mã thoát `0`.

Run: `node scripts/try.js find`
Expected: `Cách dùng: node src/app.js find <từ khóa>`, mã thoát `1`.

Run: `npm test`
Expected: `# tests 18`, `# pass 18`, `# fail 0`.
