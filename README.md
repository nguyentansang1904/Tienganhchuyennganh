# GeoEnglish – Ôn thi Tiếng Anh chuyên ngành Trắc địa – Bản đồ

**Mở web: https://nguyentansang1904.github.io/Tienganhchuyennganh/**

Dùng được trên máy tính và điện thoại. Trên điện thoại, mở link rồi chọn "Thêm vào màn hình chính"
(Safari: nút Chia sẻ; Chrome: menu ⋮) để dùng như một ứng dụng. Sau lần mở đầu tiên, mất mạng vẫn học được.
Tiến độ học lưu trên trình duyệt của từng máy.

## Cách ôn

**Đề cương** (menu riêng): nguyên bộ đề cương ôn thi gồm bài đọc dài, bài đọc ngắn, dịch, 30 câu tự luận, từ vựng và bảng đáp án tóm tắt. Mỗi đề có hai chế độ: Học (đáp án hiện sẵn, bài đọc tô vàng) và Luyện (che đáp án). Khi luyện, câu gõ đáp án được chấm % khớp và báo Đúng / Gần đúng / Chưa đúng (`src/lib/decuongGrade.ts`); máy chỉ so từ ngữ nên người học được chấm lại.

Các mục còn lại:

1. **Lộ trình**: học lần lượt 10 chủ đề. Mỗi chủ đề: từ vựng → bài đọc → trắc nghiệm → tự luận và dịch → học thuộc → kiểm tra.
2. **Học thuộc**: toàn bộ câu hỏi kèm đáp án theo chủ đề, che đáp án để tự nhớ lại, in được ra giấy.
3. **Thi thử**: bốc đề có hẹn giờ (trắc nghiệm đọc hiểu; tự luận và dịch; tổng hợp; tự chọn).

Đạt chủ đề khi bài kiểm tra từ 8 điểm. Câu tự luận và câu dịch được chấm gợi ý tự động, nên đối chiếu đáp án để tự chấm lại.

## Cho người phát triển

```bash
npm install
npm run dev      # http://localhost:3100
npm test         # kiểm tra logic ôn theo chủ đề và mục Đề cương
npm run lint     # kiểm tra kiểu
npm run build    # tạo thư mục dist/
```

Mỗi lần đẩy lên nhánh `main`, GitHub Actions tự kiểm tra, build và cập nhật web.

| Muốn sửa | File |
| --- | --- |
| Câu hỏi, bài đọc, từ vựng | `src/data/` |
| Nội dung mục Đề cương (trích từ file PDF) | `src/data/decuong/content.json` |
| Câu dịch nào thuộc chủ đề nào | `src/data/topic-translation.ts` |
| Ngưỡng đạt, thứ tự gợi ý học | `src/lib/topics.ts` |
| Màu và bo góc | đầu file `src/index.css` |

## Nguyên tắc giao diện

Chỉ giao diện sáng. Một màu nhấn xanh bản đồ; xanh lá và đỏ chỉ dành cho đúng và sai. Phẳng, bo góc nhỏ, không đổ bóng
và không chuyển màu. Danh sách thay cho lưới thẻ.
