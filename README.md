# Ôn thi Tin học văn phòng cơ bản

Website trắc nghiệm offline bằng HTML/CSS/JavaScript thuần.

## Cách mở website

Mở trực tiếp file `index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.

## Cách chạy website

Không cần cài đặt. Chỉ cần giữ cùng thư mục các file:

- `index.html`
- `style.css`
- `data.js`
- `app.js`

Nếu muốn chạy bằng server local, mở terminal tại thư mục này và dùng một server tĩnh bất kỳ.

## Cách chỉnh sửa câu hỏi

Mở file `data.js`, tìm biến `rawQuestions`. Mỗi câu có dạng:

```js
["Nội dung câu hỏi", ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"], 1, "Giải thích ngắn"]
```

Số `1` nghĩa là đáp án đúng ở vị trí thứ hai, tức đáp án B. Quy ước:

- `0`: A
- `1`: B
- `2`: C
- `3`: D

## Cách thêm câu hỏi mới

Thêm một dòng mới vào đúng module trong `rawQuestions`. Ứng dụng tự sinh `id` dạng `M1Q1`, `M1Q2`, ...

Nếu thêm quá 20 câu trong một module, chế độ chuyên đề vẫn lấy theo `moduleQuestionCount` trong `EXAM_CONFIG`.

## Cách đổi thời gian làm bài

Trong file `data.js`, sửa:

```js
window.EXAM_CONFIG = {
  moduleMinutes: 20,
  finalMinutes: 30
}
```

## Cách đổi phân bổ đề tổng hợp

Trong file `data.js`, sửa:

```js
finalDistribution: { 1: 4, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4 }
```

Tổng các số nên bằng `finalQuestionCount`.

## Cách đóng gói gửi cho người khác

Nén cả thư mục chứa 4 file chính thành `.zip`, gửi cho người khác. Người nhận giải nén và mở `index.html`.

## Ghi chú dữ liệu

Hiện workspace chưa có file Word `Ngan_hang_120_cau_trac_nghiem_Tin_hoc_van_phong_co_ban.docx`, nên `data.js` đang chứa bộ 120 câu local theo đúng cấu trúc để website chạy hoàn chỉnh. Khi có file Word gốc, thay nội dung trong `rawQuestions` bằng đúng câu hỏi, đáp án và đáp án đúng từ file đó.
