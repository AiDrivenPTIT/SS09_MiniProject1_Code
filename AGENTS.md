# Quy ước dự án library

## Lệnh
- Chạy bộ test hợp đồng: `npm test`
- Chạy thử danh sách sách (hôm nay cố định 18/12/2026 trên bản sao): `node scripts/try.js books`
- Chạy thử mượn sách trên bản sao: `node scripts/try.js borrow S03 BD05`
- Chạy thử trả sách trên bản sao: `node scripts/try.js return PM004`
- Chạy thử phiếu quá hạn trên bản sao: `node scripts/try.js overdue`
- Chạy thử tìm sách trên bản sao: `node scripts/try.js find mang`

## Cấu trúc thư mục
- `src/app.js`: điểm vào CLI (`run(params)`), đọc tham số, điều phối lệnh và in `USAGE`.
- `src/store.js`: `readData`, `writeData` đọc ghi JSON trong `data/` (hoặc `APP_DATA`).
- `src/dates.js`: `today`, `isDate`, `addDays`, `daysBetween`, `formatDate`, `weekday`.
- `data/`: `books.json`, `readers.json`, `loans.json` (dữ liệu thật của thư viện).
- `docs/contract.md`: hợp đồng cố định của bốn lệnh `books`, `borrow`, `return`, `overdue`.
- `docs/specs/`, `docs/plans/`: chứa spec và plan của tính năng mở.
- `scripts/try.js`: chạy thử app trên bản sao dữ liệu; `test/contract.test.js`: bộ test hợp đồng.

## Quy ước code
- Node 22 thuần, CommonJS (`require`, `module.exports`), không cài gói npm ngoài.
- Đọc ghi dữ liệu chỉ qua `readData` và `writeData` trong `src/store.js`.
- Lấy ngày hôm nay qua `today()` trong `src/dates.js`, không dùng `new Date()` trực tiếp cho logic nghiệp vụ.
- Câu in ra, câu báo lỗi, định dạng ngày `dd/mm/yyyy` (`formatDate`) và mã thoát tuân thủ đúng `docs/contract.md`.
- Thành công trả `{ code: 0, lines: [...] }`; lỗi người dùng trả `{ code: 1, errors: [...] }` (in bằng `console.error`).

## Không được làm
- Không sửa tay hoặc để lệnh thử ghi trực tiếp vào `data/`.
- Không sửa `docs/contract.md`, `test/contract.test.js`, `scripts/try.js` hay `package.json`.
- Không cài thêm gói npm ngoài.
- Không tự `git commit`; người giao việc đọc diff và tự commit.
