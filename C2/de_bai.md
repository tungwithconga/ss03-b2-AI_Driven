## C2. Viết lại yêu cầu theo khung bốn phần

- Mức AI: AI-0 (tự viết; không nhờ AI viết hay sửa yêu cầu)
- Mức: Cơ bản (bắt buộc khi được giao)
- Kiến thức: khung yêu cầu bốn phần, mục tiêu có lý do, bối cảnh ngoài code, ràng buộc gọi tên, tiêu chí là lệnh kèm kết quả (Lesson 02)

**Bối cảnh.** Bản nháp Nam định gửi agent: "Thêm tỷ lệ hoàn thành vào báo cáo tuần cho đẹp, nhớ cẩn thận, đừng sửa linh tinh." Nam đã hỏi chị Linh và ghi lại câu trả lời:

| Câu Nam hỏi | Chị Linh trả lời |
|---|---|
| Phần này để làm gì? | Thứ Sáu chị báo cáo trưởng phòng tỷ lệ việc đã xong của nhóm |
| Tính thế nào? | Số việc đã xong chia tổng số việc, làm tròn tới số nguyên gần nhất, kèm dấu % |
| Đặt ở đâu, ghi thế nào? | Một dòng `Tỷ lệ xong: 14%` ngay dưới dòng Quá hạn |
| Báo cáo còn dùng vào việc gì? | Chị dán vào bảng tính; bảng tính đọc số ở dòng Tổng số việc, Đã xong, Quá hạn |

**Yêu cầu.** Viết lại yêu cầu trong `starter/yeu_cau.md` theo khung bốn phần, dùng các câu trả lời trên và những gì đọc được trong `todo-app`. Mỗi dòng tiêu chí hoàn thành là một lệnh đặt trong cặp dấu \` kèm kết quả mong đợi. Xóa bản nháp khi xong.

**Đầu vào.** `starter/yeu_cau.md` (bản nháp và bốn tiêu đề), thư mục `starter/todo-app`.

**Đầu ra.** `yeu_cau.md`. Một dòng tiêu chí mẫu:

```text
- `npm test`: `# pass 4`, `# fail 0`.
```

**Tự kiểm.** Trong thư mục `C2`, chạy `node kiem_tra.js`. Script chạy thử các lệnh trong tiêu chí trên bản sao của `todo-app`.
