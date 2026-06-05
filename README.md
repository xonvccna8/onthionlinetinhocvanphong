# Ôn thi Tin học văn phòng cơ bản

Website trắc nghiệm offline bằng HTML/CSS/JavaScript thuần.

## Dữ liệu hiện có

- Tổng số câu hỏi: 720 câu
- Số module: 6
- Mỗi module: 120 câu
- Đề chuyên đề: 20 câu/lượt
- Đề tổng hợp: 25 câu/lượt

Ngân hàng câu hỏi nằm trong `data.js`, biến `QUESTIONS`. Các câu bị trùng dòng hỏi giữa nhiều module đã được thêm ngữ cảnh module để không trùng nội dung câu hỏi, còn đáp án và đáp án đúng được giữ theo ngân hàng.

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

Mở file `data.js`, tìm biến `QUESTIONS`. Mỗi câu có dạng:

```js
{
  id: "M1Q001",
  module: 1,
  moduleName: "Hiểu biết về CNTT cơ bản",
  question: "Nội dung câu hỏi",
  options: {
    A: "Đáp án A",
    B: "Đáp án B",
    C: "Đáp án C",
    D: "Đáp án D"
  },
  correctAnswer: "C",
  explanation: "Giải thích ngắn",
  difficulty: "basic",
  topic: "Chủ đề"
}
```

Khi chỉnh câu hỏi, giữ `correctAnswer` là một trong bốn ký tự `A`, `B`, `C`, `D`.

## Cách thêm câu hỏi mới

Thêm một object mới vào mảng `QUESTIONS` trong `data.js`. Nên đặt `id` theo đúng module, ví dụ:

- Module 1: `M1Q121`
- Module 2: `M2Q121`
- Module 6: `M6Q121`

Nếu thêm nhiều hơn 120 câu trong một module, chế độ chuyên đề vẫn chỉ lấy số câu theo `moduleQuestionCount` trong `EXAM_CONFIG`.

## Cách đổi thời gian làm bài

Trong file `data.js`, sửa:

```js
window.EXAM_CONFIG = {
  moduleMinutes: 20,
  finalMinutes: 30
}
```

## Cách đổi số câu mỗi đề

Trong file `data.js`, sửa:

```js
moduleQuestionCount: 20,
finalQuestionCount: 25
```

## Cách đổi phân bổ đề tổng hợp

Trong file `data.js`, sửa:

```js
finalDistribution: { 1: 4, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4 }
```

Tổng các số nên bằng `finalQuestionCount`.

## Cách đóng gói gửi cho người khác

Nén cả thư mục chứa 4 file chính thành `.zip`, gửi cho người khác. Người nhận giải nén và mở `index.html`.
