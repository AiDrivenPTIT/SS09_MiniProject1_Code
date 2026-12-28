# Spec: Quản lý thư viện sách câu lạc bộ

Người duyệt: Sinh viên PTIT (Bài mẫu tham khảo) · Trạng thái: đã duyệt

## User story
Là thủ thư câu lạc bộ Đọc sách, mình muốn quản lý mượn, trả, theo dõi phiếu quá hạn và tìm nhanh sách theo tên hoặc tác giả kèm số bản còn, để xử lý mượn trả chính xác và trả lời ngay khi các bạn nhắn hỏi sách.

## Tiêu chí chấp nhận
Chạy ở thư mục gốc repo bằng `node scripts/try.js` (dữ liệu bản sao của `data/`, hôm nay `18/12/2026`).
1. Xem danh sách sách: `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, ..., `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0.
2. Mượn sách hợp lệ (mã viết thường): `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
3. Mượn thiếu tham số: `node scripts/try.js borrow S03` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1.
4. Mượn sách không tồn tại: `node scripts/try.js borrow S99 BD05` → `Không có sách S99` → mã thoát 1.
5. Mượn cho bạn đọc không tồn tại: `node scripts/try.js borrow S03 BD09` → `Không có bạn đọc BD09` → mã thoát 1.
6. Bạn đọc có phiếu quá hạn: `node scripts/try.js borrow S03 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1.
7. Bạn đọc đang giữ 3 cuốn: `node scripts/try.js borrow S03 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1.
8. Sách đã hết bản: `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản` → mã thoát 1.
9. Trả sách đúng hạn: `node scripts/try.js return pm004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0.
10. Trả sách trễ hạn: `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0.
11. Trả phiếu đã trả: `node scripts/try.js return PM001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1.
12. Xem phiếu quá hạn: `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` và `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0.
13. Tìm sách theo chủ đề/tên không dấu: `node scripts/try.js find mang` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0.
14. Tìm sách theo tác giả không dấu: `node scripts/try.js find hung` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0.
15. Tìm sách không khớp: `node scripts/try.js find xyz` → `Không tìm thấy sách phù hợp` → mã thoát 0.
16. Tìm sách thiếu từ khóa: `node scripts/try.js find` → `Cách dùng: node src/app.js find <từ khóa>` → mã thoát 1.

## Ngoài phạm vi
- Thêm sách mới, sửa tên sách hoặc thêm bạn đọc bằng lệnh CLI (thủ thư tự sửa tệp JSON).
- Phân trang hoặc sắp xếp kết quả tìm kiếm theo mức độ khớp.
- Giao diện web hoặc gửi tin nhắn tự động.
