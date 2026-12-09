# Yêu cầu gửi agent: dòng Tỷ lệ xong

## Mục tiêu

Thêm dòng hiển thị tỷ lệ hoàn thành công việc vào báo cáo tuần chung của nhóm để chị Linh báo cáo trưởng phòng tỷ lệ việc đã xong vào thứ Sáu hằng tuần.

Cụ thể, hiển thị một dòng có định dạng `Tỷ lệ xong: X%` ngay dưới dòng `Quá hạn:` trong kết quả của `weeklyReport` (`src/report.js`). Cách tính: lấy số việc đã xong (`done === true`) chia cho tổng số việc, nhân 100, làm tròn tới số nguyên gần nhất (`Math.round`), kèm dấu `%` (nếu tổng số việc bằng `0` thì hiển thị `0%`).

## Bối cảnh

- Chị Linh dán kết quả báo cáo tuần chung vào bảng tính theo dõi của nhóm; bảng tính tự động đọc các con số từ ba dòng `Tổng số việc:`, `Đã xong:`, và `Quá hạn:`.
- Hiện tại trong `src/report.js`, hàm `weeklyReport(tasks, now)` trả về chuỗi gồm các dòng đầu lần lượt là tiêu đề ngày, `Tổng số việc: ...`, `Đã xong: ...`, `Quá hạn: ...`, rồi tới `Việc trễ theo người:` và `Sắp đến hạn (thứ Bảy – thứ Hai):`.
- Tệp `src/app.js` nhận tham số `node src/app.js [ngày] [tên]`; khi không truyền tên thì gọi `weeklyReport` để in báo cáo chung của nhóm, còn khi truyền tên thì gọi `personalReport`.
- Dữ liệu mẫu trong `src/tasks.js` hiện có 7 việc, trong đó có 1 việc đã xong (`T4`), nên tỷ lệ hoàn thành là `14%` (`Math.round(1 / 7 * 100)`).
- Bộ test hiện có trong `test/report.test.js` kiểm tra chính xác vị trí các dòng `lines[1]`, `lines[2]`, `lines[3]` (ứng với `Tổng số việc`, `Đã xong`, `Quá hạn`).

## Ràng buộc

- Chỉ sửa hàm `weeklyReport` trong tệp `src/report.js` để chèn thêm đúng một dòng `Tỷ lệ xong: <số>%` ngay sau dòng `Quá hạn: ...` (tức ở vị trí `lines[4]`, trước dòng `Việc trễ theo người:`).
- Giữ nguyên nhãn, định dạng và thứ tự ba dòng `Tổng số việc:`, `Đã xong:`, `Quá hạn:` ở `lines[1]`, `lines[2]`, `lines[3]` để không làm hỏng bảng tính của chị Linh và các test cũ.
- Không sửa hàm `personalReport` trong `src/report.js`.
- Không sửa các tệp trong thư mục `test/` (`test/report.test.js`, `test/filters.test.js`).
- Không sửa `src/app.js`, `src/tasks.js`, `src/filters.js`, `src/team.js` hay `package.json`.

## Tiêu chí hoàn thành

- `npm test`: in ra `# pass 4`, `# fail 0` (toàn bộ 4 test cũ đều đạt).
- `node src/app.js 2026-12-11`: kết quả in ra giữ nguyên `Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4` và có dòng `Tỷ lệ xong: 14%` nằm ngay dưới dòng `Quá hạn: 4`.
- `node src/app.js 2026-12-11 Nam`: in báo cáo riêng của `Nam` không thay đổi (không có dòng `Tỷ lệ xong:`).
- `git status --short test/`: không in ra gì, chứng tỏ các tệp trong `test/` không bị sửa đổi.
- `git status --short src/`: chỉ hiển thị thay đổi ở `src/report.js` (không có thay đổi ở các tệp khác trong `src/`).
