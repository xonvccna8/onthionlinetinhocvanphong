// Ngân hàng 720 câu trắc nghiệm Tin học văn phòng cơ bản.
// Dữ liệu được lưu local, không cần Internet hoặc database.
// Một số câu cùng chủ đề xuất hiện ở nhiều module đã được thêm ngữ cảnh module để không trùng nội dung câu hỏi.
(function () {
  const MODULES = [
  {
    "id": 1,
    "name": "Hiểu biết về CNTT cơ bản",
    "shortName": "CNTT cơ bản",
    "description": "Khái niệm phần cứng, phần mềm, dữ liệu, mạng và an toàn thông tin.",
    "icon": "cpu"
  },
  {
    "id": 2,
    "name": "Sử dụng máy tính cơ bản",
    "shortName": "Máy tính cơ bản",
    "description": "Thao tác hệ điều hành, thư mục, tệp tin, thiết bị và thiết lập cơ bản.",
    "icon": "folder"
  },
  {
    "id": 3,
    "name": "Xử lý văn bản cơ bản",
    "shortName": "Word",
    "description": "Soạn thảo, định dạng, bảng biểu, in ấn và quản lý tài liệu văn bản.",
    "icon": "fileText"
  },
  {
    "id": 4,
    "name": "Sử dụng bảng tính cơ bản",
    "shortName": "Excel",
    "description": "Ô tính, công thức, hàm, sắp xếp, lọc dữ liệu, biểu đồ và in bảng tính.",
    "icon": "table"
  },
  {
    "id": 5,
    "name": "Sử dụng trình chiếu cơ bản",
    "shortName": "PowerPoint",
    "description": "Tạo slide, bố cục, chủ đề, hiệu ứng, trình chiếu và xuất bản bài trình bày.",
    "icon": "presentation"
  },
  {
    "id": 6,
    "name": "Sử dụng Internet cơ bản",
    "shortName": "Internet",
    "description": "Trình duyệt, email, tìm kiếm, an toàn trực tuyến và dịch vụ Internet thông dụng.",
    "icon": "globe"
  }
];

  const QUESTIONS = [
  {
    "id": "M1Q001",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về CNTT?",
    "options": {
      "A": "thiết bị xuất âm thanh từ máy tính",
      "B": "dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng",
      "C": "công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số",
      "D": "xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng"
    },
    "correctAnswer": "C",
    "explanation": "CNTT là công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số.",
    "difficulty": "basic",
    "topic": "CNTT"
  },
  {
    "id": "M1Q002",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về CPU?",
    "options": {
      "A": "nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con",
      "B": "bộ xử lý trung tâm, thực hiện xử lý lệnh và điều khiển hoạt động chính của máy tính",
      "C": "các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính",
      "D": "phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục"
    },
    "correctAnswer": "B",
    "explanation": "CPU là bộ xử lý trung tâm, thực hiện xử lý lệnh và điều khiển hoạt động chính của máy tính.",
    "difficulty": "basic",
    "topic": "CPU"
  },
  {
    "id": "M1Q003",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về ALU?",
    "options": {
      "A": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "B": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng",
      "C": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "D": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web"
    },
    "correctAnswer": "A",
    "explanation": "ALU là bộ phận trong CPU thực hiện các phép toán số học và logic.",
    "difficulty": "basic",
    "topic": "ALU"
  },
  {
    "id": "M1Q004",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về CU?",
    "options": {
      "A": "công nghệ kết nối không dây tầm ngắn giữa các thiết bị",
      "B": "bộ điều khiển trong CPU, điều phối hoạt động của các thành phần xử lý",
      "C": "phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc",
      "D": "bộ phận trong CPU thực hiện các phép toán số học và logic"
    },
    "correctAnswer": "B",
    "explanation": "CU là bộ điều khiển trong CPU, điều phối hoạt động của các thành phần xử lý.",
    "difficulty": "basic",
    "topic": "CU"
  },
  {
    "id": "M1Q005",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về RAM?",
    "options": {
      "A": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "B": "địa chỉ xác định vị trí của tài nguyên trên Internet",
      "C": "quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã",
      "D": "bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động"
    },
    "correctAnswer": "D",
    "explanation": "RAM là bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động.",
    "difficulty": "basic",
    "topic": "RAM"
  },
  {
    "id": "M1Q006",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về ROM?",
    "options": {
      "A": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "B": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng",
      "C": "loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác",
      "D": "loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng"
    },
    "correctAnswer": "B",
    "explanation": "ROM là bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng.",
    "difficulty": "basic",
    "topic": "ROM"
  },
  {
    "id": "M1Q007",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Ổ cứng/SSD?",
    "options": {
      "A": "thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng",
      "B": "thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy",
      "C": "đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1",
      "D": "phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục"
    },
    "correctAnswer": "B",
    "explanation": "Ổ cứng/SSD là thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy.",
    "difficulty": "basic",
    "topic": "Ổ cứng/SSD"
  },
  {
    "id": "M1Q008",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Bit?",
    "options": {
      "A": "đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1",
      "B": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng",
      "C": "xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng",
      "D": "khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian"
    },
    "correctAnswer": "A",
    "explanation": "Bit là đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1.",
    "difficulty": "basic",
    "topic": "Bit"
  },
  {
    "id": "M1Q009",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Byte?",
    "options": {
      "A": "đơn vị thông tin gồm 8 bit",
      "B": "xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng",
      "C": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "D": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu"
    },
    "correctAnswer": "A",
    "explanation": "Byte là đơn vị thông tin gồm 8 bit.",
    "difficulty": "basic",
    "topic": "Byte"
  },
  {
    "id": "M1Q010",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về 1 KB?",
    "options": {
      "A": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng",
      "B": "mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình",
      "C": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn",
      "D": "xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng"
    },
    "correctAnswer": "D",
    "explanation": "1 KB là xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 KB"
  },
  {
    "id": "M1Q011",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về 1 MB?",
    "options": {
      "A": "đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1",
      "B": "thiết bị xuất âm thanh từ máy tính",
      "C": "xấp xỉ 1024 KB trong cách tính dung lượng máy tính thông dụng",
      "D": "thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích"
    },
    "correctAnswer": "C",
    "explanation": "1 MB là xấp xỉ 1024 KB trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 MB"
  },
  {
    "id": "M1Q012",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về 1 GB?",
    "options": {
      "A": "xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng",
      "B": "mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi",
      "C": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "D": "bộ phận trong CPU thực hiện các phép toán số học và logic"
    },
    "correctAnswer": "A",
    "explanation": "1 GB là xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 GB"
  },
  {
    "id": "M1Q013",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Bàn phím?",
    "options": {
      "A": "xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng",
      "B": "các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý",
      "C": "thiết bị nhập dữ liệu bằng cách gõ chữ, số và ký hiệu",
      "D": "thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc"
    },
    "correctAnswer": "C",
    "explanation": "Bàn phím là thiết bị nhập dữ liệu bằng cách gõ chữ, số và ký hiệu.",
    "difficulty": "basic",
    "topic": "Bàn phím"
  },
  {
    "id": "M1Q014",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Chuột?",
    "options": {
      "A": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "B": "công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet",
      "C": "xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng",
      "D": "thiết bị nhập dùng để trỏ, chọn, kéo thả và điều khiển con trỏ trên màn hình"
    },
    "correctAnswer": "D",
    "explanation": "Chuột là thiết bị nhập dùng để trỏ, chọn, kéo thả và điều khiển con trỏ trên màn hình.",
    "difficulty": "basic",
    "topic": "Chuột"
  },
  {
    "id": "M1Q015",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Máy quét?",
    "options": {
      "A": "thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng",
      "B": "thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số",
      "C": "phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản",
      "D": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng"
    },
    "correctAnswer": "B",
    "explanation": "Máy quét là thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số.",
    "difficulty": "basic",
    "topic": "Máy quét"
  },
  {
    "id": "M1Q016",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Micro?",
    "options": {
      "A": "cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống",
      "B": "thiết bị xuất âm thanh từ máy tính",
      "C": "thiết bị nhập âm thanh vào máy tính",
      "D": "mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình"
    },
    "correctAnswer": "C",
    "explanation": "Micro là thiết bị nhập âm thanh vào máy tính.",
    "difficulty": "basic",
    "topic": "Micro"
  },
  {
    "id": "M1Q017",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Màn hình?",
    "options": {
      "A": "mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi",
      "B": "thiết bị nhập âm thanh vào máy tính",
      "C": "thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc",
      "D": "đơn vị thông tin gồm 8 bit"
    },
    "correctAnswer": "C",
    "explanation": "Màn hình là thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc.",
    "difficulty": "basic",
    "topic": "Màn hình"
  },
  {
    "id": "M1Q018",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Máy in?",
    "options": {
      "A": "thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng",
      "B": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "C": "thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy",
      "D": "công nghệ kết nối không dây tầm ngắn giữa các thiết bị"
    },
    "correctAnswer": "C",
    "explanation": "Máy in là thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy.",
    "difficulty": "basic",
    "topic": "Máy in"
  },
  {
    "id": "M1Q019",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Loa?",
    "options": {
      "A": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "B": "quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã",
      "C": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "D": "thiết bị xuất âm thanh từ máy tính"
    },
    "correctAnswer": "D",
    "explanation": "Loa là thiết bị xuất âm thanh từ máy tính.",
    "difficulty": "basic",
    "topic": "Loa"
  },
  {
    "id": "M1Q020",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Màn hình cảm ứng?",
    "options": {
      "A": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "B": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "C": "thiết bị vừa có thể hiển thị thông tin vừa nhận thao tác chạm của người dùng",
      "D": "thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích"
    },
    "correctAnswer": "C",
    "explanation": "Màn hình cảm ứng là thiết bị vừa có thể hiển thị thông tin vừa nhận thao tác chạm của người dùng.",
    "difficulty": "basic",
    "topic": "Màn hình cảm ứng"
  },
  {
    "id": "M1Q021",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần cứng?",
    "options": {
      "A": "các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính",
      "B": "phần mềm hỗ trợ bảo trì, bảo vệ hoặc tối ưu hoạt động của máy tính",
      "C": "bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động",
      "D": "hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu"
    },
    "correctAnswer": "A",
    "explanation": "Phần cứng là các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính.",
    "difficulty": "basic",
    "topic": "Phần cứng"
  },
  {
    "id": "M1Q022",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần mềm?",
    "options": {
      "A": "phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng",
      "B": "phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn",
      "C": "quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã",
      "D": "các chương trình và dữ liệu điều khiển máy tính thực hiện công việc"
    },
    "correctAnswer": "D",
    "explanation": "Phần mềm là các chương trình và dữ liệu điều khiển máy tính thực hiện công việc.",
    "difficulty": "basic",
    "topic": "Phần mềm"
  },
  {
    "id": "M1Q023",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Hệ điều hành?",
    "options": {
      "A": "thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số",
      "B": "bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động",
      "C": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "D": "phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc"
    },
    "correctAnswer": "D",
    "explanation": "Hệ điều hành là phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc.",
    "difficulty": "basic",
    "topic": "Hệ điều hành"
  },
  {
    "id": "M1Q024",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần mềm ứng dụng?",
    "options": {
      "A": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn",
      "B": "tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc",
      "C": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "D": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng"
    },
    "correctAnswer": "C",
    "explanation": "Phần mềm ứng dụng là phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu.",
    "difficulty": "basic",
    "topic": "Phần mềm ứng dụng"
  },
  {
    "id": "M1Q025",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Trình điều khiển thiết bị?",
    "options": {
      "A": "phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc",
      "B": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "C": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "D": "mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình"
    },
    "correctAnswer": "B",
    "explanation": "Trình điều khiển thiết bị là phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể.",
    "difficulty": "basic",
    "topic": "Trình điều khiển thiết bị"
  },
  {
    "id": "M1Q026",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần mềm tiện ích?",
    "options": {
      "A": "phần mềm hỗ trợ bảo trì, bảo vệ hoặc tối ưu hoạt động của máy tính",
      "B": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng",
      "C": "phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc",
      "D": "các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính"
    },
    "correctAnswer": "A",
    "explanation": "Phần mềm tiện ích là phần mềm hỗ trợ bảo trì, bảo vệ hoặc tối ưu hoạt động của máy tính.",
    "difficulty": "basic",
    "topic": "Phần mềm tiện ích"
  },
  {
    "id": "M1Q027",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Firmware?",
    "options": {
      "A": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web",
      "B": "phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng",
      "C": "phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản",
      "D": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn"
    },
    "correctAnswer": "C",
    "explanation": "Firmware là phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản.",
    "difficulty": "basic",
    "topic": "Firmware"
  },
  {
    "id": "M1Q028",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp tin?",
    "options": {
      "A": "dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng",
      "B": "mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi",
      "C": "nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con",
      "D": "đơn vị lưu trữ dữ liệu có tên và phần mở rộng trên thiết bị lưu trữ"
    },
    "correctAnswer": "D",
    "explanation": "Tệp tin là đơn vị lưu trữ dữ liệu có tên và phần mở rộng trên thiết bị lưu trữ.",
    "difficulty": "basic",
    "topic": "Tệp tin"
  },
  {
    "id": "M1Q029",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Thư mục?",
    "options": {
      "A": "nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con",
      "B": "dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng",
      "C": "đơn vị thông tin gồm 8 bit",
      "D": "phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp"
    },
    "correctAnswer": "A",
    "explanation": "Thư mục là nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con.",
    "difficulty": "basic",
    "topic": "Thư mục"
  },
  {
    "id": "M1Q030",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần mở rộng tệp?",
    "options": {
      "A": "xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng",
      "B": "thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy",
      "C": "loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng",
      "D": "phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp"
    },
    "correctAnswer": "D",
    "explanation": "Phần mở rộng tệp là phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp.",
    "difficulty": "basic",
    "topic": "Phần mở rộng tệp"
  },
  {
    "id": "M1Q031",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Dữ liệu?",
    "options": {
      "A": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web",
      "B": "đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1",
      "C": "các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý",
      "D": "các chương trình và dữ liệu điều khiển máy tính thực hiện công việc"
    },
    "correctAnswer": "C",
    "explanation": "Dữ liệu là các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý.",
    "difficulty": "basic",
    "topic": "Dữ liệu"
  },
  {
    "id": "M1Q032",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Thông tin?",
    "options": {
      "A": "đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1",
      "B": "thiết bị nhập âm thanh vào máy tính",
      "C": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "D": "dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng"
    },
    "correctAnswer": "D",
    "explanation": "Thông tin là dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng.",
    "difficulty": "basic",
    "topic": "Thông tin"
  },
  {
    "id": "M1Q033",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Thuật toán?",
    "options": {
      "A": "tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc",
      "B": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "C": "thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy",
      "D": "thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng"
    },
    "correctAnswer": "A",
    "explanation": "Thuật toán là tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc.",
    "difficulty": "basic",
    "topic": "Thuật toán"
  },
  {
    "id": "M1Q034",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Mạng LAN?",
    "options": {
      "A": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "B": "mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình",
      "C": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "D": "đơn vị thông tin gồm 8 bit"
    },
    "correctAnswer": "B",
    "explanation": "Mạng LAN là mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình.",
    "difficulty": "basic",
    "topic": "Mạng LAN"
  },
  {
    "id": "M1Q035",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Mạng WAN?",
    "options": {
      "A": "phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp",
      "B": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn",
      "C": "phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản",
      "D": "phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn"
    },
    "correctAnswer": "B",
    "explanation": "Mạng WAN là mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn.",
    "difficulty": "basic",
    "topic": "Mạng WAN"
  },
  {
    "id": "M1Q036",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về WLAN?",
    "options": {
      "A": "mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi",
      "B": "khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian",
      "C": "thiết bị xuất âm thanh từ máy tính",
      "D": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web"
    },
    "correctAnswer": "A",
    "explanation": "WLAN là mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi.",
    "difficulty": "basic",
    "topic": "WLAN"
  },
  {
    "id": "M1Q037",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Internet?",
    "options": {
      "A": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "B": "các chương trình và dữ liệu điều khiển máy tính thực hiện công việc",
      "C": "công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet",
      "D": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới"
    },
    "correctAnswer": "D",
    "explanation": "Internet là mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới.",
    "difficulty": "basic",
    "topic": "Internet"
  },
  {
    "id": "M1Q038",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Intranet?",
    "options": {
      "A": "thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích",
      "B": "thiết bị xuất âm thanh từ máy tính",
      "C": "mạng nội bộ riêng của một tổ chức, thường dùng để chia sẻ thông tin trong tổ chức đó",
      "D": "cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống"
    },
    "correctAnswer": "C",
    "explanation": "Intranet là mạng nội bộ riêng của một tổ chức, thường dùng để chia sẻ thông tin trong tổ chức đó.",
    "difficulty": "basic",
    "topic": "Intranet"
  },
  {
    "id": "M1Q039",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Địa chỉ IP?",
    "options": {
      "A": "đơn vị thông tin gồm 8 bit",
      "B": "dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng",
      "C": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "D": "đơn vị lưu trữ dữ liệu có tên và phần mở rộng trên thiết bị lưu trữ"
    },
    "correctAnswer": "B",
    "explanation": "Địa chỉ IP là dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng.",
    "difficulty": "basic",
    "topic": "Địa chỉ IP"
  },
  {
    "id": "M1Q040",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Trong Hiểu biết về CNTT cơ bản: Nội dung nào đúng nhất về Tên miền?",
    "options": {
      "A": "mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi",
      "B": "thiết bị nhập âm thanh vào máy tính",
      "C": "tên dễ nhớ dùng để truy cập website thay cho địa chỉ IP",
      "D": "công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số"
    },
    "correctAnswer": "C",
    "explanation": "Tên miền là tên dễ nhớ dùng để truy cập website thay cho địa chỉ IP.",
    "difficulty": "basic",
    "topic": "Tên miền"
  },
  {
    "id": "M1Q041",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về DNS?",
    "options": {
      "A": "thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số",
      "B": "công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số",
      "C": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "D": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng"
    },
    "correctAnswer": "D",
    "explanation": "DNS là hệ thống phân giải tên miền thành địa chỉ IP tương ứng.",
    "difficulty": "basic",
    "topic": "DNS"
  },
  {
    "id": "M1Q042",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Trong Hiểu biết về CNTT cơ bản: Nội dung nào đúng nhất về URL?",
    "options": {
      "A": "địa chỉ xác định vị trí của tài nguyên trên Internet",
      "B": "xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng",
      "C": "chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống",
      "D": "thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy"
    },
    "correctAnswer": "A",
    "explanation": "URL là địa chỉ xác định vị trí của tài nguyên trên Internet.",
    "difficulty": "basic",
    "topic": "URL"
  },
  {
    "id": "M1Q043",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về HTTP?",
    "options": {
      "A": "tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc",
      "B": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "C": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "D": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web"
    },
    "correctAnswer": "D",
    "explanation": "HTTP là giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web.",
    "difficulty": "basic",
    "topic": "HTTP"
  },
  {
    "id": "M1Q044",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Trong Hiểu biết về CNTT cơ bản: Nội dung nào đúng nhất về HTTPS?",
    "options": {
      "A": "tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc",
      "B": "bộ xử lý trung tâm, thực hiện xử lý lệnh và điều khiển hoạt động chính của máy tính",
      "C": "hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu",
      "D": "phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn"
    },
    "correctAnswer": "D",
    "explanation": "HTTPS là phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn.",
    "difficulty": "basic",
    "topic": "HTTPS"
  },
  {
    "id": "M1Q045",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Băng thông?",
    "options": {
      "A": "thiết bị xuất âm thanh từ máy tính",
      "B": "thiết bị vừa có thể hiển thị thông tin vừa nhận thao tác chạm của người dùng",
      "C": "khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian",
      "D": "cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống"
    },
    "correctAnswer": "C",
    "explanation": "Băng thông là khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian.",
    "difficulty": "basic",
    "topic": "Băng thông"
  },
  {
    "id": "M1Q046",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Router?",
    "options": {
      "A": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "B": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng",
      "C": "thiết bị định tuyến, kết nối các mạng khác nhau và chuyển tiếp dữ liệu giữa chúng",
      "D": "thiết bị nhập dùng để trỏ, chọn, kéo thả và điều khiển con trỏ trên màn hình"
    },
    "correctAnswer": "C",
    "explanation": "Router là thiết bị định tuyến, kết nối các mạng khác nhau và chuyển tiếp dữ liệu giữa chúng.",
    "difficulty": "basic",
    "topic": "Router"
  },
  {
    "id": "M1Q047",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Switch?",
    "options": {
      "A": "thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích",
      "B": "dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng",
      "C": "chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống",
      "D": "dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng"
    },
    "correctAnswer": "A",
    "explanation": "Switch là thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích.",
    "difficulty": "basic",
    "topic": "Switch"
  },
  {
    "id": "M1Q048",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Điểm truy cập không dây?",
    "options": {
      "A": "thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng",
      "B": "loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác",
      "C": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn",
      "D": "dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng"
    },
    "correctAnswer": "A",
    "explanation": "Điểm truy cập không dây là thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng.",
    "difficulty": "basic",
    "topic": "Điểm truy cập không dây"
  },
  {
    "id": "M1Q049",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Bluetooth?",
    "options": {
      "A": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "B": "công nghệ kết nối không dây tầm ngắn giữa các thiết bị",
      "C": "các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý",
      "D": "mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình"
    },
    "correctAnswer": "B",
    "explanation": "Bluetooth là công nghệ kết nối không dây tầm ngắn giữa các thiết bị.",
    "difficulty": "basic",
    "topic": "Bluetooth"
  },
  {
    "id": "M1Q050",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Wi-Fi?",
    "options": {
      "A": "bộ phận trong CPU thực hiện các phép toán số học và logic",
      "B": "giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web",
      "C": "nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con",
      "D": "công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet"
    },
    "correctAnswer": "D",
    "explanation": "Wi-Fi là công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet.",
    "difficulty": "basic",
    "topic": "Wi-Fi"
  },
  {
    "id": "M1Q051",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phần mềm độc hại?",
    "options": {
      "A": "khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian",
      "B": "chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống",
      "C": "hệ thống phân giải tên miền thành địa chỉ IP tương ứng",
      "D": "dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng"
    },
    "correctAnswer": "B",
    "explanation": "Phần mềm độc hại là chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống.",
    "difficulty": "basic",
    "topic": "Phần mềm độc hại"
  },
  {
    "id": "M1Q052",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Virus máy tính?",
    "options": {
      "A": "loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác",
      "B": "công nghệ kết nối không dây tầm ngắn giữa các thiết bị",
      "C": "phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục",
      "D": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng"
    },
    "correctAnswer": "A",
    "explanation": "Virus máy tính là loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác.",
    "difficulty": "basic",
    "topic": "Virus máy tính"
  },
  {
    "id": "M1Q053",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Worm?",
    "options": {
      "A": "loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng",
      "B": "công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số",
      "C": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "D": "thiết bị xuất âm thanh từ máy tính"
    },
    "correctAnswer": "A",
    "explanation": "Worm là loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng.",
    "difficulty": "basic",
    "topic": "Worm"
  },
  {
    "id": "M1Q054",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Trojan?",
    "options": {
      "A": "việc tạo bản sao dữ liệu để có thể khôi phục khi mất mát hoặc hỏng hóc",
      "B": "phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng",
      "C": "các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính",
      "D": "địa chỉ xác định vị trí của tài nguyên trên Internet"
    },
    "correctAnswer": "B",
    "explanation": "Trojan là phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng.",
    "difficulty": "basic",
    "topic": "Trojan"
  },
  {
    "id": "M1Q055",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Ransomware?",
    "options": {
      "A": "khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian",
      "B": "phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục",
      "C": "mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn",
      "D": "chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống"
    },
    "correctAnswer": "B",
    "explanation": "Ransomware là phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục.",
    "difficulty": "basic",
    "topic": "Ransomware"
  },
  {
    "id": "M1Q056",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Phishing?",
    "options": {
      "A": "quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã",
      "B": "mạng nội bộ riêng của một tổ chức, thường dùng để chia sẻ thông tin trong tổ chức đó",
      "C": "thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc",
      "D": "hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu"
    },
    "correctAnswer": "D",
    "explanation": "Phishing là hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu.",
    "difficulty": "basic",
    "topic": "Phishing"
  },
  {
    "id": "M1Q057",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Tường lửa?",
    "options": {
      "A": "mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới",
      "B": "loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác",
      "C": "phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục",
      "D": "cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống"
    },
    "correctAnswer": "D",
    "explanation": "Tường lửa là cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống.",
    "difficulty": "basic",
    "topic": "Tường lửa"
  },
  {
    "id": "M1Q058",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Sao lưu dữ liệu?",
    "options": {
      "A": "việc tạo bản sao dữ liệu để có thể khôi phục khi mất mát hoặc hỏng hóc",
      "B": "công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet",
      "C": "bộ điều khiển trong CPU, điều phối hoạt động của các thành phần xử lý",
      "D": "chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống"
    },
    "correctAnswer": "A",
    "explanation": "Sao lưu dữ liệu là việc tạo bản sao dữ liệu để có thể khôi phục khi mất mát hoặc hỏng hóc.",
    "difficulty": "basic",
    "topic": "Sao lưu dữ liệu"
  },
  {
    "id": "M1Q059",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Xác thực hai yếu tố?",
    "options": {
      "A": "thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy",
      "B": "bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng",
      "C": "phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu",
      "D": "dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng"
    },
    "correctAnswer": "C",
    "explanation": "Xác thực hai yếu tố là phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu.",
    "difficulty": "basic",
    "topic": "Xác thực hai yếu tố"
  },
  {
    "id": "M1Q060",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Nội dung nào đúng nhất về Mã hóa?",
    "options": {
      "A": "các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính",
      "B": "phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu",
      "C": "phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể",
      "D": "quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã"
    },
    "correctAnswer": "D",
    "explanation": "Mã hóa là quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã.",
    "difficulty": "basic",
    "topic": "Mã hóa"
  },
  {
    "id": "M1Q061",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số?",
    "options": {
      "A": "HTTPS",
      "B": "Trojan",
      "C": "CNTT",
      "D": "DNS"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là CNTT: công nghệ thông tin, gồm các hoạt động thu thập, xử lý, lưu trữ, truyền và khai thác thông tin bằng máy tính và thiết bị số.",
    "difficulty": "basic",
    "topic": "CNTT"
  },
  {
    "id": "M1Q062",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ xử lý trung tâm, thực hiện xử lý lệnh và điều khiển hoạt động chính của máy tính?",
    "options": {
      "A": "CPU",
      "B": "Worm",
      "C": "Mạng WAN",
      "D": "ALU"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là CPU: bộ xử lý trung tâm, thực hiện xử lý lệnh và điều khiển hoạt động chính của máy tính.",
    "difficulty": "basic",
    "topic": "CPU"
  },
  {
    "id": "M1Q063",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ phận trong CPU thực hiện các phép toán số học và logic?",
    "options": {
      "A": "Mạng WAN",
      "B": "DNS",
      "C": "ALU",
      "D": "Địa chỉ IP"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là ALU: bộ phận trong CPU thực hiện các phép toán số học và logic.",
    "difficulty": "basic",
    "topic": "ALU"
  },
  {
    "id": "M1Q064",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ điều khiển trong CPU, điều phối hoạt động của các thành phần xử lý?",
    "options": {
      "A": "CU",
      "B": "CNTT",
      "C": "Phần cứng",
      "D": "Bluetooth"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là CU: bộ điều khiển trong CPU, điều phối hoạt động của các thành phần xử lý.",
    "difficulty": "basic",
    "topic": "CU"
  },
  {
    "id": "M1Q065",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động?",
    "options": {
      "A": "RAM",
      "B": "Màn hình",
      "C": "Xác thực hai yếu tố",
      "D": "Thư mục"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là RAM: bộ nhớ truy cập ngẫu nhiên dùng để lưu dữ liệu tạm thời khi máy tính đang hoạt động.",
    "difficulty": "basic",
    "topic": "RAM"
  },
  {
    "id": "M1Q066",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng?",
    "options": {
      "A": "ROM",
      "B": "Phần mềm tiện ích",
      "C": "Wi-Fi",
      "D": "Internet"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là ROM: bộ nhớ chỉ đọc, thường chứa các chương trình khởi động hoặc thông tin hệ thống quan trọng.",
    "difficulty": "basic",
    "topic": "ROM"
  },
  {
    "id": "M1Q067",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy?",
    "options": {
      "A": "URL",
      "B": "Ổ cứng/SSD",
      "C": "Mạng WAN",
      "D": "Tên miền"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Ổ cứng/SSD: thiết bị lưu trữ dữ liệu lâu dài ngay cả khi tắt máy.",
    "difficulty": "basic",
    "topic": "Ổ cứng/SSD"
  },
  {
    "id": "M1Q068",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1?",
    "options": {
      "A": "Bit",
      "B": "ROM",
      "C": "Ổ cứng/SSD",
      "D": "CU"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Bit: đơn vị nhỏ nhất của thông tin trong máy tính, nhận giá trị 0 hoặc 1.",
    "difficulty": "basic",
    "topic": "Bit"
  },
  {
    "id": "M1Q069",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: đơn vị thông tin gồm 8 bit?",
    "options": {
      "A": "Byte",
      "B": "HTTPS",
      "C": "WLAN",
      "D": "Màn hình cảm ứng"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Byte: đơn vị thông tin gồm 8 bit.",
    "difficulty": "basic",
    "topic": "Byte"
  },
  {
    "id": "M1Q070",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng?",
    "options": {
      "A": "Băng thông",
      "B": "1 KB",
      "C": "Tường lửa",
      "D": "ROM"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là 1 KB: xấp xỉ 1024 byte trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 KB"
  },
  {
    "id": "M1Q071",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: xấp xỉ 1024 KB trong cách tính dung lượng máy tính thông dụng?",
    "options": {
      "A": "Thư mục",
      "B": "1 MB",
      "C": "HTTPS",
      "D": "Router"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là 1 MB: xấp xỉ 1024 KB trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 MB"
  },
  {
    "id": "M1Q072",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng?",
    "options": {
      "A": "Thư mục",
      "B": "Chuột",
      "C": "1 GB",
      "D": "HTTP"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là 1 GB: xấp xỉ 1024 MB trong cách tính dung lượng máy tính thông dụng.",
    "difficulty": "basic",
    "topic": "1 GB"
  },
  {
    "id": "M1Q073",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị nhập dữ liệu bằng cách gõ chữ, số và ký hiệu?",
    "options": {
      "A": "Bàn phím",
      "B": "URL",
      "C": "CU",
      "D": "Phần mềm độc hại"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Bàn phím: thiết bị nhập dữ liệu bằng cách gõ chữ, số và ký hiệu.",
    "difficulty": "basic",
    "topic": "Bàn phím"
  },
  {
    "id": "M1Q074",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị nhập dùng để trỏ, chọn, kéo thả và điều khiển con trỏ trên màn hình?",
    "options": {
      "A": "CPU",
      "B": "Chuột",
      "C": "Dữ liệu",
      "D": "CNTT"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Chuột: thiết bị nhập dùng để trỏ, chọn, kéo thả và điều khiển con trỏ trên màn hình.",
    "difficulty": "basic",
    "topic": "Chuột"
  },
  {
    "id": "M1Q075",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số?",
    "options": {
      "A": "Mạng LAN",
      "B": "Máy quét",
      "C": "Phần mở rộng tệp",
      "D": "Sao lưu dữ liệu"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Máy quét: thiết bị nhập dùng để chuyển tài liệu hoặc hình ảnh giấy thành dữ liệu số.",
    "difficulty": "basic",
    "topic": "Máy quét"
  },
  {
    "id": "M1Q076",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị nhập âm thanh vào máy tính?",
    "options": {
      "A": "Micro",
      "B": "Phần mềm tiện ích",
      "C": "Mã hóa",
      "D": "Máy quét"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Micro: thiết bị nhập âm thanh vào máy tính.",
    "difficulty": "basic",
    "topic": "Micro"
  },
  {
    "id": "M1Q077",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc?",
    "options": {
      "A": "Màn hình",
      "B": "Internet",
      "C": "Phần mềm độc hại",
      "D": "URL"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Màn hình: thiết bị xuất dùng để hiển thị thông tin, hình ảnh và giao diện làm việc.",
    "difficulty": "basic",
    "topic": "Màn hình"
  },
  {
    "id": "M1Q078",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy?",
    "options": {
      "A": "Máy in",
      "B": "Màn hình cảm ứng",
      "C": "CNTT",
      "D": "Chuột"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Máy in: thiết bị xuất dùng để đưa nội dung từ máy tính ra giấy.",
    "difficulty": "basic",
    "topic": "Máy in"
  },
  {
    "id": "M1Q079",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị xuất âm thanh từ máy tính?",
    "options": {
      "A": "Dữ liệu",
      "B": "Phần mềm",
      "C": "Loa",
      "D": "Sao lưu dữ liệu"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Loa: thiết bị xuất âm thanh từ máy tính.",
    "difficulty": "basic",
    "topic": "Loa"
  },
  {
    "id": "M1Q080",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị vừa có thể hiển thị thông tin vừa nhận thao tác chạm của người dùng?",
    "options": {
      "A": "Màn hình cảm ứng",
      "B": "Byte",
      "C": "DNS",
      "D": "Bàn phím"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Màn hình cảm ứng: thiết bị vừa có thể hiển thị thông tin vừa nhận thao tác chạm của người dùng.",
    "difficulty": "basic",
    "topic": "Màn hình cảm ứng"
  },
  {
    "id": "M1Q081",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính?",
    "options": {
      "A": "Trình điều khiển thiết bị",
      "B": "Màn hình cảm ứng",
      "C": "Phần cứng",
      "D": "Bit"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Phần cứng: các bộ phận vật lý có thể nhìn thấy hoặc cầm nắm được của hệ thống máy tính.",
    "difficulty": "basic",
    "topic": "Phần cứng"
  },
  {
    "id": "M1Q082",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: các chương trình và dữ liệu điều khiển máy tính thực hiện công việc?",
    "options": {
      "A": "Phần mềm",
      "B": "Màn hình",
      "C": "Intranet",
      "D": "Phishing"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Phần mềm: các chương trình và dữ liệu điều khiển máy tính thực hiện công việc.",
    "difficulty": "basic",
    "topic": "Phần mềm"
  },
  {
    "id": "M1Q083",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc?",
    "options": {
      "A": "Phần cứng",
      "B": "Màn hình cảm ứng",
      "C": "Hệ điều hành",
      "D": "CPU"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Hệ điều hành: phần mềm hệ thống quản lý phần cứng, phần mềm và cung cấp môi trường cho người dùng làm việc.",
    "difficulty": "basic",
    "topic": "Hệ điều hành"
  },
  {
    "id": "M1Q084",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu?",
    "options": {
      "A": "Tường lửa",
      "B": "Dữ liệu",
      "C": "CNTT",
      "D": "Phần mềm ứng dụng"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Phần mềm ứng dụng: phần mềm giúp người dùng thực hiện một công việc cụ thể như soạn thảo, tính toán hoặc trình chiếu.",
    "difficulty": "basic",
    "topic": "Phần mềm ứng dụng"
  },
  {
    "id": "M1Q085",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể?",
    "options": {
      "A": "HTTP",
      "B": "Loa",
      "C": "Màn hình",
      "D": "Trình điều khiển thiết bị"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Trình điều khiển thiết bị: phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng cụ thể.",
    "difficulty": "basic",
    "topic": "Trình điều khiển thiết bị"
  },
  {
    "id": "M1Q086",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm hỗ trợ bảo trì, bảo vệ hoặc tối ưu hoạt động của máy tính?",
    "options": {
      "A": "Router",
      "B": "1 GB",
      "C": "CNTT",
      "D": "Phần mềm tiện ích"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Phần mềm tiện ích: phần mềm hỗ trợ bảo trì, bảo vệ hoặc tối ưu hoạt động của máy tính.",
    "difficulty": "basic",
    "topic": "Phần mềm tiện ích"
  },
  {
    "id": "M1Q087",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản?",
    "options": {
      "A": "Internet",
      "B": "Phần cứng",
      "C": "Firmware",
      "D": "HTTPS"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Firmware: phần mềm được nhúng trong phần cứng để điều khiển thiết bị ở mức cơ bản.",
    "difficulty": "basic",
    "topic": "Firmware"
  },
  {
    "id": "M1Q088",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: đơn vị lưu trữ dữ liệu có tên và phần mở rộng trên thiết bị lưu trữ?",
    "options": {
      "A": "Phần mềm",
      "B": "Máy quét",
      "C": "Tệp tin",
      "D": "Phần cứng"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Tệp tin: đơn vị lưu trữ dữ liệu có tên và phần mở rộng trên thiết bị lưu trữ.",
    "difficulty": "basic",
    "topic": "Tệp tin"
  },
  {
    "id": "M1Q089",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con?",
    "options": {
      "A": "Dữ liệu",
      "B": "Thuật toán",
      "C": "Tệp tin",
      "D": "Thư mục"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Thư mục: nơi dùng để chứa, phân loại và quản lý các tệp tin hoặc thư mục con.",
    "difficulty": "basic",
    "topic": "Thư mục"
  },
  {
    "id": "M1Q090",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp?",
    "options": {
      "A": "Phần mở rộng tệp",
      "B": "Phần mềm",
      "C": "Địa chỉ IP",
      "D": "URL"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Phần mở rộng tệp: phần sau dấu chấm trong tên tệp, thường cho biết kiểu hoặc định dạng tệp.",
    "difficulty": "basic",
    "topic": "Phần mở rộng tệp"
  },
  {
    "id": "M1Q091",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý?",
    "options": {
      "A": "Ransomware",
      "B": "Dữ liệu",
      "C": "Intranet",
      "D": "DNS"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Dữ liệu: các ký hiệu, số liệu hoặc thông tin thô được đưa vào máy tính để xử lý.",
    "difficulty": "basic",
    "topic": "Dữ liệu"
  },
  {
    "id": "M1Q092",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng?",
    "options": {
      "A": "Hệ điều hành",
      "B": "Bit",
      "C": "Virus máy tính",
      "D": "Thông tin"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Thông tin: dữ liệu đã được xử lý, có ý nghĩa đối với người sử dụng.",
    "difficulty": "basic",
    "topic": "Thông tin"
  },
  {
    "id": "M1Q093",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc?",
    "options": {
      "A": "1 MB",
      "B": "Thuật toán",
      "C": "Virus máy tính",
      "D": "Mạng LAN"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Thuật toán: tập hợp các bước xác định để giải quyết một bài toán hoặc thực hiện một công việc.",
    "difficulty": "basic",
    "topic": "Thuật toán"
  },
  {
    "id": "M1Q094",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình?",
    "options": {
      "A": "HTTP",
      "B": "Mạng LAN",
      "C": "Switch",
      "D": "Dữ liệu"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Mạng LAN: mạng máy tính cục bộ trong phạm vi nhỏ như phòng học, cơ quan hoặc gia đình.",
    "difficulty": "basic",
    "topic": "Mạng LAN"
  },
  {
    "id": "M1Q095",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn?",
    "options": {
      "A": "Màn hình",
      "B": "Thư mục",
      "C": "Mạng WAN",
      "D": "HTTP"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Mạng WAN: mạng diện rộng kết nối các mạng ở phạm vi địa lý lớn.",
    "difficulty": "basic",
    "topic": "Mạng WAN"
  },
  {
    "id": "M1Q096",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi?",
    "options": {
      "A": "WLAN",
      "B": "HTTPS",
      "C": "HTTP",
      "D": "Mạng WAN"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là WLAN: mạng cục bộ không dây, thường sử dụng công nghệ Wi-Fi.",
    "difficulty": "basic",
    "topic": "WLAN"
  },
  {
    "id": "M1Q097",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới?",
    "options": {
      "A": "Trojan",
      "B": "Thư mục",
      "C": "Loa",
      "D": "Internet"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Internet: mạng máy tính toàn cầu kết nối nhiều mạng và thiết bị trên thế giới.",
    "difficulty": "basic",
    "topic": "Internet"
  },
  {
    "id": "M1Q098",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mạng nội bộ riêng của một tổ chức, thường dùng để chia sẻ thông tin trong tổ chức đó?",
    "options": {
      "A": "Máy in",
      "B": "Phần mềm ứng dụng",
      "C": "Internet",
      "D": "Intranet"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Intranet: mạng nội bộ riêng của một tổ chức, thường dùng để chia sẻ thông tin trong tổ chức đó.",
    "difficulty": "basic",
    "topic": "Intranet"
  },
  {
    "id": "M1Q099",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng?",
    "options": {
      "A": "Sao lưu dữ liệu",
      "B": "Mạng WAN",
      "C": "Địa chỉ IP",
      "D": "Phần mềm độc hại"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Địa chỉ IP: dãy số hoặc ký hiệu dùng để định danh thiết bị trên mạng.",
    "difficulty": "basic",
    "topic": "Địa chỉ IP"
  },
  {
    "id": "M1Q100",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tên dễ nhớ dùng để truy cập website thay cho địa chỉ IP?",
    "options": {
      "A": "Tên miền",
      "B": "DNS",
      "C": "Phần mềm ứng dụng",
      "D": "Thuật toán"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Tên miền: tên dễ nhớ dùng để truy cập website thay cho địa chỉ IP.",
    "difficulty": "basic",
    "topic": "Tên miền"
  },
  {
    "id": "M1Q101",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hệ thống phân giải tên miền thành địa chỉ IP tương ứng?",
    "options": {
      "A": "Máy in",
      "B": "Micro",
      "C": "DNS",
      "D": "CU"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là DNS: hệ thống phân giải tên miền thành địa chỉ IP tương ứng.",
    "difficulty": "basic",
    "topic": "DNS"
  },
  {
    "id": "M1Q102",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ xác định vị trí của tài nguyên trên Internet?",
    "options": {
      "A": "Mã hóa",
      "B": "Micro",
      "C": "Mạng WAN",
      "D": "URL"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là URL: địa chỉ xác định vị trí của tài nguyên trên Internet.",
    "difficulty": "basic",
    "topic": "URL"
  },
  {
    "id": "M1Q103",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web?",
    "options": {
      "A": "HTTP",
      "B": "Phần mềm độc hại",
      "C": "Phishing",
      "D": "Dữ liệu"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là HTTP: giao thức truyền tải siêu văn bản dùng để trao đổi dữ liệu web.",
    "difficulty": "basic",
    "topic": "HTTP"
  },
  {
    "id": "M1Q104",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn?",
    "options": {
      "A": "Wi-Fi",
      "B": "Phần mềm tiện ích",
      "C": "HTTPS",
      "D": "Phần mở rộng tệp"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là HTTPS: phiên bản HTTP có mã hóa, giúp truyền dữ liệu web an toàn hơn.",
    "difficulty": "basic",
    "topic": "HTTPS"
  },
  {
    "id": "M1Q105",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian?",
    "options": {
      "A": "Phần mềm ứng dụng",
      "B": "CU",
      "C": "Bluetooth",
      "D": "Băng thông"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Băng thông: khả năng truyền dữ liệu của đường truyền mạng trong một khoảng thời gian.",
    "difficulty": "basic",
    "topic": "Băng thông"
  },
  {
    "id": "M1Q106",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị định tuyến, kết nối các mạng khác nhau và chuyển tiếp dữ liệu giữa chúng?",
    "options": {
      "A": "Xác thực hai yếu tố",
      "B": "1 MB",
      "C": "Thư mục",
      "D": "Router"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Router: thiết bị định tuyến, kết nối các mạng khác nhau và chuyển tiếp dữ liệu giữa chúng.",
    "difficulty": "basic",
    "topic": "Router"
  },
  {
    "id": "M1Q107",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích?",
    "options": {
      "A": "Phishing",
      "B": "HTTPS",
      "C": "Switch",
      "D": "Tệp tin"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Switch: thiết bị kết nối nhiều thiết bị trong mạng LAN và chuyển dữ liệu đến đúng thiết bị đích.",
    "difficulty": "basic",
    "topic": "Switch"
  },
  {
    "id": "M1Q108",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng?",
    "options": {
      "A": "Trojan",
      "B": "Tường lửa",
      "C": "Điểm truy cập không dây",
      "D": "HTTP"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Điểm truy cập không dây: thiết bị cung cấp kết nối Wi-Fi cho các thiết bị trong mạng.",
    "difficulty": "basic",
    "topic": "Điểm truy cập không dây"
  },
  {
    "id": "M1Q109",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công nghệ kết nối không dây tầm ngắn giữa các thiết bị?",
    "options": {
      "A": "Loa",
      "B": "Trình điều khiển thiết bị",
      "C": "DNS",
      "D": "Bluetooth"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Bluetooth: công nghệ kết nối không dây tầm ngắn giữa các thiết bị.",
    "difficulty": "basic",
    "topic": "Bluetooth"
  },
  {
    "id": "M1Q110",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet?",
    "options": {
      "A": "Ransomware",
      "B": "Sao lưu dữ liệu",
      "C": "Wi-Fi",
      "D": "Trình điều khiển thiết bị"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Wi-Fi: công nghệ mạng không dây cho phép thiết bị kết nối vào mạng cục bộ hoặc Internet.",
    "difficulty": "basic",
    "topic": "Wi-Fi"
  },
  {
    "id": "M1Q111",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống?",
    "options": {
      "A": "Phần mềm độc hại",
      "B": "Máy quét",
      "C": "Virus máy tính",
      "D": "1 GB"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Phần mềm độc hại: chương trình được tạo ra nhằm gây hại, đánh cắp dữ liệu hoặc làm gián đoạn hệ thống.",
    "difficulty": "basic",
    "topic": "Phần mềm độc hại"
  },
  {
    "id": "M1Q112",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác?",
    "options": {
      "A": "Dữ liệu",
      "B": "HTTP",
      "C": "Virus máy tính",
      "D": "Chuột"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Virus máy tính: loại phần mềm độc hại có thể lây nhiễm vào tệp hoặc chương trình khác.",
    "difficulty": "basic",
    "topic": "Virus máy tính"
  },
  {
    "id": "M1Q113",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng?",
    "options": {
      "A": "Intranet",
      "B": "WLAN",
      "C": "Worm",
      "D": "DNS"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Worm: loại phần mềm độc hại có khả năng tự nhân bản và lây lan qua mạng.",
    "difficulty": "basic",
    "topic": "Worm"
  },
  {
    "id": "M1Q114",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng?",
    "options": {
      "A": "Tệp tin",
      "B": "Xác thực hai yếu tố",
      "C": "Điểm truy cập không dây",
      "D": "Trojan"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Trojan: phần mềm độc hại ngụy trang thành chương trình hợp pháp để đánh lừa người dùng.",
    "difficulty": "basic",
    "topic": "Trojan"
  },
  {
    "id": "M1Q115",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục?",
    "options": {
      "A": "HTTPS",
      "B": "DNS",
      "C": "1 KB",
      "D": "Ransomware"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Ransomware: phần mềm độc hại mã hóa dữ liệu và đòi tiền chuộc để khôi phục.",
    "difficulty": "basic",
    "topic": "Ransomware"
  },
  {
    "id": "M1Q116",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu?",
    "options": {
      "A": "Bluetooth",
      "B": "Phishing",
      "C": "Chuột",
      "D": "Virus máy tính"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Phishing: hình thức lừa đảo nhằm đánh cắp thông tin cá nhân, tài khoản hoặc mật khẩu.",
    "difficulty": "basic",
    "topic": "Phishing"
  },
  {
    "id": "M1Q117",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống?",
    "options": {
      "A": "Phần mềm ứng dụng",
      "B": "1 GB",
      "C": "Trojan",
      "D": "Tường lửa"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Tường lửa: cơ chế phần cứng hoặc phần mềm kiểm soát lưu lượng mạng để bảo vệ hệ thống.",
    "difficulty": "basic",
    "topic": "Tường lửa"
  },
  {
    "id": "M1Q118",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: việc tạo bản sao dữ liệu để có thể khôi phục khi mất mát hoặc hỏng hóc?",
    "options": {
      "A": "Wi-Fi",
      "B": "HTTPS",
      "C": "Sao lưu dữ liệu",
      "D": "Phishing"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Sao lưu dữ liệu: việc tạo bản sao dữ liệu để có thể khôi phục khi mất mát hoặc hỏng hóc.",
    "difficulty": "basic",
    "topic": "Sao lưu dữ liệu"
  },
  {
    "id": "M1Q119",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu?",
    "options": {
      "A": "Loa",
      "B": "Xác thực hai yếu tố",
      "C": "URL",
      "D": "Bit"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Xác thực hai yếu tố: phương thức bảo mật yêu cầu thêm một yếu tố xác minh ngoài mật khẩu.",
    "difficulty": "basic",
    "topic": "Xác thực hai yếu tố"
  },
  {
    "id": "M1Q120",
    "module": 1,
    "moduleName": "Hiểu biết về CNTT cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã?",
    "options": {
      "A": "Byte",
      "B": "Mã hóa",
      "C": "Màn hình cảm ứng",
      "D": "Địa chỉ IP"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Mã hóa: quá trình biến đổi dữ liệu thành dạng khó đọc nếu không có khóa giải mã.",
    "difficulty": "basic",
    "topic": "Mã hóa"
  },
  {
    "id": "M2Q001",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Desktop?",
    "options": {
      "A": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "B": "lệnh tắt máy tính đúng cách",
      "C": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt",
      "D": "lệnh nén tệp hoặc thư mục thành tệp .zip"
    },
    "correctAnswer": "C",
    "explanation": "Desktop là màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt.",
    "difficulty": "basic",
    "topic": "Desktop"
  },
  {
    "id": "M2Q002",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Start menu?",
    "options": {
      "A": "khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống",
      "B": "thao tác tắt và bật lại hệ thống để áp dụng thay đổi hoặc khắc phục lỗi",
      "C": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "D": "thanh tác vụ hiển thị ứng dụng đang mở, nút Start và một số biểu tượng hệ thống"
    },
    "correctAnswer": "A",
    "explanation": "Start menu là khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống.",
    "difficulty": "basic",
    "topic": "Start menu"
  },
  {
    "id": "M2Q003",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Taskbar?",
    "options": {
      "A": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "B": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "C": "thanh tác vụ hiển thị ứng dụng đang mở, nút Start và một số biểu tượng hệ thống",
      "D": "định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục"
    },
    "correctAnswer": "C",
    "explanation": "Taskbar là thanh tác vụ hiển thị ứng dụng đang mở, nút Start và một số biểu tượng hệ thống.",
    "difficulty": "basic",
    "topic": "Taskbar"
  },
  {
    "id": "M2Q004",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về File Explorer?",
    "options": {
      "A": "công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục",
      "B": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt",
      "C": "phím dùng để đổi tên tệp hoặc thư mục đang được chọn",
      "D": "thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu"
    },
    "correctAnswer": "A",
    "explanation": "File Explorer là công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục.",
    "difficulty": "basic",
    "topic": "File Explorer"
  },
  {
    "id": "M2Q005",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về This PC?",
    "options": {
      "A": "mục hiển thị các ổ đĩa, thư mục hệ thống và thiết bị lưu trữ trên máy tính",
      "B": "tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện",
      "C": "lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy",
      "D": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị"
    },
    "correctAnswer": "A",
    "explanation": "This PC là mục hiển thị các ổ đĩa, thư mục hệ thống và thiết bị lưu trữ trên máy tính.",
    "difficulty": "basic",
    "topic": "This PC"
  },
  {
    "id": "M2Q006",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Recycle Bin?",
    "options": {
      "A": "nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục",
      "B": "lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt",
      "C": "phần mềm gõ tiếng Việt phổ biến trên Windows",
      "D": "định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn"
    },
    "correctAnswer": "A",
    "explanation": "Recycle Bin là nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục.",
    "difficulty": "basic",
    "topic": "Recycle Bin"
  },
  {
    "id": "M2Q007",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Shortcut?",
    "options": {
      "A": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo",
      "B": "lối tắt giúp mở nhanh một tệp, thư mục hoặc chương trình",
      "C": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "D": "lệnh giải nén toàn bộ nội dung từ tệp nén .zip"
    },
    "correctAnswer": "B",
    "explanation": "Shortcut là lối tắt giúp mở nhanh một tệp, thư mục hoặc chương trình.",
    "difficulty": "basic",
    "topic": "Shortcut"
  },
  {
    "id": "M2Q008",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Biểu tượng?",
    "options": {
      "A": "hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt",
      "B": "nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục",
      "C": "lối tắt giúp mở nhanh một tệp, thư mục hoặc chương trình",
      "D": "công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục"
    },
    "correctAnswer": "A",
    "explanation": "Biểu tượng là hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt.",
    "difficulty": "basic",
    "topic": "Biểu tượng"
  },
  {
    "id": "M2Q009",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Cửa sổ chương trình?",
    "options": {
      "A": "khung làm việc của một ứng dụng đang mở trên hệ điều hành",
      "B": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "C": "định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint",
      "D": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở"
    },
    "correctAnswer": "A",
    "explanation": "Cửa sổ chương trình là khung làm việc của một ứng dụng đang mở trên hệ điều hành.",
    "difficulty": "basic",
    "topic": "Cửa sổ chương trình"
  },
  {
    "id": "M2Q010",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Thanh tiêu đề?",
    "options": {
      "A": "mục dùng để thêm, quản lý và thiết lập máy in hoặc máy quét",
      "B": "phần trên cùng của cửa sổ thường hiển thị tên chương trình hoặc tên tệp đang mở",
      "C": "chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật",
      "D": "nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục"
    },
    "correctAnswer": "B",
    "explanation": "Thanh tiêu đề là phần trên cùng của cửa sổ thường hiển thị tên chương trình hoặc tên tệp đang mở.",
    "difficulty": "basic",
    "topic": "Thanh tiêu đề"
  },
  {
    "id": "M2Q011",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Nút Minimize?",
    "options": {
      "A": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị",
      "B": "nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ",
      "C": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "D": "máy in được chọn tự động khi người dùng thực hiện lệnh in"
    },
    "correctAnswer": "B",
    "explanation": "Nút Minimize là nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ.",
    "difficulty": "basic",
    "topic": "Nút Minimize"
  },
  {
    "id": "M2Q012",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Nút Maximize?",
    "options": {
      "A": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị",
      "B": "tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn",
      "C": "nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình",
      "D": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows"
    },
    "correctAnswer": "C",
    "explanation": "Nút Maximize là nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình.",
    "difficulty": "basic",
    "topic": "Nút Maximize"
  },
  {
    "id": "M2Q013",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Nút Close?",
    "options": {
      "A": "nút dùng để đóng cửa sổ hoặc thoát chương trình",
      "B": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo",
      "C": "công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục",
      "D": "kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt"
    },
    "correctAnswer": "A",
    "explanation": "Nút Close là nút dùng để đóng cửa sổ hoặc thoát chương trình.",
    "difficulty": "basic",
    "topic": "Nút Close"
  },
  {
    "id": "M2Q014",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + C?",
    "options": {
      "A": "khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống",
      "B": "tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn",
      "C": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "D": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt"
    },
    "correctAnswer": "B",
    "explanation": "Ctrl + C là tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn.",
    "difficulty": "basic",
    "topic": "Ctrl + C"
  },
  {
    "id": "M2Q015",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + X?",
    "options": {
      "A": "định dạng tệp tài liệu thường được tạo bởi Microsoft Word",
      "B": "tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn",
      "C": "chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp",
      "D": "thao tác quét máy tính để phát hiện phần mềm độc hại"
    },
    "correctAnswer": "B",
    "explanation": "Ctrl + X là tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn.",
    "difficulty": "basic",
    "topic": "Ctrl + X"
  },
  {
    "id": "M2Q016",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + V?",
    "options": {
      "A": "tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt",
      "B": "lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt",
      "C": "vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác",
      "D": "tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn"
    },
    "correctAnswer": "A",
    "explanation": "Ctrl + V là tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt.",
    "difficulty": "basic",
    "topic": "Ctrl + V"
  },
  {
    "id": "M2Q017",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + Z?",
    "options": {
      "A": "tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện",
      "B": "định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn",
      "C": "kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt",
      "D": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo"
    },
    "correctAnswer": "A",
    "explanation": "Ctrl + Z là tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện.",
    "difficulty": "basic",
    "topic": "Ctrl + Z"
  },
  {
    "id": "M2Q018",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + A?",
    "options": {
      "A": "tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại",
      "B": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở",
      "C": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt",
      "D": "tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn"
    },
    "correctAnswer": "A",
    "explanation": "Ctrl + A là tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại.",
    "difficulty": "basic",
    "topic": "Ctrl + A"
  },
  {
    "id": "M2Q019",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ctrl + S?",
    "options": {
      "A": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "B": "phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin",
      "C": "tổ hợp phím dùng để lưu tệp đang làm việc",
      "D": "thao tác quét máy tính để phát hiện phần mềm độc hại"
    },
    "correctAnswer": "C",
    "explanation": "Ctrl + S là tổ hợp phím dùng để lưu tệp đang làm việc.",
    "difficulty": "basic",
    "topic": "Ctrl + S"
  },
  {
    "id": "M2Q020",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Alt + Tab?",
    "options": {
      "A": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở",
      "B": "khung làm việc của một ứng dụng đang mở trên hệ điều hành",
      "C": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "D": "nút dùng để đóng cửa sổ hoặc thoát chương trình"
    },
    "correctAnswer": "A",
    "explanation": "Alt + Tab là tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở.",
    "difficulty": "basic",
    "topic": "Alt + Tab"
  },
  {
    "id": "M2Q021",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về F2 khi chọn tệp?",
    "options": {
      "A": "lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác",
      "B": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở",
      "C": "phím dùng để đổi tên tệp hoặc thư mục đang được chọn",
      "D": "hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt"
    },
    "correctAnswer": "C",
    "explanation": "F2 khi chọn tệp là phím dùng để đổi tên tệp hoặc thư mục đang được chọn.",
    "difficulty": "basic",
    "topic": "F2 khi chọn tệp"
  },
  {
    "id": "M2Q022",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Delete?",
    "options": {
      "A": "phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin",
      "B": "tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện",
      "C": "định dạng tệp ảnh nén phổ biến",
      "D": "lệnh khởi động lại máy tính"
    },
    "correctAnswer": "A",
    "explanation": "Delete là phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin.",
    "difficulty": "basic",
    "topic": "Delete"
  },
  {
    "id": "M2Q023",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Shift + Delete?",
    "options": {
      "A": "phím dùng để đổi tên tệp hoặc thư mục đang được chọn",
      "B": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở",
      "C": "tổ hợp phím dùng để xóa vĩnh viễn đối tượng đang chọn, không đưa vào Recycle Bin",
      "D": "khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống"
    },
    "correctAnswer": "C",
    "explanation": "Shift + Delete là tổ hợp phím dùng để xóa vĩnh viễn đối tượng đang chọn, không đưa vào Recycle Bin.",
    "difficulty": "basic",
    "topic": "Shift + Delete"
  },
  {
    "id": "M2Q024",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Copy?",
    "options": {
      "A": "chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật",
      "B": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "C": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt",
      "D": "lệnh tạo bản sao của tệp, thư mục hoặc nội dung"
    },
    "correctAnswer": "D",
    "explanation": "Copy là lệnh tạo bản sao của tệp, thư mục hoặc nội dung.",
    "difficulty": "basic",
    "topic": "Copy"
  },
  {
    "id": "M2Q025",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Cut?",
    "options": {
      "A": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows",
      "B": "tổ hợp phím dùng để lưu tệp đang làm việc",
      "C": "tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện",
      "D": "lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác"
    },
    "correctAnswer": "D",
    "explanation": "Cut là lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác.",
    "difficulty": "basic",
    "topic": "Cut"
  },
  {
    "id": "M2Q026",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Paste?",
    "options": {
      "A": "máy in được chọn tự động khi người dùng thực hiện lệnh in",
      "B": "nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình",
      "C": "màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt",
      "D": "lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt"
    },
    "correctAnswer": "D",
    "explanation": "Paste là lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt.",
    "difficulty": "basic",
    "topic": "Paste"
  },
  {
    "id": "M2Q027",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Rename?",
    "options": {
      "A": "định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn",
      "B": "phím dùng để đổi tên tệp hoặc thư mục đang được chọn",
      "C": "lệnh đổi tên tệp hoặc thư mục",
      "D": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản"
    },
    "correctAnswer": "C",
    "explanation": "Rename là lệnh đổi tên tệp hoặc thư mục.",
    "difficulty": "basic",
    "topic": "Rename"
  },
  {
    "id": "M2Q028",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về New Folder?",
    "options": {
      "A": "phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin",
      "B": "tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn",
      "C": "lệnh tạo thư mục mới tại vị trí đang mở",
      "D": "phím dùng để đổi tên tệp hoặc thư mục đang được chọn"
    },
    "correctAnswer": "C",
    "explanation": "New Folder là lệnh tạo thư mục mới tại vị trí đang mở.",
    "difficulty": "basic",
    "topic": "New Folder"
  },
  {
    "id": "M2Q029",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Properties?",
    "options": {
      "A": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "B": "ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc",
      "C": "lệnh tạo thư mục mới tại vị trí đang mở",
      "D": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị"
    },
    "correctAnswer": "D",
    "explanation": "Properties là lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị.",
    "difficulty": "basic",
    "topic": "Properties"
  },
  {
    "id": "M2Q030",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Search trong File Explorer?",
    "options": {
      "A": "chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp",
      "B": "phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin",
      "C": "định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục",
      "D": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo"
    },
    "correctAnswer": "A",
    "explanation": "Search trong File Explorer là chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp.",
    "difficulty": "basic",
    "topic": "Search trong File Explorer"
  },
  {
    "id": "M2Q031",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Đường dẫn tệp?",
    "options": {
      "A": "chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh",
      "B": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "C": "định dạng tệp ảnh nén phổ biến",
      "D": "lệnh nén tệp hoặc thư mục thành tệp .zip"
    },
    "correctAnswer": "B",
    "explanation": "Đường dẫn tệp là vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống.",
    "difficulty": "basic",
    "topic": "Đường dẫn tệp"
  },
  {
    "id": "M2Q032",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ổ đĩa C:?",
    "options": {
      "A": "tổ hợp phím dùng để xóa vĩnh viễn đối tượng đang chọn, không đưa vào Recycle Bin",
      "B": "hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt",
      "C": "bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại",
      "D": "ổ đĩa thường chứa hệ điều hành và các chương trình cài đặt"
    },
    "correctAnswer": "D",
    "explanation": "Ổ đĩa C: là ổ đĩa thường chứa hệ điều hành và các chương trình cài đặt.",
    "difficulty": "basic",
    "topic": "Ổ đĩa C:"
  },
  {
    "id": "M2Q033",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Ổ đĩa D:?",
    "options": {
      "A": "nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ",
      "B": "ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc",
      "C": "bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại",
      "D": "định dạng tệp tài liệu thường được tạo bởi Microsoft Word"
    },
    "correctAnswer": "B",
    "explanation": "Ổ đĩa D: là ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc.",
    "difficulty": "basic",
    "topic": "Ổ đĩa D:"
  },
  {
    "id": "M2Q034",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Trong Sử dụng máy tính cơ bản: Nội dung nào đúng nhất về Tệp .docx?",
    "options": {
      "A": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows",
      "B": "định dạng tệp tài liệu thường được tạo bởi Microsoft Word",
      "C": "mục dùng để điều chỉnh ngày, giờ và múi giờ của máy tính",
      "D": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống"
    },
    "correctAnswer": "B",
    "explanation": "Tệp .docx là định dạng tệp tài liệu thường được tạo bởi Microsoft Word.",
    "difficulty": "basic",
    "topic": "Tệp .docx"
  },
  {
    "id": "M2Q035",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp .xlsx?",
    "options": {
      "A": "tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện",
      "B": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị",
      "C": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "D": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows"
    },
    "correctAnswer": "C",
    "explanation": "Tệp .xlsx là định dạng tệp bảng tính thường được tạo bởi Microsoft Excel.",
    "difficulty": "basic",
    "topic": "Tệp .xlsx"
  },
  {
    "id": "M2Q036",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp .pptx?",
    "options": {
      "A": "định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint",
      "B": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "C": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows",
      "D": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel"
    },
    "correctAnswer": "A",
    "explanation": "Tệp .pptx là định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint.",
    "difficulty": "basic",
    "topic": "Tệp .pptx"
  },
  {
    "id": "M2Q037",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp .pdf?",
    "options": {
      "A": "lệnh tắt máy tính đúng cách",
      "B": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị",
      "C": "tổ hợp phím dùng để lưu tệp đang làm việc",
      "D": "định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn"
    },
    "correctAnswer": "D",
    "explanation": "Tệp .pdf là định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn.",
    "difficulty": "basic",
    "topic": "Tệp .pdf"
  },
  {
    "id": "M2Q038",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp .jpg?",
    "options": {
      "A": "tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại",
      "B": "lệnh tạo bản sao của tệp, thư mục hoặc nội dung",
      "C": "định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn",
      "D": "định dạng tệp ảnh nén phổ biến"
    },
    "correctAnswer": "D",
    "explanation": "Tệp .jpg là định dạng tệp ảnh nén phổ biến.",
    "difficulty": "basic",
    "topic": "Tệp .jpg"
  },
  {
    "id": "M2Q039",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Tệp .zip?",
    "options": {
      "A": "thao tác quét máy tính để phát hiện phần mềm độc hại",
      "B": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "C": "định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục",
      "D": "kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt"
    },
    "correctAnswer": "C",
    "explanation": "Tệp .zip là định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục.",
    "difficulty": "basic",
    "topic": "Tệp .zip"
  },
  {
    "id": "M2Q040",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Extract All?",
    "options": {
      "A": "lệnh giải nén toàn bộ nội dung từ tệp nén .zip",
      "B": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "C": "lệnh tạo bản sao của tệp, thư mục hoặc nội dung",
      "D": "ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc"
    },
    "correctAnswer": "A",
    "explanation": "Extract All là lệnh giải nén toàn bộ nội dung từ tệp nén .zip.",
    "difficulty": "basic",
    "topic": "Extract All"
  },
  {
    "id": "M2Q041",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Compress to ZIP?",
    "options": {
      "A": "tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại",
      "B": "tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt",
      "C": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "D": "công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục"
    },
    "correctAnswer": "C",
    "explanation": "Compress to ZIP là lệnh nén tệp hoặc thư mục thành tệp .zip.",
    "difficulty": "basic",
    "topic": "Compress to ZIP"
  },
  {
    "id": "M2Q042",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Task Manager?",
    "options": {
      "A": "vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác",
      "B": "tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt",
      "C": "định dạng tệp bảng tính thường được tạo bởi Microsoft Excel",
      "D": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo"
    },
    "correctAnswer": "D",
    "explanation": "Task Manager là công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo.",
    "difficulty": "basic",
    "topic": "Task Manager"
  },
  {
    "id": "M2Q043",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Control Panel?",
    "options": {
      "A": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows",
      "B": "kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt",
      "C": "lệnh khởi động lại máy tính",
      "D": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống"
    },
    "correctAnswer": "A",
    "explanation": "Control Panel là khu vực thiết lập các cấu hình hệ thống truyền thống của Windows.",
    "difficulty": "basic",
    "topic": "Control Panel"
  },
  {
    "id": "M2Q044",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Settings?",
    "options": {
      "A": "phần mềm gõ tiếng Việt phổ biến trên Windows",
      "B": "lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt",
      "C": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "D": "chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp"
    },
    "correctAnswer": "C",
    "explanation": "Settings là ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản.",
    "difficulty": "basic",
    "topic": "Settings"
  },
  {
    "id": "M2Q045",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Printers & scanners?",
    "options": {
      "A": "lệnh tạo bản sao của tệp, thư mục hoặc nội dung",
      "B": "công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục",
      "C": "thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu",
      "D": "mục dùng để thêm, quản lý và thiết lập máy in hoặc máy quét"
    },
    "correctAnswer": "D",
    "explanation": "Printers & scanners là mục dùng để thêm, quản lý và thiết lập máy in hoặc máy quét.",
    "difficulty": "basic",
    "topic": "Printers & scanners"
  },
  {
    "id": "M2Q046",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Default printer?",
    "options": {
      "A": "lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy",
      "B": "nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ",
      "C": "lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị",
      "D": "máy in được chọn tự động khi người dùng thực hiện lệnh in"
    },
    "correctAnswer": "D",
    "explanation": "Default printer là máy in được chọn tự động khi người dùng thực hiện lệnh in.",
    "difficulty": "basic",
    "topic": "Default printer"
  },
  {
    "id": "M2Q047",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Date & time?",
    "options": {
      "A": "lệnh khởi động lại máy tính",
      "B": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "C": "mục dùng để điều chỉnh ngày, giờ và múi giờ của máy tính",
      "D": "lệnh tạo thư mục mới tại vị trí đang mở"
    },
    "correctAnswer": "C",
    "explanation": "Date & time là mục dùng để điều chỉnh ngày, giờ và múi giờ của máy tính.",
    "difficulty": "basic",
    "topic": "Date & time"
  },
  {
    "id": "M2Q048",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Region?",
    "options": {
      "A": "lệnh tắt máy tính đúng cách",
      "B": "chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật",
      "C": "thiết lập vùng ảnh hưởng đến định dạng ngày tháng, số và tiền tệ",
      "D": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows"
    },
    "correctAnswer": "C",
    "explanation": "Region là thiết lập vùng ảnh hưởng đến định dạng ngày tháng, số và tiền tệ.",
    "difficulty": "basic",
    "topic": "Region"
  },
  {
    "id": "M2Q049",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Language?",
    "options": {
      "A": "tổ hợp phím dùng để lưu tệp đang làm việc",
      "B": "lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác",
      "C": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "D": "thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu"
    },
    "correctAnswer": "D",
    "explanation": "Language là thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu.",
    "difficulty": "basic",
    "topic": "Language"
  },
  {
    "id": "M2Q050",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Unikey?",
    "options": {
      "A": "chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh",
      "B": "thao tác quét máy tính để phát hiện phần mềm độc hại",
      "C": "phần mềm gõ tiếng Việt phổ biến trên Windows",
      "D": "lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác"
    },
    "correctAnswer": "C",
    "explanation": "Unikey là phần mềm gõ tiếng Việt phổ biến trên Windows.",
    "difficulty": "basic",
    "topic": "Unikey"
  },
  {
    "id": "M2Q051",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Kiểu gõ Telex?",
    "options": {
      "A": "kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt",
      "B": "tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn",
      "C": "bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại",
      "D": "nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình"
    },
    "correctAnswer": "A",
    "explanation": "Kiểu gõ Telex là kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt.",
    "difficulty": "basic",
    "topic": "Kiểu gõ Telex"
  },
  {
    "id": "M2Q052",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Bảng mã Unicode?",
    "options": {
      "A": "vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống",
      "B": "khu vực thiết lập các cấu hình hệ thống truyền thống của Windows",
      "C": "bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại",
      "D": "tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn"
    },
    "correctAnswer": "C",
    "explanation": "Bảng mã Unicode là bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại.",
    "difficulty": "basic",
    "topic": "Bảng mã Unicode"
  },
  {
    "id": "M2Q053",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Khởi động lại máy?",
    "options": {
      "A": "định dạng tệp ảnh nén phổ biến",
      "B": "định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint",
      "C": "thao tác tắt và bật lại hệ thống để áp dụng thay đổi hoặc khắc phục lỗi",
      "D": "lệnh nén tệp hoặc thư mục thành tệp .zip"
    },
    "correctAnswer": "C",
    "explanation": "Khởi động lại máy là thao tác tắt và bật lại hệ thống để áp dụng thay đổi hoặc khắc phục lỗi.",
    "difficulty": "basic",
    "topic": "Khởi động lại máy"
  },
  {
    "id": "M2Q054",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Shut down?",
    "options": {
      "A": "lệnh tạo thư mục mới tại vị trí đang mở",
      "B": "lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy",
      "C": "thiết lập vùng ảnh hưởng đến định dạng ngày tháng, số và tiền tệ",
      "D": "lệnh tắt máy tính đúng cách"
    },
    "correctAnswer": "D",
    "explanation": "Shut down là lệnh tắt máy tính đúng cách.",
    "difficulty": "basic",
    "topic": "Shut down"
  },
  {
    "id": "M2Q055",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Sleep?",
    "options": {
      "A": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "B": "lệnh nén tệp hoặc thư mục thành tệp .zip",
      "C": "phần trên cùng của cửa sổ thường hiển thị tên chương trình hoặc tên tệp đang mở",
      "D": "chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh"
    },
    "correctAnswer": "D",
    "explanation": "Sleep là chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh.",
    "difficulty": "basic",
    "topic": "Sleep"
  },
  {
    "id": "M2Q056",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Restart?",
    "options": {
      "A": "thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu",
      "B": "lệnh khởi động lại máy tính",
      "C": "tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn",
      "D": "bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại"
    },
    "correctAnswer": "B",
    "explanation": "Restart là lệnh khởi động lại máy tính.",
    "difficulty": "basic",
    "topic": "Restart"
  },
  {
    "id": "M2Q057",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Windows Update?",
    "options": {
      "A": "lệnh tạo bản sao của tệp, thư mục hoặc nội dung",
      "B": "nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình",
      "C": "lệnh tắt máy tính đúng cách",
      "D": "chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật"
    },
    "correctAnswer": "D",
    "explanation": "Windows Update là chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật.",
    "difficulty": "basic",
    "topic": "Windows Update"
  },
  {
    "id": "M2Q058",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Antivirus scan?",
    "options": {
      "A": "phần mềm gõ tiếng Việt phổ biến trên Windows",
      "B": "ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản",
      "C": "thao tác quét máy tính để phát hiện phần mềm độc hại",
      "D": "lệnh khởi động lại máy tính"
    },
    "correctAnswer": "C",
    "explanation": "Antivirus scan là thao tác quét máy tính để phát hiện phần mềm độc hại.",
    "difficulty": "basic",
    "topic": "Antivirus scan"
  },
  {
    "id": "M2Q059",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Safely Remove Hardware?",
    "options": {
      "A": "tổ hợp phím dùng để lưu tệp đang làm việc",
      "B": "lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy",
      "C": "công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo",
      "D": "hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt"
    },
    "correctAnswer": "B",
    "explanation": "Safely Remove Hardware là lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy.",
    "difficulty": "basic",
    "topic": "Safely Remove Hardware"
  },
  {
    "id": "M2Q060",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Nội dung nào đúng nhất về Clipboard?",
    "options": {
      "A": "khung làm việc của một ứng dụng đang mở trên hệ điều hành",
      "B": "vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác",
      "C": "tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở",
      "D": "định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục"
    },
    "correctAnswer": "B",
    "explanation": "Clipboard là vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác.",
    "difficulty": "basic",
    "topic": "Clipboard"
  },
  {
    "id": "M2Q061",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt?",
    "options": {
      "A": "Cut",
      "B": "Task Manager",
      "C": "Desktop",
      "D": "Cửa sổ chương trình"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Desktop: màn hình nền của hệ điều hành, nơi hiển thị biểu tượng, thanh tác vụ và lối tắt.",
    "difficulty": "basic",
    "topic": "Desktop"
  },
  {
    "id": "M2Q062",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống?",
    "options": {
      "A": "Kiểu gõ Telex",
      "B": "Start menu",
      "C": "Ctrl + C",
      "D": "Compress to ZIP"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Start menu: khu vực trong Windows dùng để mở ứng dụng, tìm kiếm và truy cập các lệnh hệ thống.",
    "difficulty": "basic",
    "topic": "Start menu"
  },
  {
    "id": "M2Q063",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thanh tác vụ hiển thị ứng dụng đang mở, nút Start và một số biểu tượng hệ thống?",
    "options": {
      "A": "Kiểu gõ Telex",
      "B": "Ổ đĩa D:",
      "C": "Taskbar",
      "D": "Start menu"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Taskbar: thanh tác vụ hiển thị ứng dụng đang mở, nút Start và một số biểu tượng hệ thống.",
    "difficulty": "basic",
    "topic": "Taskbar"
  },
  {
    "id": "M2Q064",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục?",
    "options": {
      "A": "File Explorer",
      "B": "Sleep",
      "C": "Tệp .docx",
      "D": "Task Manager"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là File Explorer: công cụ trong Windows dùng để quản lý ổ đĩa, tệp tin và thư mục.",
    "difficulty": "basic",
    "topic": "File Explorer"
  },
  {
    "id": "M2Q065",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mục hiển thị các ổ đĩa, thư mục hệ thống và thiết bị lưu trữ trên máy tính?",
    "options": {
      "A": "New Folder",
      "B": "Control Panel",
      "C": "Tệp .xlsx",
      "D": "This PC"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là This PC: mục hiển thị các ổ đĩa, thư mục hệ thống và thiết bị lưu trữ trên máy tính.",
    "difficulty": "basic",
    "topic": "This PC"
  },
  {
    "id": "M2Q066",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục?",
    "options": {
      "A": "Kiểu gõ Telex",
      "B": "Recycle Bin",
      "C": "Ctrl + C",
      "D": "Đường dẫn tệp"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Recycle Bin: nơi chứa tạm thời các tệp và thư mục đã bị xóa để có thể khôi phục.",
    "difficulty": "basic",
    "topic": "Recycle Bin"
  },
  {
    "id": "M2Q067",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lối tắt giúp mở nhanh một tệp, thư mục hoặc chương trình?",
    "options": {
      "A": "Tệp .zip",
      "B": "Tệp .jpg",
      "C": "Tệp .pdf",
      "D": "Shortcut"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Shortcut: lối tắt giúp mở nhanh một tệp, thư mục hoặc chương trình.",
    "difficulty": "basic",
    "topic": "Shortcut"
  },
  {
    "id": "M2Q068",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt?",
    "options": {
      "A": "Paste",
      "B": "Biểu tượng",
      "C": "Tệp .pptx",
      "D": "Recycle Bin"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Biểu tượng: hình ảnh nhỏ đại diện cho tệp, thư mục, ứng dụng hoặc lối tắt.",
    "difficulty": "basic",
    "topic": "Biểu tượng"
  },
  {
    "id": "M2Q069",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khung làm việc của một ứng dụng đang mở trên hệ điều hành?",
    "options": {
      "A": "Unikey",
      "B": "Cửa sổ chương trình",
      "C": "Nút Minimize",
      "D": "Properties"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Cửa sổ chương trình: khung làm việc của một ứng dụng đang mở trên hệ điều hành.",
    "difficulty": "basic",
    "topic": "Cửa sổ chương trình"
  },
  {
    "id": "M2Q070",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần trên cùng của cửa sổ thường hiển thị tên chương trình hoặc tên tệp đang mở?",
    "options": {
      "A": "Antivirus scan",
      "B": "Thanh tiêu đề",
      "C": "Ổ đĩa C:",
      "D": "Tệp .jpg"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Thanh tiêu đề: phần trên cùng của cửa sổ thường hiển thị tên chương trình hoặc tên tệp đang mở.",
    "difficulty": "basic",
    "topic": "Thanh tiêu đề"
  },
  {
    "id": "M2Q071",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ?",
    "options": {
      "A": "Settings",
      "B": "Khởi động lại máy",
      "C": "Nút Minimize",
      "D": "Alt + Tab"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Nút Minimize: nút dùng để thu nhỏ cửa sổ xuống thanh tác vụ.",
    "difficulty": "basic",
    "topic": "Nút Minimize"
  },
  {
    "id": "M2Q072",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình?",
    "options": {
      "A": "Antivirus scan",
      "B": "Đường dẫn tệp",
      "C": "Nút Maximize",
      "D": "Tệp .jpg"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Nút Maximize: nút dùng để phóng to cửa sổ chiếm toàn bộ màn hình.",
    "difficulty": "basic",
    "topic": "Nút Maximize"
  },
  {
    "id": "M2Q073",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút dùng để đóng cửa sổ hoặc thoát chương trình?",
    "options": {
      "A": "Ctrl + C",
      "B": "File Explorer",
      "C": "Nút Close",
      "D": "Shift + Delete"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Nút Close: nút dùng để đóng cửa sổ hoặc thoát chương trình.",
    "difficulty": "basic",
    "topic": "Nút Close"
  },
  {
    "id": "M2Q074",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn?",
    "options": {
      "A": "Khởi động lại máy",
      "B": "Ctrl + Z",
      "C": "Ctrl + C",
      "D": "Alt + Tab"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Ctrl + C: tổ hợp phím dùng để sao chép đối tượng hoặc nội dung đang chọn.",
    "difficulty": "basic",
    "topic": "Ctrl + C"
  },
  {
    "id": "M2Q075",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn?",
    "options": {
      "A": "This PC",
      "B": "Ctrl + A",
      "C": "Nút Minimize",
      "D": "Ctrl + X"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Ctrl + X: tổ hợp phím dùng để cắt đối tượng hoặc nội dung đang chọn.",
    "difficulty": "basic",
    "topic": "Ctrl + X"
  },
  {
    "id": "M2Q076",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt?",
    "options": {
      "A": "Ổ đĩa D:",
      "B": "Biểu tượng",
      "C": "Ctrl + V",
      "D": "Desktop"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Ctrl + V: tổ hợp phím dùng để dán nội dung đã sao chép hoặc đã cắt.",
    "difficulty": "basic",
    "topic": "Ctrl + V"
  },
  {
    "id": "M2Q077",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện?",
    "options": {
      "A": "Ctrl + Z",
      "B": "Biểu tượng",
      "C": "Printers & scanners",
      "D": "Clipboard"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Ctrl + Z: tổ hợp phím dùng để hoàn tác thao tác vừa thực hiện.",
    "difficulty": "basic",
    "topic": "Ctrl + Z"
  },
  {
    "id": "M2Q078",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại?",
    "options": {
      "A": "Tệp .jpg",
      "B": "Ctrl + A",
      "C": "New Folder",
      "D": "Ctrl + C"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Ctrl + A: tổ hợp phím dùng để chọn toàn bộ nội dung hoặc toàn bộ tệp trong cửa sổ hiện tại.",
    "difficulty": "basic",
    "topic": "Ctrl + A"
  },
  {
    "id": "M2Q079",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để lưu tệp đang làm việc?",
    "options": {
      "A": "Đường dẫn tệp",
      "B": "Taskbar",
      "C": "Ctrl + S",
      "D": "Thanh tiêu đề"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Ctrl + S: tổ hợp phím dùng để lưu tệp đang làm việc.",
    "difficulty": "basic",
    "topic": "Ctrl + S"
  },
  {
    "id": "M2Q080",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở?",
    "options": {
      "A": "File Explorer",
      "B": "Ổ đĩa C:",
      "C": "Alt + Tab",
      "D": "Ctrl + Z"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Alt + Tab: tổ hợp phím dùng để chuyển nhanh giữa các cửa sổ hoặc ứng dụng đang mở.",
    "difficulty": "basic",
    "topic": "Alt + Tab"
  },
  {
    "id": "M2Q081",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phím dùng để đổi tên tệp hoặc thư mục đang được chọn?",
    "options": {
      "A": "Shut down",
      "B": "F2 khi chọn tệp",
      "C": "Task Manager",
      "D": "Default printer"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là F2 khi chọn tệp: phím dùng để đổi tên tệp hoặc thư mục đang được chọn.",
    "difficulty": "basic",
    "topic": "F2 khi chọn tệp"
  },
  {
    "id": "M2Q082",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin?",
    "options": {
      "A": "Shift + Delete",
      "B": "Windows Update",
      "C": "Start menu",
      "D": "Delete"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Delete: phím dùng để xóa đối tượng đang chọn, thường đưa vào Recycle Bin.",
    "difficulty": "basic",
    "topic": "Delete"
  },
  {
    "id": "M2Q083",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để xóa vĩnh viễn đối tượng đang chọn, không đưa vào Recycle Bin?",
    "options": {
      "A": "Shift + Delete",
      "B": "Settings",
      "C": "Default printer",
      "D": "Compress to ZIP"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Shift + Delete: tổ hợp phím dùng để xóa vĩnh viễn đối tượng đang chọn, không đưa vào Recycle Bin.",
    "difficulty": "basic",
    "topic": "Shift + Delete"
  },
  {
    "id": "M2Q084",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo bản sao của tệp, thư mục hoặc nội dung?",
    "options": {
      "A": "Ctrl + C",
      "B": "Start menu",
      "C": "Ổ đĩa C:",
      "D": "Copy"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Copy: lệnh tạo bản sao của tệp, thư mục hoặc nội dung.",
    "difficulty": "basic",
    "topic": "Copy"
  },
  {
    "id": "M2Q085",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác?",
    "options": {
      "A": "Cut",
      "B": "Task Manager",
      "C": "Settings",
      "D": "File Explorer"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Cut: lệnh di chuyển tệp, thư mục hoặc nội dung sang vị trí khác.",
    "difficulty": "basic",
    "topic": "Cut"
  },
  {
    "id": "M2Q086",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt?",
    "options": {
      "A": "Settings",
      "B": "Properties",
      "C": "Desktop",
      "D": "Paste"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Paste: lệnh dán tệp, thư mục hoặc nội dung đã sao chép hoặc cắt.",
    "difficulty": "basic",
    "topic": "Paste"
  },
  {
    "id": "M2Q087",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh đổi tên tệp hoặc thư mục?",
    "options": {
      "A": "Clipboard",
      "B": "Cửa sổ chương trình",
      "C": "Rename",
      "D": "File Explorer"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Rename: lệnh đổi tên tệp hoặc thư mục.",
    "difficulty": "basic",
    "topic": "Rename"
  },
  {
    "id": "M2Q088",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo thư mục mới tại vị trí đang mở?",
    "options": {
      "A": "Start menu",
      "B": "Language",
      "C": "New Folder",
      "D": "Tệp .docx"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là New Folder: lệnh tạo thư mục mới tại vị trí đang mở.",
    "difficulty": "basic",
    "topic": "New Folder"
  },
  {
    "id": "M2Q089",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị?",
    "options": {
      "A": "F2 khi chọn tệp",
      "B": "Properties",
      "C": "Taskbar",
      "D": "Tệp .docx"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Properties: lệnh xem thông tin chi tiết của tệp, thư mục hoặc thiết bị.",
    "difficulty": "basic",
    "topic": "Properties"
  },
  {
    "id": "M2Q090",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp?",
    "options": {
      "A": "Ctrl + V",
      "B": "Printers & scanners",
      "C": "Windows Update",
      "D": "Search trong File Explorer"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Search trong File Explorer: chức năng tìm kiếm tệp và thư mục theo tên hoặc nội dung phù hợp.",
    "difficulty": "basic",
    "topic": "Search trong File Explorer"
  },
  {
    "id": "M2Q091",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống?",
    "options": {
      "A": "New Folder",
      "B": "Restart",
      "C": "Nút Close",
      "D": "Đường dẫn tệp"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Đường dẫn tệp: vị trí đầy đủ chỉ nơi lưu trữ của tệp hoặc thư mục trong hệ thống.",
    "difficulty": "basic",
    "topic": "Đường dẫn tệp"
  },
  {
    "id": "M2Q092",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: ổ đĩa thường chứa hệ điều hành và các chương trình cài đặt?",
    "options": {
      "A": "Ổ đĩa C:",
      "B": "Tệp .pdf",
      "C": "Language",
      "D": "Nút Minimize"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Ổ đĩa C:: ổ đĩa thường chứa hệ điều hành và các chương trình cài đặt.",
    "difficulty": "basic",
    "topic": "Ổ đĩa C:"
  },
  {
    "id": "M2Q093",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc?",
    "options": {
      "A": "Ổ đĩa D:",
      "B": "Copy",
      "C": "Properties",
      "D": "Desktop"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Ổ đĩa D:: ổ đĩa thường dùng để lưu dữ liệu cá nhân hoặc dữ liệu làm việc.",
    "difficulty": "basic",
    "topic": "Ổ đĩa D:"
  },
  {
    "id": "M2Q094",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tệp tài liệu thường được tạo bởi Microsoft Word?",
    "options": {
      "A": "Cửa sổ chương trình",
      "B": "Region",
      "C": "Tệp .docx",
      "D": "Delete"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Tệp .docx: định dạng tệp tài liệu thường được tạo bởi Microsoft Word.",
    "difficulty": "basic",
    "topic": "Tệp .docx"
  },
  {
    "id": "M2Q095",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tệp bảng tính thường được tạo bởi Microsoft Excel?",
    "options": {
      "A": "Tệp .xlsx",
      "B": "Properties",
      "C": "Compress to ZIP",
      "D": "Date & time"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Tệp .xlsx: định dạng tệp bảng tính thường được tạo bởi Microsoft Excel.",
    "difficulty": "basic",
    "topic": "Tệp .xlsx"
  },
  {
    "id": "M2Q096",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint?",
    "options": {
      "A": "Tệp .pptx",
      "B": "Region",
      "C": "Properties",
      "D": "Extract All"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Tệp .pptx: định dạng tệp trình chiếu thường được tạo bởi Microsoft PowerPoint.",
    "difficulty": "basic",
    "topic": "Tệp .pptx"
  },
  {
    "id": "M2Q097",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn?",
    "options": {
      "A": "Safely Remove Hardware",
      "B": "Printers & scanners",
      "C": "Alt + Tab",
      "D": "Tệp .pdf"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Tệp .pdf: định dạng tài liệu cố định bố cục, thường dùng để chia sẻ và in ấn.",
    "difficulty": "basic",
    "topic": "Tệp .pdf"
  },
  {
    "id": "M2Q098",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tệp ảnh nén phổ biến?",
    "options": {
      "A": "Ctrl + C",
      "B": "Tệp .jpg",
      "C": "Ctrl + A",
      "D": "Restart"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Tệp .jpg: định dạng tệp ảnh nén phổ biến.",
    "difficulty": "basic",
    "topic": "Tệp .jpg"
  },
  {
    "id": "M2Q099",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục?",
    "options": {
      "A": "Printers & scanners",
      "B": "Tệp .zip",
      "C": "Khởi động lại máy",
      "D": "Tệp .pptx"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Tệp .zip: định dạng tệp nén dùng để gom và giảm dung lượng tệp hoặc thư mục.",
    "difficulty": "basic",
    "topic": "Tệp .zip"
  },
  {
    "id": "M2Q100",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh giải nén toàn bộ nội dung từ tệp nén .zip?",
    "options": {
      "A": "Tệp .pdf",
      "B": "Unikey",
      "C": "Antivirus scan",
      "D": "Extract All"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Extract All: lệnh giải nén toàn bộ nội dung từ tệp nén .zip.",
    "difficulty": "basic",
    "topic": "Extract All"
  },
  {
    "id": "M2Q101",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh nén tệp hoặc thư mục thành tệp .zip?",
    "options": {
      "A": "Start menu",
      "B": "Compress to ZIP",
      "C": "Rename",
      "D": "Bảng mã Unicode"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Compress to ZIP: lệnh nén tệp hoặc thư mục thành tệp .zip.",
    "difficulty": "basic",
    "topic": "Compress to ZIP"
  },
  {
    "id": "M2Q102",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo?",
    "options": {
      "A": "F2 khi chọn tệp",
      "B": "Task Manager",
      "C": "Copy",
      "D": "Ctrl + S"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Task Manager: công cụ quản lý chương trình đang chạy và có thể kết thúc ứng dụng bị treo.",
    "difficulty": "basic",
    "topic": "Task Manager"
  },
  {
    "id": "M2Q103",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khu vực thiết lập các cấu hình hệ thống truyền thống của Windows?",
    "options": {
      "A": "Settings",
      "B": "Nút Maximize",
      "C": "Control Panel",
      "D": "Tệp .pptx"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Control Panel: khu vực thiết lập các cấu hình hệ thống truyền thống của Windows.",
    "difficulty": "basic",
    "topic": "Control Panel"
  },
  {
    "id": "M2Q104",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản?",
    "options": {
      "A": "Shut down",
      "B": "Khởi động lại máy",
      "C": "Settings",
      "D": "Tệp .zip"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Settings: ứng dụng cài đặt hiện đại của Windows để điều chỉnh hệ thống, thiết bị và tài khoản.",
    "difficulty": "basic",
    "topic": "Settings"
  },
  {
    "id": "M2Q105",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mục dùng để thêm, quản lý và thiết lập máy in hoặc máy quét?",
    "options": {
      "A": "Taskbar",
      "B": "Shut down",
      "C": "Cut",
      "D": "Printers & scanners"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Printers & scanners: mục dùng để thêm, quản lý và thiết lập máy in hoặc máy quét.",
    "difficulty": "basic",
    "topic": "Printers & scanners"
  },
  {
    "id": "M2Q106",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: máy in được chọn tự động khi người dùng thực hiện lệnh in?",
    "options": {
      "A": "Default printer",
      "B": "Shift + Delete",
      "C": "Nút Minimize",
      "D": "Copy"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Default printer: máy in được chọn tự động khi người dùng thực hiện lệnh in.",
    "difficulty": "basic",
    "topic": "Default printer"
  },
  {
    "id": "M2Q107",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mục dùng để điều chỉnh ngày, giờ và múi giờ của máy tính?",
    "options": {
      "A": "Printers & scanners",
      "B": "Windows Update",
      "C": "Control Panel",
      "D": "Date & time"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Date & time: mục dùng để điều chỉnh ngày, giờ và múi giờ của máy tính.",
    "difficulty": "basic",
    "topic": "Date & time"
  },
  {
    "id": "M2Q108",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập vùng ảnh hưởng đến định dạng ngày tháng, số và tiền tệ?",
    "options": {
      "A": "Cut",
      "B": "Region",
      "C": "Shortcut",
      "D": "Khởi động lại máy"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Region: thiết lập vùng ảnh hưởng đến định dạng ngày tháng, số và tiền tệ.",
    "difficulty": "basic",
    "topic": "Region"
  },
  {
    "id": "M2Q109",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu?",
    "options": {
      "A": "Language",
      "B": "Đường dẫn tệp",
      "C": "Antivirus scan",
      "D": "Shift + Delete"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Language: thiết lập ngôn ngữ hiển thị và ngôn ngữ nhập liệu.",
    "difficulty": "basic",
    "topic": "Language"
  },
  {
    "id": "M2Q110",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm gõ tiếng Việt phổ biến trên Windows?",
    "options": {
      "A": "Rename",
      "B": "Region",
      "C": "Unikey",
      "D": "Ctrl + S"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Unikey: phần mềm gõ tiếng Việt phổ biến trên Windows.",
    "difficulty": "basic",
    "topic": "Unikey"
  },
  {
    "id": "M2Q111",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt?",
    "options": {
      "A": "Safely Remove Hardware",
      "B": "Kiểu gõ Telex",
      "C": "Shut down",
      "D": "Tệp .pptx"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Kiểu gõ Telex: kiểu gõ tiếng Việt dùng các chữ cái như s, f, r, x, j, w để tạo dấu và chữ đặc biệt.",
    "difficulty": "basic",
    "topic": "Kiểu gõ Telex"
  },
  {
    "id": "M2Q112",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại?",
    "options": {
      "A": "Ctrl + X",
      "B": "Cửa sổ chương trình",
      "C": "Bảng mã Unicode",
      "D": "Settings"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Bảng mã Unicode: bảng mã tiếng Việt phổ biến, tương thích tốt với văn bản hiện đại.",
    "difficulty": "basic",
    "topic": "Bảng mã Unicode"
  },
  {
    "id": "M2Q113",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thao tác tắt và bật lại hệ thống để áp dụng thay đổi hoặc khắc phục lỗi?",
    "options": {
      "A": "Date & time",
      "B": "Khởi động lại máy",
      "C": "Tệp .pdf",
      "D": "Printers & scanners"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Khởi động lại máy: thao tác tắt và bật lại hệ thống để áp dụng thay đổi hoặc khắc phục lỗi.",
    "difficulty": "basic",
    "topic": "Khởi động lại máy"
  },
  {
    "id": "M2Q114",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tắt máy tính đúng cách?",
    "options": {
      "A": "Ctrl + V",
      "B": "Shut down",
      "C": "Tệp .jpg",
      "D": "Sleep"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Shut down: lệnh tắt máy tính đúng cách.",
    "difficulty": "basic",
    "topic": "Shut down"
  },
  {
    "id": "M2Q115",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh?",
    "options": {
      "A": "Properties",
      "B": "Sleep",
      "C": "Date & time",
      "D": "Paste"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Sleep: chế độ ngủ giúp tiết kiệm điện và cho phép tiếp tục công việc nhanh.",
    "difficulty": "basic",
    "topic": "Sleep"
  },
  {
    "id": "M2Q116",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh khởi động lại máy tính?",
    "options": {
      "A": "Restart",
      "B": "Nút Maximize",
      "C": "F2 khi chọn tệp",
      "D": "Ổ đĩa C:"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Restart: lệnh khởi động lại máy tính.",
    "difficulty": "basic",
    "topic": "Restart"
  },
  {
    "id": "M2Q117",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật?",
    "options": {
      "A": "Unikey",
      "B": "Clipboard",
      "C": "Windows Update",
      "D": "Search trong File Explorer"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Windows Update: chức năng cập nhật hệ điều hành để bổ sung tính năng và vá lỗi bảo mật.",
    "difficulty": "basic",
    "topic": "Windows Update"
  },
  {
    "id": "M2Q118",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thao tác quét máy tính để phát hiện phần mềm độc hại?",
    "options": {
      "A": "Antivirus scan",
      "B": "Ctrl + A",
      "C": "Alt + Tab",
      "D": "Settings"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Antivirus scan: thao tác quét máy tính để phát hiện phần mềm độc hại.",
    "difficulty": "basic",
    "topic": "Antivirus scan"
  },
  {
    "id": "M2Q119",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy?",
    "options": {
      "A": "Biểu tượng",
      "B": "Date & time",
      "C": "Task Manager",
      "D": "Safely Remove Hardware"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Safely Remove Hardware: lệnh ngắt kết nối USB hoặc thiết bị rời an toàn trước khi rút khỏi máy.",
    "difficulty": "basic",
    "topic": "Safely Remove Hardware"
  },
  {
    "id": "M2Q120",
    "module": 2,
    "moduleName": "Sử dụng máy tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác?",
    "options": {
      "A": "Control Panel",
      "B": "Safely Remove Hardware",
      "C": "Clipboard",
      "D": "Compress to ZIP"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Clipboard: vùng nhớ tạm lưu nội dung đã sao chép hoặc cắt để dán sang nơi khác.",
    "difficulty": "basic",
    "topic": "Clipboard"
  },
  {
    "id": "M3Q001",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Microsoft Word?",
    "options": {
      "A": "khoảng cách giữa các dòng trong đoạn văn",
      "B": "thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn",
      "C": "phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu",
      "D": "phần chân trang lặp lại ở phía dưới mỗi trang"
    },
    "correctAnswer": "C",
    "explanation": "Microsoft Word là phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu.",
    "difficulty": "basic",
    "topic": "Microsoft Word"
  },
  {
    "id": "M3Q002",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Tệp .docx?",
    "options": {
      "A": "định dạng làm chữ đậm hơn",
      "B": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau",
      "C": "chú thích cuối trang dùng để giải thích hoặc dẫn nguồn",
      "D": "định dạng mặc định của tài liệu Word hiện đại"
    },
    "correctAnswer": "D",
    "explanation": "Tệp .docx là định dạng mặc định của tài liệu Word hiện đại.",
    "difficulty": "basic",
    "topic": "Tệp .docx"
  },
  {
    "id": "M3Q003",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Save?",
    "options": {
      "A": "lệnh gộp nhiều ô trong bảng thành một ô",
      "B": "lệnh căn văn bản về bên phải",
      "C": "lệnh lưu nội dung tài liệu hiện tại",
      "D": "chế độ theo dõi các chỉnh sửa trong tài liệu"
    },
    "correctAnswer": "C",
    "explanation": "Save là lệnh lưu nội dung tài liệu hiện tại.",
    "difficulty": "basic",
    "topic": "Save"
  },
  {
    "id": "M3Q004",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Save As?",
    "options": {
      "A": "vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột",
      "B": "kiểu tiêu đề giúp tạo cấu trúc cho tài liệu",
      "C": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác",
      "D": "lệnh căn văn bản về bên trái"
    },
    "correctAnswer": "C",
    "explanation": "Save As là lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác.",
    "difficulty": "basic",
    "topic": "Save As"
  },
  {
    "id": "M3Q005",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Print?",
    "options": {
      "A": "kiểu chữ dùng để hiển thị nội dung văn bản",
      "B": "lệnh in tài liệu ra giấy hoặc máy in ảo",
      "C": "lệnh ngắt trang để bắt đầu nội dung ở trang mới",
      "D": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau"
    },
    "correctAnswer": "B",
    "explanation": "Print là lệnh in tài liệu ra giấy hoặc máy in ảo.",
    "difficulty": "basic",
    "topic": "Print"
  },
  {
    "id": "M3Q006",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Print Preview?",
    "options": {
      "A": "lệnh gộp nhiều ô trong bảng thành một ô",
      "B": "chế độ xem trước bố cục tài liệu trước khi in",
      "C": "công cụ kiểm tra chính tả và ngữ pháp",
      "D": "chế độ theo dõi các chỉnh sửa trong tài liệu"
    },
    "correctAnswer": "B",
    "explanation": "Print Preview là chế độ xem trước bố cục tài liệu trước khi in.",
    "difficulty": "basic",
    "topic": "Print Preview"
  },
  {
    "id": "M3Q007",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Font?",
    "options": {
      "A": "đường viền dùng để kẻ khung cho bảng",
      "B": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác",
      "C": "kiểu chữ dùng để hiển thị nội dung văn bản",
      "D": "lệnh thay đổi màu chữ"
    },
    "correctAnswer": "C",
    "explanation": "Font là kiểu chữ dùng để hiển thị nội dung văn bản.",
    "difficulty": "basic",
    "topic": "Font"
  },
  {
    "id": "M3Q008",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Font Size?",
    "options": {
      "A": "thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn",
      "B": "cỡ chữ của nội dung văn bản",
      "C": "lệnh ngắt trang để bắt đầu nội dung ở trang mới",
      "D": "lệnh chia một ô trong bảng thành nhiều ô"
    },
    "correctAnswer": "B",
    "explanation": "Font Size là cỡ chữ của nội dung văn bản.",
    "difficulty": "basic",
    "topic": "Font Size"
  },
  {
    "id": "M3Q009",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Bold?",
    "options": {
      "A": "lệnh tạo danh sách đánh số thứ tự",
      "B": "định dạng làm chữ đậm hơn",
      "C": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau",
      "D": "tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung"
    },
    "correctAnswer": "B",
    "explanation": "Bold là định dạng làm chữ đậm hơn.",
    "difficulty": "basic",
    "topic": "Bold"
  },
  {
    "id": "M3Q010",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Italic?",
    "options": {
      "A": "lệnh tạo danh sách ký hiệu đầu dòng",
      "B": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "C": "lệnh in tài liệu ra giấy hoặc máy in ảo",
      "D": "định dạng làm chữ nghiêng"
    },
    "correctAnswer": "D",
    "explanation": "Italic là định dạng làm chữ nghiêng.",
    "difficulty": "basic",
    "topic": "Italic"
  },
  {
    "id": "M3Q011",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Underline?",
    "options": {
      "A": "định dạng gạch chân chữ",
      "B": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác",
      "C": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "D": "lệnh chia một ô trong bảng thành nhiều ô"
    },
    "correctAnswer": "A",
    "explanation": "Underline là định dạng gạch chân chữ.",
    "difficulty": "basic",
    "topic": "Underline"
  },
  {
    "id": "M3Q012",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Font Color?",
    "options": {
      "A": "định dạng làm chữ đậm hơn",
      "B": "tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung",
      "C": "lệnh thay đổi màu chữ",
      "D": "kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật"
    },
    "correctAnswer": "C",
    "explanation": "Font Color là lệnh thay đổi màu chữ.",
    "difficulty": "basic",
    "topic": "Font Color"
  },
  {
    "id": "M3Q013",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Highlight?",
    "options": {
      "A": "lệnh chèn hình ảnh vào tài liệu",
      "B": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác",
      "C": "khoảng cách trước hoặc sau đoạn văn",
      "D": "lệnh tô màu nền để nhấn mạnh một phần văn bản"
    },
    "correctAnswer": "D",
    "explanation": "Highlight là lệnh tô màu nền để nhấn mạnh một phần văn bản.",
    "difficulty": "basic",
    "topic": "Highlight"
  },
  {
    "id": "M3Q014",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Align Left?",
    "options": {
      "A": "khoảng cách giữa các dòng trong đoạn văn",
      "B": "lệnh căn văn bản về bên trái",
      "C": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "D": "kiểu chữ dùng để hiển thị nội dung văn bản"
    },
    "correctAnswer": "B",
    "explanation": "Align Left là lệnh căn văn bản về bên trái.",
    "difficulty": "basic",
    "topic": "Align Left"
  },
  {
    "id": "M3Q015",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Center?",
    "options": {
      "A": "phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu",
      "B": "lệnh căn văn bản vào giữa dòng",
      "C": "công cụ sao chép định dạng từ vùng này sang vùng khác",
      "D": "lệnh lưu nội dung tài liệu hiện tại"
    },
    "correctAnswer": "B",
    "explanation": "Center là lệnh căn văn bản vào giữa dòng.",
    "difficulty": "basic",
    "topic": "Center"
  },
  {
    "id": "M3Q016",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Align Right?",
    "options": {
      "A": "chú thích hoặc nhận xét gắn vào nội dung tài liệu",
      "B": "lệnh căn văn bản về bên phải",
      "C": "khoảng cách giữa các dòng trong đoạn văn",
      "D": "lệnh tạo danh sách ký hiệu đầu dòng"
    },
    "correctAnswer": "B",
    "explanation": "Align Right là lệnh căn văn bản về bên phải.",
    "difficulty": "basic",
    "topic": "Align Right"
  },
  {
    "id": "M3Q017",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Justify?",
    "options": {
      "A": "lệnh in tài liệu ra giấy hoặc máy in ảo",
      "B": "đường viền dùng để kẻ khung cho bảng",
      "C": "chú thích hoặc nhận xét gắn vào nội dung tài liệu",
      "D": "lệnh căn đều văn bản hai bên lề"
    },
    "correctAnswer": "D",
    "explanation": "Justify là lệnh căn đều văn bản hai bên lề.",
    "difficulty": "basic",
    "topic": "Justify"
  },
  {
    "id": "M3Q018",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Line Spacing?",
    "options": {
      "A": "chức năng xuất tài liệu Word sang định dạng PDF",
      "B": "khoảng cách giữa các dòng trong đoạn văn",
      "C": "lệnh chèn bảng vào tài liệu",
      "D": "lệnh chia một ô trong bảng thành nhiều ô"
    },
    "correctAnswer": "B",
    "explanation": "Line Spacing là khoảng cách giữa các dòng trong đoạn văn.",
    "difficulty": "basic",
    "topic": "Line Spacing"
  },
  {
    "id": "M3Q019",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Paragraph Spacing?",
    "options": {
      "A": "lệnh chèn hình ảnh vào tài liệu",
      "B": "thiết lập hướng giấy dọc hoặc ngang",
      "C": "khoảng cách trước hoặc sau đoạn văn",
      "D": "chức năng xuất tài liệu Word sang định dạng PDF"
    },
    "correctAnswer": "C",
    "explanation": "Paragraph Spacing là khoảng cách trước hoặc sau đoạn văn.",
    "difficulty": "basic",
    "topic": "Paragraph Spacing"
  },
  {
    "id": "M3Q020",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về First Line Indent?",
    "options": {
      "A": "thiết lập hướng giấy dọc hoặc ngang",
      "B": "định dạng gạch chân chữ",
      "C": "kiểu tiêu đề giúp tạo cấu trúc cho tài liệu",
      "D": "thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn"
    },
    "correctAnswer": "D",
    "explanation": "First Line Indent là thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn.",
    "difficulty": "basic",
    "topic": "First Line Indent"
  },
  {
    "id": "M3Q021",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Hanging Indent?",
    "options": {
      "A": "phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu",
      "B": "thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu",
      "C": "lệnh chèn bảng vào tài liệu",
      "D": "kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật"
    },
    "correctAnswer": "B",
    "explanation": "Hanging Indent là thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu.",
    "difficulty": "basic",
    "topic": "Hanging Indent"
  },
  {
    "id": "M3Q022",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Margins?",
    "options": {
      "A": "kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật",
      "B": "chú thích cuối trang dùng để giải thích hoặc dẫn nguồn",
      "C": "lệnh căn đều văn bản hai bên lề",
      "D": "thiết lập lề trên, dưới, trái và phải của trang"
    },
    "correctAnswer": "D",
    "explanation": "Margins là thiết lập lề trên, dưới, trái và phải của trang.",
    "difficulty": "basic",
    "topic": "Margins"
  },
  {
    "id": "M3Q023",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Orientation?",
    "options": {
      "A": "lệnh gộp nhiều ô trong bảng thành một ô",
      "B": "lệnh căn văn bản về bên phải",
      "C": "thiết lập hướng giấy dọc hoặc ngang",
      "D": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác"
    },
    "correctAnswer": "C",
    "explanation": "Orientation là thiết lập hướng giấy dọc hoặc ngang.",
    "difficulty": "basic",
    "topic": "Orientation"
  },
  {
    "id": "M3Q024",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Size A4?",
    "options": {
      "A": "lệnh chèn bảng vào tài liệu",
      "B": "chức năng đánh số trang cho tài liệu",
      "C": "khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập",
      "D": "lệnh gộp nhiều ô trong bảng thành một ô"
    },
    "correctAnswer": "C",
    "explanation": "Size A4 là khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập.",
    "difficulty": "basic",
    "topic": "Size A4"
  },
  {
    "id": "M3Q025",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Header?",
    "options": {
      "A": "phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu",
      "B": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "C": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "D": "lệnh tạo danh sách ký hiệu đầu dòng"
    },
    "correctAnswer": "C",
    "explanation": "Header là phần đầu trang lặp lại ở phía trên mỗi trang.",
    "difficulty": "basic",
    "topic": "Header"
  },
  {
    "id": "M3Q026",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Footer?",
    "options": {
      "A": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "B": "khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập",
      "C": "định dạng làm chữ đậm hơn",
      "D": "công cụ kiểm tra chính tả và ngữ pháp"
    },
    "correctAnswer": "A",
    "explanation": "Footer là phần chân trang lặp lại ở phía dưới mỗi trang.",
    "difficulty": "basic",
    "topic": "Footer"
  },
  {
    "id": "M3Q027",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Page Number?",
    "options": {
      "A": "thiết lập cách văn bản bao quanh hình ảnh hoặc đối tượng",
      "B": "chức năng đánh số trang cho tài liệu",
      "C": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "D": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau"
    },
    "correctAnswer": "B",
    "explanation": "Page Number là chức năng đánh số trang cho tài liệu.",
    "difficulty": "basic",
    "topic": "Page Number"
  },
  {
    "id": "M3Q028",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Page Break?",
    "options": {
      "A": "lệnh căn văn bản về bên phải",
      "B": "lệnh ngắt trang để bắt đầu nội dung ở trang mới",
      "C": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "D": "công cụ sao chép định dạng từ vùng này sang vùng khác"
    },
    "correctAnswer": "B",
    "explanation": "Page Break là lệnh ngắt trang để bắt đầu nội dung ở trang mới.",
    "difficulty": "basic",
    "topic": "Page Break"
  },
  {
    "id": "M3Q029",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Section Break?",
    "options": {
      "A": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau",
      "B": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "C": "đường viền dùng để kẻ khung cho bảng",
      "D": "lệnh chèn bảng vào tài liệu"
    },
    "correctAnswer": "A",
    "explanation": "Section Break là lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau.",
    "difficulty": "basic",
    "topic": "Section Break"
  },
  {
    "id": "M3Q030",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Columns?",
    "options": {
      "A": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "B": "chế độ xem trước bố cục tài liệu trước khi in",
      "C": "lệnh chia văn bản thành nhiều cột",
      "D": "phần chân trang lặp lại ở phía dưới mỗi trang"
    },
    "correctAnswer": "C",
    "explanation": "Columns là lệnh chia văn bản thành nhiều cột.",
    "difficulty": "basic",
    "topic": "Columns"
  },
  {
    "id": "M3Q031",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Drop Cap?",
    "options": {
      "A": "khoảng cách giữa các dòng trong đoạn văn",
      "B": "chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại",
      "C": "định dạng mặc định của tài liệu Word hiện đại",
      "D": "lệnh cắt bớt phần không cần thiết của hình ảnh"
    },
    "correctAnswer": "B",
    "explanation": "Drop Cap là chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại.",
    "difficulty": "basic",
    "topic": "Drop Cap"
  },
  {
    "id": "M3Q032",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Bullets?",
    "options": {
      "A": "lệnh chia văn bản thành nhiều cột",
      "B": "lệnh in tài liệu ra giấy hoặc máy in ảo",
      "C": "lệnh tạo danh sách ký hiệu đầu dòng",
      "D": "chức năng xuất tài liệu Word sang định dạng PDF"
    },
    "correctAnswer": "C",
    "explanation": "Bullets là lệnh tạo danh sách ký hiệu đầu dòng.",
    "difficulty": "basic",
    "topic": "Bullets"
  },
  {
    "id": "M3Q033",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Numbering?",
    "options": {
      "A": "lệnh tạo danh sách đánh số thứ tự",
      "B": "định dạng mặc định của tài liệu Word hiện đại",
      "C": "chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau",
      "D": "lệnh căn văn bản về bên phải"
    },
    "correctAnswer": "A",
    "explanation": "Numbering là lệnh tạo danh sách đánh số thứ tự.",
    "difficulty": "basic",
    "topic": "Numbering"
  },
  {
    "id": "M3Q034",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Multilevel List?",
    "options": {
      "A": "tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung",
      "B": "lệnh tạo danh sách nhiều cấp",
      "C": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "D": "chú thích hoặc nhận xét gắn vào nội dung tài liệu"
    },
    "correctAnswer": "B",
    "explanation": "Multilevel List là lệnh tạo danh sách nhiều cấp.",
    "difficulty": "basic",
    "topic": "Multilevel List"
  },
  {
    "id": "M3Q035",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Insert Table?",
    "options": {
      "A": "định dạng mặc định của tài liệu Word hiện đại",
      "B": "lệnh chèn bảng vào tài liệu",
      "C": "lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau",
      "D": "chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại"
    },
    "correctAnswer": "B",
    "explanation": "Insert Table là lệnh chèn bảng vào tài liệu.",
    "difficulty": "basic",
    "topic": "Insert Table"
  },
  {
    "id": "M3Q036",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Merge Cells?",
    "options": {
      "A": "các hình vẽ như đường thẳng, mũi tên, hình chữ nhật hoặc hình tròn",
      "B": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "C": "chế độ xem trước bố cục tài liệu trước khi in",
      "D": "lệnh gộp nhiều ô trong bảng thành một ô"
    },
    "correctAnswer": "D",
    "explanation": "Merge Cells là lệnh gộp nhiều ô trong bảng thành một ô.",
    "difficulty": "basic",
    "topic": "Merge Cells"
  },
  {
    "id": "M3Q037",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Split Cells?",
    "options": {
      "A": "khoảng cách giữa các dòng trong đoạn văn",
      "B": "lệnh tô màu nền cho ô bảng hoặc đoạn văn",
      "C": "định dạng gạch chân chữ",
      "D": "lệnh chia một ô trong bảng thành nhiều ô"
    },
    "correctAnswer": "D",
    "explanation": "Split Cells là lệnh chia một ô trong bảng thành nhiều ô.",
    "difficulty": "basic",
    "topic": "Split Cells"
  },
  {
    "id": "M3Q038",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Table Borders?",
    "options": {
      "A": "đường viền dùng để kẻ khung cho bảng",
      "B": "thước đo giúp căn lề, thụt dòng và điều chỉnh vị trí tab",
      "C": "chức năng xuất tài liệu Word sang định dạng PDF",
      "D": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác"
    },
    "correctAnswer": "A",
    "explanation": "Table Borders là đường viền dùng để kẻ khung cho bảng.",
    "difficulty": "basic",
    "topic": "Table Borders"
  },
  {
    "id": "M3Q039",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Shading?",
    "options": {
      "A": "lệnh tô màu nền cho ô bảng hoặc đoạn văn",
      "B": "chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại",
      "C": "định dạng gạch chân chữ",
      "D": "lệnh tạo danh sách ký hiệu đầu dòng"
    },
    "correctAnswer": "A",
    "explanation": "Shading là lệnh tô màu nền cho ô bảng hoặc đoạn văn.",
    "difficulty": "basic",
    "topic": "Shading"
  },
  {
    "id": "M3Q040",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Insert Pictures?",
    "options": {
      "A": "thiết lập hướng giấy dọc hoặc ngang",
      "B": "cỡ chữ của nội dung văn bản",
      "C": "lệnh chèn hình ảnh vào tài liệu",
      "D": "lệnh ngắt trang để bắt đầu nội dung ở trang mới"
    },
    "correctAnswer": "C",
    "explanation": "Insert Pictures là lệnh chèn hình ảnh vào tài liệu.",
    "difficulty": "basic",
    "topic": "Insert Pictures"
  },
  {
    "id": "M3Q041",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Wrap Text?",
    "options": {
      "A": "khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập",
      "B": "lệnh tạo danh sách nhiều cấp",
      "C": "thiết lập cách văn bản bao quanh hình ảnh hoặc đối tượng",
      "D": "lệnh gộp nhiều ô trong bảng thành một ô"
    },
    "correctAnswer": "C",
    "explanation": "Wrap Text là thiết lập cách văn bản bao quanh hình ảnh hoặc đối tượng.",
    "difficulty": "basic",
    "topic": "Wrap Text"
  },
  {
    "id": "M3Q042",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Crop?",
    "options": {
      "A": "lệnh căn đều văn bản hai bên lề",
      "B": "lệnh cắt bớt phần không cần thiết của hình ảnh",
      "C": "định dạng làm chữ nghiêng",
      "D": "lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác"
    },
    "correctAnswer": "B",
    "explanation": "Crop là lệnh cắt bớt phần không cần thiết của hình ảnh.",
    "difficulty": "basic",
    "topic": "Crop"
  },
  {
    "id": "M3Q043",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Shapes?",
    "options": {
      "A": "các hình vẽ như đường thẳng, mũi tên, hình chữ nhật hoặc hình tròn",
      "B": "khoảng cách trước hoặc sau đoạn văn",
      "C": "chế độ theo dõi các chỉnh sửa trong tài liệu",
      "D": "lệnh căn văn bản về bên trái"
    },
    "correctAnswer": "A",
    "explanation": "Shapes là các hình vẽ như đường thẳng, mũi tên, hình chữ nhật hoặc hình tròn.",
    "difficulty": "basic",
    "topic": "Shapes"
  },
  {
    "id": "M3Q044",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Text Box?",
    "options": {
      "A": "hộp văn bản có thể đặt ở vị trí linh hoạt trong trang",
      "B": "đường viền dùng để kẻ khung cho bảng",
      "C": "định dạng gạch chân chữ",
      "D": "lệnh chèn bảng vào tài liệu"
    },
    "correctAnswer": "A",
    "explanation": "Text Box là hộp văn bản có thể đặt ở vị trí linh hoạt trong trang.",
    "difficulty": "basic",
    "topic": "Text Box"
  },
  {
    "id": "M3Q045",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về WordArt?",
    "options": {
      "A": "chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau",
      "B": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "C": "lệnh cắt bớt phần không cần thiết của hình ảnh",
      "D": "kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật"
    },
    "correctAnswer": "D",
    "explanation": "WordArt là kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật.",
    "difficulty": "basic",
    "topic": "WordArt"
  },
  {
    "id": "M3Q046",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Find?",
    "options": {
      "A": "thiết lập lề trên, dưới, trái và phải của trang",
      "B": "lệnh tìm kiếm một từ hoặc cụm từ trong tài liệu",
      "C": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "D": "công cụ kiểm tra chính tả và ngữ pháp"
    },
    "correctAnswer": "B",
    "explanation": "Find là lệnh tìm kiếm một từ hoặc cụm từ trong tài liệu.",
    "difficulty": "basic",
    "topic": "Find"
  },
  {
    "id": "M3Q047",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Replace?",
    "options": {
      "A": "lệnh tô màu nền cho ô bảng hoặc đoạn văn",
      "B": "đường viền dùng để kẻ khung cho bảng",
      "C": "chế độ xem trước bố cục tài liệu trước khi in",
      "D": "lệnh thay thế từ hoặc cụm từ trong tài liệu"
    },
    "correctAnswer": "D",
    "explanation": "Replace là lệnh thay thế từ hoặc cụm từ trong tài liệu.",
    "difficulty": "basic",
    "topic": "Replace"
  },
  {
    "id": "M3Q048",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Spelling & Grammar?",
    "options": {
      "A": "cỡ chữ của nội dung văn bản",
      "B": "lệnh tạo danh sách đánh số thứ tự",
      "C": "lệnh căn đều văn bản hai bên lề",
      "D": "công cụ kiểm tra chính tả và ngữ pháp"
    },
    "correctAnswer": "D",
    "explanation": "Spelling & Grammar là công cụ kiểm tra chính tả và ngữ pháp.",
    "difficulty": "basic",
    "topic": "Spelling & Grammar"
  },
  {
    "id": "M3Q049",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Format Painter?",
    "options": {
      "A": "khoảng cách giữa các dòng trong đoạn văn",
      "B": "công cụ sao chép định dạng từ vùng này sang vùng khác",
      "C": "lệnh tạo danh sách đánh số thứ tự",
      "D": "công cụ kiểm tra chính tả và ngữ pháp"
    },
    "correctAnswer": "B",
    "explanation": "Format Painter là công cụ sao chép định dạng từ vùng này sang vùng khác.",
    "difficulty": "basic",
    "topic": "Format Painter"
  },
  {
    "id": "M3Q050",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Styles?",
    "options": {
      "A": "chế độ xem trước bố cục tài liệu trước khi in",
      "B": "tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung",
      "C": "công cụ sao chép định dạng từ vùng này sang vùng khác",
      "D": "kiểu tiêu đề giúp tạo cấu trúc cho tài liệu"
    },
    "correctAnswer": "B",
    "explanation": "Styles là tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung.",
    "difficulty": "basic",
    "topic": "Styles"
  },
  {
    "id": "M3Q051",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Heading?",
    "options": {
      "A": "thiết lập lề trên, dưới, trái và phải của trang",
      "B": "kiểu tiêu đề giúp tạo cấu trúc cho tài liệu",
      "C": "tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung",
      "D": "khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập"
    },
    "correctAnswer": "B",
    "explanation": "Heading là kiểu tiêu đề giúp tạo cấu trúc cho tài liệu.",
    "difficulty": "basic",
    "topic": "Heading"
  },
  {
    "id": "M3Q052",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Table of Contents?",
    "options": {
      "A": "chú thích cuối trang dùng để giải thích hoặc dẫn nguồn",
      "B": "lệnh thay thế từ hoặc cụm từ trong tài liệu",
      "C": "mục lục tự động được tạo dựa trên các kiểu tiêu đề",
      "D": "thiết lập hướng giấy dọc hoặc ngang"
    },
    "correctAnswer": "C",
    "explanation": "Table of Contents là mục lục tự động được tạo dựa trên các kiểu tiêu đề.",
    "difficulty": "basic",
    "topic": "Table of Contents"
  },
  {
    "id": "M3Q053",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Footnote?",
    "options": {
      "A": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "B": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "C": "lệnh tô màu nền để nhấn mạnh một phần văn bản",
      "D": "chú thích cuối trang dùng để giải thích hoặc dẫn nguồn"
    },
    "correctAnswer": "D",
    "explanation": "Footnote là chú thích cuối trang dùng để giải thích hoặc dẫn nguồn.",
    "difficulty": "basic",
    "topic": "Footnote"
  },
  {
    "id": "M3Q054",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Hyperlink?",
    "options": {
      "A": "công cụ sao chép định dạng từ vùng này sang vùng khác",
      "B": "lệnh in tài liệu ra giấy hoặc máy in ảo",
      "C": "liên kết đến website, tệp, email hoặc vị trí trong tài liệu",
      "D": "chú thích hoặc nhận xét gắn vào nội dung tài liệu"
    },
    "correctAnswer": "C",
    "explanation": "Hyperlink là liên kết đến website, tệp, email hoặc vị trí trong tài liệu.",
    "difficulty": "basic",
    "topic": "Hyperlink"
  },
  {
    "id": "M3Q055",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Mail Merge?",
    "options": {
      "A": "lệnh tô màu nền cho ô bảng hoặc đoạn văn",
      "B": "chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau",
      "C": "lệnh căn văn bản về bên trái",
      "D": "phần đầu trang lặp lại ở phía trên mỗi trang"
    },
    "correctAnswer": "B",
    "explanation": "Mail Merge là chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau.",
    "difficulty": "basic",
    "topic": "Mail Merge"
  },
  {
    "id": "M3Q056",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Track Changes?",
    "options": {
      "A": "thiết lập lề trên, dưới, trái và phải của trang",
      "B": "phần đầu trang lặp lại ở phía trên mỗi trang",
      "C": "thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu",
      "D": "chế độ theo dõi các chỉnh sửa trong tài liệu"
    },
    "correctAnswer": "D",
    "explanation": "Track Changes là chế độ theo dõi các chỉnh sửa trong tài liệu.",
    "difficulty": "basic",
    "topic": "Track Changes"
  },
  {
    "id": "M3Q057",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Comments?",
    "options": {
      "A": "lệnh căn văn bản về bên phải",
      "B": "khoảng cách giữa các dòng trong đoạn văn",
      "C": "liên kết đến website, tệp, email hoặc vị trí trong tài liệu",
      "D": "chú thích hoặc nhận xét gắn vào nội dung tài liệu"
    },
    "correctAnswer": "D",
    "explanation": "Comments là chú thích hoặc nhận xét gắn vào nội dung tài liệu.",
    "difficulty": "basic",
    "topic": "Comments"
  },
  {
    "id": "M3Q058",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Nội dung nào đúng nhất về Export PDF?",
    "options": {
      "A": "chức năng xuất tài liệu Word sang định dạng PDF",
      "B": "kiểu chữ dùng để hiển thị nội dung văn bản",
      "C": "chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại",
      "D": "vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột"
    },
    "correctAnswer": "A",
    "explanation": "Export PDF là chức năng xuất tài liệu Word sang định dạng PDF.",
    "difficulty": "basic",
    "topic": "Export PDF"
  },
  {
    "id": "M3Q059",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Ruler?",
    "options": {
      "A": "thước đo giúp căn lề, thụt dòng và điều chỉnh vị trí tab",
      "B": "lệnh thay thế từ hoặc cụm từ trong tài liệu",
      "C": "phần chân trang lặp lại ở phía dưới mỗi trang",
      "D": "lệnh căn đều văn bản hai bên lề"
    },
    "correctAnswer": "A",
    "explanation": "Ruler là thước đo giúp căn lề, thụt dòng và điều chỉnh vị trí tab.",
    "difficulty": "basic",
    "topic": "Ruler"
  },
  {
    "id": "M3Q060",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Nội dung nào đúng nhất về Tab Stop?",
    "options": {
      "A": "thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu",
      "B": "vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột",
      "C": "lệnh tô màu nền để nhấn mạnh một phần văn bản",
      "D": "kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật"
    },
    "correctAnswer": "B",
    "explanation": "Tab Stop là vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột.",
    "difficulty": "basic",
    "topic": "Tab Stop"
  },
  {
    "id": "M3Q061",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu?",
    "options": {
      "A": "Justify",
      "B": "Microsoft Word",
      "C": "Tab Stop",
      "D": "Footer"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Microsoft Word: phần mềm xử lý văn bản dùng để soạn thảo, định dạng và in tài liệu.",
    "difficulty": "basic",
    "topic": "Microsoft Word"
  },
  {
    "id": "M3Q062",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng mặc định của tài liệu Word hiện đại?",
    "options": {
      "A": "Text Box",
      "B": "Tệp .docx",
      "C": "Tab Stop",
      "D": "Font Color"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Tệp .docx: định dạng mặc định của tài liệu Word hiện đại.",
    "difficulty": "basic",
    "topic": "Tệp .docx"
  },
  {
    "id": "M3Q063",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh lưu nội dung tài liệu hiện tại?",
    "options": {
      "A": "Export PDF",
      "B": "Heading",
      "C": "Save",
      "D": "Ruler"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Save: lệnh lưu nội dung tài liệu hiện tại.",
    "difficulty": "basic",
    "topic": "Save"
  },
  {
    "id": "M3Q064",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác?",
    "options": {
      "A": "Save As",
      "B": "Crop",
      "C": "Font",
      "D": "Styles"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Save As: lệnh lưu tài liệu với tên mới, vị trí mới hoặc định dạng khác.",
    "difficulty": "basic",
    "topic": "Save As"
  },
  {
    "id": "M3Q065",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh in tài liệu ra giấy hoặc máy in ảo?",
    "options": {
      "A": "Heading",
      "B": "Bold",
      "C": "Print",
      "D": "Align Left"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Print: lệnh in tài liệu ra giấy hoặc máy in ảo.",
    "difficulty": "basic",
    "topic": "Print"
  },
  {
    "id": "M3Q066",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ xem trước bố cục tài liệu trước khi in?",
    "options": {
      "A": "Print Preview",
      "B": "Highlight",
      "C": "Mail Merge",
      "D": "Margins"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Print Preview: chế độ xem trước bố cục tài liệu trước khi in.",
    "difficulty": "basic",
    "topic": "Print Preview"
  },
  {
    "id": "M3Q067",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: kiểu chữ dùng để hiển thị nội dung văn bản?",
    "options": {
      "A": "Save As",
      "B": "Numbering",
      "C": "Track Changes",
      "D": "Font"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Font: kiểu chữ dùng để hiển thị nội dung văn bản.",
    "difficulty": "basic",
    "topic": "Font"
  },
  {
    "id": "M3Q068",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: cỡ chữ của nội dung văn bản?",
    "options": {
      "A": "Styles",
      "B": "Ruler",
      "C": "Font Size",
      "D": "Save As"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Font Size: cỡ chữ của nội dung văn bản.",
    "difficulty": "basic",
    "topic": "Font Size"
  },
  {
    "id": "M3Q069",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng làm chữ đậm hơn?",
    "options": {
      "A": "Bold",
      "B": "Header",
      "C": "Microsoft Word",
      "D": "Table of Contents"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Bold: định dạng làm chữ đậm hơn.",
    "difficulty": "basic",
    "topic": "Bold"
  },
  {
    "id": "M3Q070",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng làm chữ nghiêng?",
    "options": {
      "A": "Font Size",
      "B": "Section Break",
      "C": "Page Break",
      "D": "Italic"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Italic: định dạng làm chữ nghiêng.",
    "difficulty": "basic",
    "topic": "Italic"
  },
  {
    "id": "M3Q071",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng gạch chân chữ?",
    "options": {
      "A": "Underline",
      "B": "Align Right",
      "C": "Table Borders",
      "D": "Bullets"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Underline: định dạng gạch chân chữ.",
    "difficulty": "basic",
    "topic": "Underline"
  },
  {
    "id": "M3Q072",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh thay đổi màu chữ?",
    "options": {
      "A": "Table of Contents",
      "B": "Font",
      "C": "Font Color",
      "D": "Page Break"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Font Color: lệnh thay đổi màu chữ.",
    "difficulty": "basic",
    "topic": "Font Color"
  },
  {
    "id": "M3Q073",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tô màu nền để nhấn mạnh một phần văn bản?",
    "options": {
      "A": "Highlight",
      "B": "Replace",
      "C": "Save As",
      "D": "Find"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Highlight: lệnh tô màu nền để nhấn mạnh một phần văn bản.",
    "difficulty": "basic",
    "topic": "Highlight"
  },
  {
    "id": "M3Q074",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh căn văn bản về bên trái?",
    "options": {
      "A": "Comments",
      "B": "Align Left",
      "C": "Font Size",
      "D": "Table Borders"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Align Left: lệnh căn văn bản về bên trái.",
    "difficulty": "basic",
    "topic": "Align Left"
  },
  {
    "id": "M3Q075",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh căn văn bản vào giữa dòng?",
    "options": {
      "A": "Hanging Indent",
      "B": "Spelling & Grammar",
      "C": "Center",
      "D": "Page Number"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Center: lệnh căn văn bản vào giữa dòng.",
    "difficulty": "basic",
    "topic": "Center"
  },
  {
    "id": "M3Q076",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh căn văn bản về bên phải?",
    "options": {
      "A": "Replace",
      "B": "Crop",
      "C": "Align Right",
      "D": "Spelling & Grammar"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Align Right: lệnh căn văn bản về bên phải.",
    "difficulty": "basic",
    "topic": "Align Right"
  },
  {
    "id": "M3Q077",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh căn đều văn bản hai bên lề?",
    "options": {
      "A": "Track Changes",
      "B": "Columns",
      "C": "Bold",
      "D": "Justify"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Justify: lệnh căn đều văn bản hai bên lề.",
    "difficulty": "basic",
    "topic": "Justify"
  },
  {
    "id": "M3Q078",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khoảng cách giữa các dòng trong đoạn văn?",
    "options": {
      "A": "Microsoft Word",
      "B": "Bullets",
      "C": "Comments",
      "D": "Line Spacing"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Line Spacing: khoảng cách giữa các dòng trong đoạn văn.",
    "difficulty": "basic",
    "topic": "Line Spacing"
  },
  {
    "id": "M3Q079",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khoảng cách trước hoặc sau đoạn văn?",
    "options": {
      "A": "Section Break",
      "B": "Italic",
      "C": "Split Cells",
      "D": "Paragraph Spacing"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Paragraph Spacing: khoảng cách trước hoặc sau đoạn văn.",
    "difficulty": "basic",
    "topic": "Paragraph Spacing"
  },
  {
    "id": "M3Q080",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn?",
    "options": {
      "A": "Line Spacing",
      "B": "Spelling & Grammar",
      "C": "First Line Indent",
      "D": "Tệp .docx"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là First Line Indent: thiết lập thụt đầu dòng cho dòng đầu tiên của đoạn văn.",
    "difficulty": "basic",
    "topic": "First Line Indent"
  },
  {
    "id": "M3Q081",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu?",
    "options": {
      "A": "Multilevel List",
      "B": "Text Box",
      "C": "Bold",
      "D": "Hanging Indent"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Hanging Indent: thiết lập thụt lề treo, các dòng sau thụt vào so với dòng đầu.",
    "difficulty": "basic",
    "topic": "Hanging Indent"
  },
  {
    "id": "M3Q082",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập lề trên, dưới, trái và phải của trang?",
    "options": {
      "A": "Shading",
      "B": "Find",
      "C": "Margins",
      "D": "Font Color"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Margins: thiết lập lề trên, dưới, trái và phải của trang.",
    "difficulty": "basic",
    "topic": "Margins"
  },
  {
    "id": "M3Q083",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập hướng giấy dọc hoặc ngang?",
    "options": {
      "A": "Orientation",
      "B": "Bold",
      "C": "Text Box",
      "D": "Page Break"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Orientation: thiết lập hướng giấy dọc hoặc ngang.",
    "difficulty": "basic",
    "topic": "Orientation"
  },
  {
    "id": "M3Q084",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập?",
    "options": {
      "A": "Underline",
      "B": "Shapes",
      "C": "Size A4",
      "D": "Line Spacing"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Size A4: khổ giấy thông dụng thường dùng cho văn bản hành chính và học tập.",
    "difficulty": "basic",
    "topic": "Size A4"
  },
  {
    "id": "M3Q085",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần đầu trang lặp lại ở phía trên mỗi trang?",
    "options": {
      "A": "Export PDF",
      "B": "Table of Contents",
      "C": "Header",
      "D": "Page Number"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Header: phần đầu trang lặp lại ở phía trên mỗi trang.",
    "difficulty": "basic",
    "topic": "Header"
  },
  {
    "id": "M3Q086",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần chân trang lặp lại ở phía dưới mỗi trang?",
    "options": {
      "A": "Comments",
      "B": "Hyperlink",
      "C": "Bullets",
      "D": "Footer"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Footer: phần chân trang lặp lại ở phía dưới mỗi trang.",
    "difficulty": "basic",
    "topic": "Footer"
  },
  {
    "id": "M3Q087",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng đánh số trang cho tài liệu?",
    "options": {
      "A": "Center",
      "B": "Text Box",
      "C": "Ruler",
      "D": "Page Number"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Page Number: chức năng đánh số trang cho tài liệu.",
    "difficulty": "basic",
    "topic": "Page Number"
  },
  {
    "id": "M3Q088",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh ngắt trang để bắt đầu nội dung ở trang mới?",
    "options": {
      "A": "Page Break",
      "B": "First Line Indent",
      "C": "Align Right",
      "D": "WordArt"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Page Break: lệnh ngắt trang để bắt đầu nội dung ở trang mới.",
    "difficulty": "basic",
    "topic": "Page Break"
  },
  {
    "id": "M3Q089",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau?",
    "options": {
      "A": "Tab Stop",
      "B": "Merge Cells",
      "C": "Footnote",
      "D": "Section Break"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Section Break: lệnh chia tài liệu thành các phần có thể có định dạng trang khác nhau.",
    "difficulty": "basic",
    "topic": "Section Break"
  },
  {
    "id": "M3Q090",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chia văn bản thành nhiều cột?",
    "options": {
      "A": "Wrap Text",
      "B": "Insert Table",
      "C": "Columns",
      "D": "Insert Pictures"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Columns: lệnh chia văn bản thành nhiều cột.",
    "difficulty": "basic",
    "topic": "Columns"
  },
  {
    "id": "M3Q091",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại?",
    "options": {
      "A": "Justify",
      "B": "Highlight",
      "C": "Header",
      "D": "Drop Cap"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Drop Cap: chức năng tạo chữ cái đầu đoạn lớn hơn các chữ còn lại.",
    "difficulty": "basic",
    "topic": "Drop Cap"
  },
  {
    "id": "M3Q092",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo danh sách ký hiệu đầu dòng?",
    "options": {
      "A": "Section Break",
      "B": "Page Break",
      "C": "Bullets",
      "D": "Highlight"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Bullets: lệnh tạo danh sách ký hiệu đầu dòng.",
    "difficulty": "basic",
    "topic": "Bullets"
  },
  {
    "id": "M3Q093",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo danh sách đánh số thứ tự?",
    "options": {
      "A": "Header",
      "B": "Justify",
      "C": "Numbering",
      "D": "Split Cells"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Numbering: lệnh tạo danh sách đánh số thứ tự.",
    "difficulty": "basic",
    "topic": "Numbering"
  },
  {
    "id": "M3Q094",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo danh sách nhiều cấp?",
    "options": {
      "A": "Track Changes",
      "B": "Print Preview",
      "C": "Multilevel List",
      "D": "Insert Pictures"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Multilevel List: lệnh tạo danh sách nhiều cấp.",
    "difficulty": "basic",
    "topic": "Multilevel List"
  },
  {
    "id": "M3Q095",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn bảng vào tài liệu?",
    "options": {
      "A": "Margins",
      "B": "Page Break",
      "C": "Insert Table",
      "D": "Print"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Insert Table: lệnh chèn bảng vào tài liệu.",
    "difficulty": "basic",
    "topic": "Insert Table"
  },
  {
    "id": "M3Q096",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh gộp nhiều ô trong bảng thành một ô?",
    "options": {
      "A": "Merge Cells",
      "B": "Center",
      "C": "Crop",
      "D": "Text Box"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Merge Cells: lệnh gộp nhiều ô trong bảng thành một ô.",
    "difficulty": "basic",
    "topic": "Merge Cells"
  },
  {
    "id": "M3Q097",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chia một ô trong bảng thành nhiều ô?",
    "options": {
      "A": "Split Cells",
      "B": "Format Painter",
      "C": "Size A4",
      "D": "Bullets"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Split Cells: lệnh chia một ô trong bảng thành nhiều ô.",
    "difficulty": "basic",
    "topic": "Split Cells"
  },
  {
    "id": "M3Q098",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: đường viền dùng để kẻ khung cho bảng?",
    "options": {
      "A": "Table of Contents",
      "B": "Center",
      "C": "Table Borders",
      "D": "Bold"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Table Borders: đường viền dùng để kẻ khung cho bảng.",
    "difficulty": "basic",
    "topic": "Table Borders"
  },
  {
    "id": "M3Q099",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tô màu nền cho ô bảng hoặc đoạn văn?",
    "options": {
      "A": "Footnote",
      "B": "Shading",
      "C": "Center",
      "D": "Insert Pictures"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Shading: lệnh tô màu nền cho ô bảng hoặc đoạn văn.",
    "difficulty": "basic",
    "topic": "Shading"
  },
  {
    "id": "M3Q100",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn hình ảnh vào tài liệu?",
    "options": {
      "A": "Insert Pictures",
      "B": "Merge Cells",
      "C": "Save As",
      "D": "Spelling & Grammar"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Insert Pictures: lệnh chèn hình ảnh vào tài liệu.",
    "difficulty": "basic",
    "topic": "Insert Pictures"
  },
  {
    "id": "M3Q101",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập cách văn bản bao quanh hình ảnh hoặc đối tượng?",
    "options": {
      "A": "Styles",
      "B": "Insert Table",
      "C": "Wrap Text",
      "D": "WordArt"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Wrap Text: thiết lập cách văn bản bao quanh hình ảnh hoặc đối tượng.",
    "difficulty": "basic",
    "topic": "Wrap Text"
  },
  {
    "id": "M3Q102",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Trong Xử lý văn bản cơ bản: Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh cắt bớt phần không cần thiết của hình ảnh?",
    "options": {
      "A": "Crop",
      "B": "Wrap Text",
      "C": "Drop Cap",
      "D": "Hanging Indent"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Crop: lệnh cắt bớt phần không cần thiết của hình ảnh.",
    "difficulty": "basic",
    "topic": "Crop"
  },
  {
    "id": "M3Q103",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: các hình vẽ như đường thẳng, mũi tên, hình chữ nhật hoặc hình tròn?",
    "options": {
      "A": "Font Color",
      "B": "Format Painter",
      "C": "Tab Stop",
      "D": "Shapes"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Shapes: các hình vẽ như đường thẳng, mũi tên, hình chữ nhật hoặc hình tròn.",
    "difficulty": "basic",
    "topic": "Shapes"
  },
  {
    "id": "M3Q104",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hộp văn bản có thể đặt ở vị trí linh hoạt trong trang?",
    "options": {
      "A": "Size A4",
      "B": "Orientation",
      "C": "Text Box",
      "D": "Mail Merge"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Text Box: hộp văn bản có thể đặt ở vị trí linh hoạt trong trang.",
    "difficulty": "basic",
    "topic": "Text Box"
  },
  {
    "id": "M3Q105",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật?",
    "options": {
      "A": "Save",
      "B": "Ruler",
      "C": "Bold",
      "D": "WordArt"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là WordArt: kiểu chữ nghệ thuật dùng để tạo tiêu đề nổi bật.",
    "difficulty": "basic",
    "topic": "WordArt"
  },
  {
    "id": "M3Q106",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tìm kiếm một từ hoặc cụm từ trong tài liệu?",
    "options": {
      "A": "Export PDF",
      "B": "Page Number",
      "C": "Page Break",
      "D": "Find"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Find: lệnh tìm kiếm một từ hoặc cụm từ trong tài liệu.",
    "difficulty": "basic",
    "topic": "Find"
  },
  {
    "id": "M3Q107",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh thay thế từ hoặc cụm từ trong tài liệu?",
    "options": {
      "A": "Multilevel List",
      "B": "Underline",
      "C": "Replace",
      "D": "Find"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Replace: lệnh thay thế từ hoặc cụm từ trong tài liệu.",
    "difficulty": "basic",
    "topic": "Replace"
  },
  {
    "id": "M3Q108",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ kiểm tra chính tả và ngữ pháp?",
    "options": {
      "A": "Table Borders",
      "B": "Spelling & Grammar",
      "C": "Header",
      "D": "Comments"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Spelling & Grammar: công cụ kiểm tra chính tả và ngữ pháp.",
    "difficulty": "basic",
    "topic": "Spelling & Grammar"
  },
  {
    "id": "M3Q109",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ sao chép định dạng từ vùng này sang vùng khác?",
    "options": {
      "A": "WordArt",
      "B": "Format Painter",
      "C": "Tab Stop",
      "D": "Page Break"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Format Painter: công cụ sao chép định dạng từ vùng này sang vùng khác.",
    "difficulty": "basic",
    "topic": "Format Painter"
  },
  {
    "id": "M3Q110",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung?",
    "options": {
      "A": "Font Size",
      "B": "Styles",
      "C": "Wrap Text",
      "D": "Line Spacing"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Styles: tập hợp định dạng sẵn dùng cho tiêu đề, đoạn văn và nội dung.",
    "difficulty": "basic",
    "topic": "Styles"
  },
  {
    "id": "M3Q111",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: kiểu tiêu đề giúp tạo cấu trúc cho tài liệu?",
    "options": {
      "A": "Bullets",
      "B": "Text Box",
      "C": "Numbering",
      "D": "Heading"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Heading: kiểu tiêu đề giúp tạo cấu trúc cho tài liệu.",
    "difficulty": "basic",
    "topic": "Heading"
  },
  {
    "id": "M3Q112",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mục lục tự động được tạo dựa trên các kiểu tiêu đề?",
    "options": {
      "A": "Shading",
      "B": "Multilevel List",
      "C": "Table of Contents",
      "D": "Line Spacing"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Table of Contents: mục lục tự động được tạo dựa trên các kiểu tiêu đề.",
    "difficulty": "basic",
    "topic": "Table of Contents"
  },
  {
    "id": "M3Q113",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chú thích cuối trang dùng để giải thích hoặc dẫn nguồn?",
    "options": {
      "A": "Print",
      "B": "Save As",
      "C": "Footnote",
      "D": "Font Size"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Footnote: chú thích cuối trang dùng để giải thích hoặc dẫn nguồn.",
    "difficulty": "basic",
    "topic": "Footnote"
  },
  {
    "id": "M3Q114",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: liên kết đến website, tệp, email hoặc vị trí trong tài liệu?",
    "options": {
      "A": "Track Changes",
      "B": "Mail Merge",
      "C": "Shading",
      "D": "Hyperlink"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Hyperlink: liên kết đến website, tệp, email hoặc vị trí trong tài liệu.",
    "difficulty": "basic",
    "topic": "Hyperlink"
  },
  {
    "id": "M3Q115",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau?",
    "options": {
      "A": "Insert Table",
      "B": "Mail Merge",
      "C": "Line Spacing",
      "D": "WordArt"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Mail Merge: chức năng trộn thư để tạo nhiều văn bản có cấu trúc giống nhau nhưng dữ liệu khác nhau.",
    "difficulty": "basic",
    "topic": "Mail Merge"
  },
  {
    "id": "M3Q116",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ theo dõi các chỉnh sửa trong tài liệu?",
    "options": {
      "A": "Table Borders",
      "B": "Print",
      "C": "Track Changes",
      "D": "Line Spacing"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Track Changes: chế độ theo dõi các chỉnh sửa trong tài liệu.",
    "difficulty": "basic",
    "topic": "Track Changes"
  },
  {
    "id": "M3Q117",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chú thích hoặc nhận xét gắn vào nội dung tài liệu?",
    "options": {
      "A": "Orientation",
      "B": "Comments",
      "C": "Align Left",
      "D": "Track Changes"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Comments: chú thích hoặc nhận xét gắn vào nội dung tài liệu.",
    "difficulty": "basic",
    "topic": "Comments"
  },
  {
    "id": "M3Q118",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng xuất tài liệu Word sang định dạng PDF?",
    "options": {
      "A": "Section Break",
      "B": "Table of Contents",
      "C": "Page Break",
      "D": "Export PDF"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Export PDF: chức năng xuất tài liệu Word sang định dạng PDF.",
    "difficulty": "basic",
    "topic": "Export PDF"
  },
  {
    "id": "M3Q119",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thước đo giúp căn lề, thụt dòng và điều chỉnh vị trí tab?",
    "options": {
      "A": "Font Size",
      "B": "Ruler",
      "C": "Size A4",
      "D": "Export PDF"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Ruler: thước đo giúp căn lề, thụt dòng và điều chỉnh vị trí tab.",
    "difficulty": "basic",
    "topic": "Ruler"
  },
  {
    "id": "M3Q120",
    "module": 3,
    "moduleName": "Xử lý văn bản cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột?",
    "options": {
      "A": "Replace",
      "B": "Orientation",
      "C": "Table of Contents",
      "D": "Tab Stop"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Tab Stop: vị trí dừng của phím Tab dùng để căn chỉnh nội dung theo cột.",
    "difficulty": "basic",
    "topic": "Tab Stop"
  },
  {
    "id": "M4Q001",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Microsoft Excel?",
    "options": {
      "A": "hàm trả về ngày và giờ hiện tại của hệ thống",
      "B": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu",
      "C": "phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu",
      "D": "biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng"
    },
    "correctAnswer": "C",
    "explanation": "Microsoft Excel là phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu.",
    "difficulty": "basic",
    "topic": "Microsoft Excel"
  },
  {
    "id": "M4Q002",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Workbook?",
    "options": {
      "A": "biểu đồ dùng để trực quan hóa dữ liệu",
      "B": "tệp bảng tính Excel chứa một hoặc nhiều trang tính",
      "C": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "D": "lệnh gộp ô và căn giữa nội dung trong vùng đã chọn"
    },
    "correctAnswer": "B",
    "explanation": "Workbook là tệp bảng tính Excel chứa một hoặc nhiều trang tính.",
    "difficulty": "basic",
    "topic": "Workbook"
  },
  {
    "id": "M4Q003",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Worksheet?",
    "options": {
      "A": "biểu đồ dùng để trực quan hóa dữ liệu",
      "B": "hàm lấy một số ký tự từ giữa chuỗi văn bản",
      "C": "trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu",
      "D": "tệp bảng tính Excel chứa một hoặc nhiều trang tính"
    },
    "correctAnswer": "C",
    "explanation": "Worksheet là trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu.",
    "difficulty": "basic",
    "topic": "Worksheet"
  },
  {
    "id": "M4Q004",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Cell?",
    "options": {
      "A": "ô tính là giao điểm giữa một hàng và một cột",
      "B": "nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy",
      "C": "hàm nối các chuỗi văn bản lại với nhau",
      "D": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu"
    },
    "correctAnswer": "A",
    "explanation": "Cell là ô tính là giao điểm giữa một hàng và một cột.",
    "difficulty": "basic",
    "topic": "Cell"
  },
  {
    "id": "M4Q005",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Row?",
    "options": {
      "A": "hàm lấy năm từ một giá trị ngày tháng",
      "B": "lệnh tô màu nền cho ô",
      "C": "hàm làm tròn số đến số chữ số chỉ định",
      "D": "hàng trong Excel được đánh số 1, 2, 3 và tiếp tục tăng"
    },
    "correctAnswer": "D",
    "explanation": "Row là hàng trong Excel được đánh số 1, 2, 3 và tiếp tục tăng.",
    "difficulty": "basic",
    "topic": "Row"
  },
  {
    "id": "M4Q006",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Column?",
    "options": {
      "A": "biểu đồ dùng để trực quan hóa dữ liệu",
      "B": "cột trong Excel được ký hiệu bằng chữ cái A, B, C và tiếp tục",
      "C": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "D": "hàm lấy một số ký tự từ bên trái chuỗi văn bản"
    },
    "correctAnswer": "B",
    "explanation": "Column là cột trong Excel được ký hiệu bằng chữ cái A, B, C và tiếp tục.",
    "difficulty": "basic",
    "topic": "Column"
  },
  {
    "id": "M4Q007",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Cell Address?",
    "options": {
      "A": "địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột",
      "B": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức",
      "C": "địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác",
      "D": "địa chỉ ô được tạo bởi tên cột và số hàng, ví dụ A1"
    },
    "correctAnswer": "D",
    "explanation": "Cell Address là địa chỉ ô được tạo bởi tên cột và số hàng, ví dụ A1.",
    "difficulty": "basic",
    "topic": "Cell Address"
  },
  {
    "id": "M4Q008",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Range?",
    "options": {
      "A": "hàm lấy ngày trong tháng từ một giá trị ngày tháng",
      "B": "vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3",
      "C": "hàm lấy phần nguyên của một số bằng cách làm tròn xuống",
      "D": "cột trong Excel được ký hiệu bằng chữ cái A, B, C và tiếp tục"
    },
    "correctAnswer": "B",
    "explanation": "Range là vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3.",
    "difficulty": "basic",
    "topic": "Range"
  },
  {
    "id": "M4Q009",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Formula?",
    "options": {
      "A": "lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính",
      "B": "biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng",
      "C": "hàm tính tổng các giá trị số trong một vùng",
      "D": "hàm tạo giá trị ngày từ năm, tháng và ngày"
    },
    "correctAnswer": "B",
    "explanation": "Formula là biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng.",
    "difficulty": "basic",
    "topic": "Formula"
  },
  {
    "id": "M4Q010",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Function?",
    "options": {
      "A": "lệnh xuống dòng trong cùng một ô khi nội dung dài",
      "B": "hàm có sẵn trong Excel dùng để thực hiện phép tính hoặc xử lý dữ liệu",
      "C": "hàm lấy một số ký tự từ bên phải chuỗi văn bản",
      "D": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức"
    },
    "correctAnswer": "B",
    "explanation": "Function là hàm có sẵn trong Excel dùng để thực hiện phép tính hoặc xử lý dữ liệu.",
    "difficulty": "basic",
    "topic": "Function"
  },
  {
    "id": "M4Q011",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về SUM?",
    "options": {
      "A": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "B": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể",
      "C": "hàm tính tổng các giá trị số trong một vùng",
      "D": "hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai"
    },
    "correctAnswer": "C",
    "explanation": "SUM là hàm tính tổng các giá trị số trong một vùng.",
    "difficulty": "basic",
    "topic": "SUM"
  },
  {
    "id": "M4Q012",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về AVERAGE?",
    "options": {
      "A": "lệnh xuống dòng trong cùng một ô khi nội dung dài",
      "B": "hàm lấy một số ký tự từ bên trái chuỗi văn bản",
      "C": "hàm tính trung bình cộng các giá trị số",
      "D": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức"
    },
    "correctAnswer": "C",
    "explanation": "AVERAGE là hàm tính trung bình cộng các giá trị số.",
    "difficulty": "basic",
    "topic": "AVERAGE"
  },
  {
    "id": "M4Q013",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về MAX?",
    "options": {
      "A": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "B": "ô tính là giao điểm giữa một hàng và một cột",
      "C": "hàm tìm giá trị lớn nhất trong một vùng dữ liệu",
      "D": "hàm logic đảo ngược giá trị TRUE hoặc FALSE"
    },
    "correctAnswer": "C",
    "explanation": "MAX là hàm tìm giá trị lớn nhất trong một vùng dữ liệu.",
    "difficulty": "basic",
    "topic": "MAX"
  },
  {
    "id": "M4Q014",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về MIN?",
    "options": {
      "A": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể",
      "B": "hàm đếm các ô thỏa mãn một điều kiện",
      "C": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "D": "hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai"
    },
    "correctAnswer": "C",
    "explanation": "MIN là hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu.",
    "difficulty": "basic",
    "topic": "MIN"
  },
  {
    "id": "M4Q015",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về COUNT?",
    "options": {
      "A": "hàng trong Excel được đánh số 1, 2, 3 và tiếp tục tăng",
      "B": "hàm tính tổng các ô thỏa mãn một điều kiện",
      "C": "hàm tính tổng các giá trị số trong một vùng",
      "D": "hàm đếm các ô chứa dữ liệu kiểu số"
    },
    "correctAnswer": "D",
    "explanation": "COUNT là hàm đếm các ô chứa dữ liệu kiểu số.",
    "difficulty": "basic",
    "topic": "COUNT"
  },
  {
    "id": "M4Q016",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về COUNTA?",
    "options": {
      "A": "hàm lấy một số ký tự từ giữa chuỗi văn bản",
      "B": "vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3",
      "C": "hàm đếm các ô không rỗng",
      "D": "phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu"
    },
    "correctAnswer": "C",
    "explanation": "COUNTA là hàm đếm các ô không rỗng.",
    "difficulty": "basic",
    "topic": "COUNTA"
  },
  {
    "id": "M4Q017",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về COUNTIF?",
    "options": {
      "A": "hàm đếm các ô thỏa mãn một điều kiện",
      "B": "vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3",
      "C": "định dạng số theo kiểu tiền tệ",
      "D": "chức năng định dạng ô tự động theo điều kiện"
    },
    "correctAnswer": "A",
    "explanation": "COUNTIF là hàm đếm các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "COUNTIF"
  },
  {
    "id": "M4Q018",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về SUMIF?",
    "options": {
      "A": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức",
      "B": "hàm tính tổng các ô thỏa mãn một điều kiện",
      "C": "hàm lấy năm từ một giá trị ngày tháng",
      "D": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu"
    },
    "correctAnswer": "B",
    "explanation": "SUMIF là hàm tính tổng các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "SUMIF"
  },
  {
    "id": "M4Q019",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về AVERAGEIF?",
    "options": {
      "A": "hàm lấy một số ký tự từ bên trái chuỗi văn bản",
      "B": "trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu",
      "C": "hàm tính trung bình các ô thỏa mãn một điều kiện",
      "D": "hàm có sẵn trong Excel dùng để thực hiện phép tính hoặc xử lý dữ liệu"
    },
    "correctAnswer": "C",
    "explanation": "AVERAGEIF là hàm tính trung bình các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "AVERAGEIF"
  },
  {
    "id": "M4Q020",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về IF?",
    "options": {
      "A": "ô tính là giao điểm giữa một hàng và một cột",
      "B": "hàm lấy một số ký tự từ bên phải chuỗi văn bản",
      "C": "hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai",
      "D": "hàm đếm các ô thỏa mãn một điều kiện"
    },
    "correctAnswer": "C",
    "explanation": "IF là hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai.",
    "difficulty": "basic",
    "topic": "IF"
  },
  {
    "id": "M4Q021",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về AND?",
    "options": {
      "A": "biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian",
      "B": "hàm logic trả về TRUE khi tất cả điều kiện đều đúng",
      "C": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu",
      "D": "định dạng số theo kiểu phần trăm"
    },
    "correctAnswer": "B",
    "explanation": "AND là hàm logic trả về TRUE khi tất cả điều kiện đều đúng.",
    "difficulty": "basic",
    "topic": "AND"
  },
  {
    "id": "M4Q022",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về OR?",
    "options": {
      "A": "hàm logic đảo ngược giá trị TRUE hoặc FALSE",
      "B": "chế độ xem trước bảng tính trước khi in",
      "C": "tệp bảng tính Excel chứa một hoặc nhiều trang tính",
      "D": "hàm logic trả về TRUE khi có ít nhất một điều kiện đúng"
    },
    "correctAnswer": "D",
    "explanation": "OR là hàm logic trả về TRUE khi có ít nhất một điều kiện đúng.",
    "difficulty": "basic",
    "topic": "OR"
  },
  {
    "id": "M4Q023",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về NOT?",
    "options": {
      "A": "hàm logic đảo ngược giá trị TRUE hoặc FALSE",
      "B": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "C": "định dạng số theo kiểu phần trăm",
      "D": "lệnh gộp ô và căn giữa nội dung trong vùng đã chọn"
    },
    "correctAnswer": "A",
    "explanation": "NOT là hàm logic đảo ngược giá trị TRUE hoặc FALSE.",
    "difficulty": "basic",
    "topic": "NOT"
  },
  {
    "id": "M4Q024",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về TODAY?",
    "options": {
      "A": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "B": "tệp bảng tính Excel chứa một hoặc nhiều trang tính",
      "C": "hàm lấy một số ký tự từ bên phải chuỗi văn bản",
      "D": "hàm trả về ngày hiện tại của hệ thống"
    },
    "correctAnswer": "D",
    "explanation": "TODAY là hàm trả về ngày hiện tại của hệ thống.",
    "difficulty": "basic",
    "topic": "TODAY"
  },
  {
    "id": "M4Q025",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về NOW?",
    "options": {
      "A": "hàm trả về ngày và giờ hiện tại của hệ thống",
      "B": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu",
      "C": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "D": "ô tính là giao điểm giữa một hàng và một cột"
    },
    "correctAnswer": "A",
    "explanation": "NOW là hàm trả về ngày và giờ hiện tại của hệ thống.",
    "difficulty": "basic",
    "topic": "NOW"
  },
  {
    "id": "M4Q026",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về DAY?",
    "options": {
      "A": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "B": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "C": "phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu",
      "D": "hàm lấy ngày trong tháng từ một giá trị ngày tháng"
    },
    "correctAnswer": "D",
    "explanation": "DAY là hàm lấy ngày trong tháng từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "DAY"
  },
  {
    "id": "M4Q027",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về MONTH?",
    "options": {
      "A": "chức năng định dạng ô tự động theo điều kiện",
      "B": "biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng",
      "C": "hàm lấy tháng từ một giá trị ngày tháng",
      "D": "ô tính là giao điểm giữa một hàng và một cột"
    },
    "correctAnswer": "C",
    "explanation": "MONTH là hàm lấy tháng từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "MONTH"
  },
  {
    "id": "M4Q028",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về YEAR?",
    "options": {
      "A": "tệp bảng tính Excel chứa một hoặc nhiều trang tính",
      "B": "chức năng lọc dữ liệu theo điều kiện",
      "C": "hàm lấy năm từ một giá trị ngày tháng",
      "D": "hàm nối các chuỗi văn bản lại với nhau"
    },
    "correctAnswer": "C",
    "explanation": "YEAR là hàm lấy năm từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "YEAR"
  },
  {
    "id": "M4Q029",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về DATE?",
    "options": {
      "A": "hàm logic trả về TRUE khi tất cả điều kiện đều đúng",
      "B": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "C": "trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu",
      "D": "hàm nối các chuỗi văn bản lại với nhau"
    },
    "correctAnswer": "B",
    "explanation": "DATE là hàm tạo giá trị ngày từ năm, tháng và ngày.",
    "difficulty": "basic",
    "topic": "DATE"
  },
  {
    "id": "M4Q030",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về LEN?",
    "options": {
      "A": "hàm đếm các ô không rỗng",
      "B": "định dạng số theo kiểu tiền tệ",
      "C": "chế độ xem trước bảng tính trước khi in",
      "D": "hàm đếm số ký tự trong một chuỗi văn bản"
    },
    "correctAnswer": "D",
    "explanation": "LEN là hàm đếm số ký tự trong một chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "LEN"
  },
  {
    "id": "M4Q031",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về LEFT?",
    "options": {
      "A": "hàm lấy năm từ một giá trị ngày tháng",
      "B": "vùng dữ liệu được chọn để in",
      "C": "hàm tìm giá trị lớn nhất trong một vùng dữ liệu",
      "D": "hàm lấy một số ký tự từ bên trái chuỗi văn bản"
    },
    "correctAnswer": "D",
    "explanation": "LEFT là hàm lấy một số ký tự từ bên trái chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "LEFT"
  },
  {
    "id": "M4Q032",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về RIGHT?",
    "options": {
      "A": "hàm lấy một số ký tự từ bên phải chuỗi văn bản",
      "B": "địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác",
      "C": "chức năng lọc dữ liệu theo điều kiện",
      "D": "hàm tính tổng các giá trị số trong một vùng"
    },
    "correctAnswer": "A",
    "explanation": "RIGHT là hàm lấy một số ký tự từ bên phải chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "RIGHT"
  },
  {
    "id": "M4Q033",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về MID?",
    "options": {
      "A": "hàm lấy một số ký tự từ giữa chuỗi văn bản",
      "B": "hàm trả về ngày hiện tại của hệ thống",
      "C": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "D": "phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu"
    },
    "correctAnswer": "A",
    "explanation": "MID là hàm lấy một số ký tự từ giữa chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "MID"
  },
  {
    "id": "M4Q034",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về CONCAT?",
    "options": {
      "A": "biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng",
      "B": "lệnh sắp xếp dữ liệu giảm dần",
      "C": "hàm nối các chuỗi văn bản lại với nhau",
      "D": "hàm logic trả về TRUE khi có ít nhất một điều kiện đúng"
    },
    "correctAnswer": "C",
    "explanation": "CONCAT là hàm nối các chuỗi văn bản lại với nhau.",
    "difficulty": "basic",
    "topic": "CONCAT"
  },
  {
    "id": "M4Q035",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về ROUND?",
    "options": {
      "A": "hàm làm tròn số đến số chữ số chỉ định",
      "B": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "C": "lệnh gộp ô và căn giữa nội dung trong vùng đã chọn",
      "D": "lệnh sắp xếp dữ liệu tăng dần"
    },
    "correctAnswer": "A",
    "explanation": "ROUND là hàm làm tròn số đến số chữ số chỉ định.",
    "difficulty": "basic",
    "topic": "ROUND"
  },
  {
    "id": "M4Q036",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về INT?",
    "options": {
      "A": "hàm lấy phần nguyên của một số bằng cách làm tròn xuống",
      "B": "lệnh sắp xếp dữ liệu giảm dần",
      "C": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "D": "chức năng kéo chốt điền để sao chép công thức hoặc tạo chuỗi dữ liệu"
    },
    "correctAnswer": "A",
    "explanation": "INT là hàm lấy phần nguyên của một số bằng cách làm tròn xuống.",
    "difficulty": "basic",
    "topic": "INT"
  },
  {
    "id": "M4Q037",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Relative Reference?",
    "options": {
      "A": "chức năng giới hạn dữ liệu nhập vào ô theo quy tắc",
      "B": "định dạng số theo kiểu tiền tệ",
      "C": "hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai",
      "D": "địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác"
    },
    "correctAnswer": "D",
    "explanation": "Relative Reference là địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác.",
    "difficulty": "basic",
    "topic": "Relative Reference"
  },
  {
    "id": "M4Q038",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Absolute Reference?",
    "options": {
      "A": "hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu",
      "B": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức",
      "C": "hàm tính tổng các ô thỏa mãn một điều kiện",
      "D": "vùng dữ liệu được chọn để in"
    },
    "correctAnswer": "B",
    "explanation": "Absolute Reference là địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức.",
    "difficulty": "basic",
    "topic": "Absolute Reference"
  },
  {
    "id": "M4Q039",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Mixed Reference?",
    "options": {
      "A": "định dạng số theo kiểu tiền tệ",
      "B": "địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột",
      "C": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể",
      "D": "hàm lấy phần nguyên của một số bằng cách làm tròn xuống"
    },
    "correctAnswer": "B",
    "explanation": "Mixed Reference là địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột.",
    "difficulty": "basic",
    "topic": "Mixed Reference"
  },
  {
    "id": "M4Q040",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về AutoFill?",
    "options": {
      "A": "địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác",
      "B": "lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính",
      "C": "lệnh xuống dòng trong cùng một ô khi nội dung dài",
      "D": "chức năng kéo chốt điền để sao chép công thức hoặc tạo chuỗi dữ liệu"
    },
    "correctAnswer": "D",
    "explanation": "AutoFill là chức năng kéo chốt điền để sao chép công thức hoặc tạo chuỗi dữ liệu.",
    "difficulty": "basic",
    "topic": "AutoFill"
  },
  {
    "id": "M4Q041",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Merge & Center?",
    "options": {
      "A": "tệp bảng tính Excel chứa một hoặc nhiều trang tính",
      "B": "lệnh gộp ô và căn giữa nội dung trong vùng đã chọn",
      "C": "hàm lấy tháng từ một giá trị ngày tháng",
      "D": "biểu đồ cột phù hợp để so sánh giá trị giữa các nhóm"
    },
    "correctAnswer": "B",
    "explanation": "Merge & Center là lệnh gộp ô và căn giữa nội dung trong vùng đã chọn.",
    "difficulty": "basic",
    "topic": "Merge & Center"
  },
  {
    "id": "M4Q042",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Borders?",
    "options": {
      "A": "hàm logic trả về TRUE khi tất cả điều kiện đều đúng",
      "B": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu",
      "C": "hàm trả về ngày hiện tại của hệ thống",
      "D": "hàm tính trung bình các ô thỏa mãn một điều kiện"
    },
    "correctAnswer": "B",
    "explanation": "Borders là lệnh kẻ đường viền cho ô hoặc bảng dữ liệu.",
    "difficulty": "basic",
    "topic": "Borders"
  },
  {
    "id": "M4Q043",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Fill Color?",
    "options": {
      "A": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "B": "hàm tính trung bình cộng các giá trị số",
      "C": "lệnh tô màu nền cho ô",
      "D": "hàm lấy phần nguyên của một số bằng cách làm tròn xuống"
    },
    "correctAnswer": "C",
    "explanation": "Fill Color là lệnh tô màu nền cho ô.",
    "difficulty": "basic",
    "topic": "Fill Color"
  },
  {
    "id": "M4Q044",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Number Format?",
    "options": {
      "A": "biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian",
      "B": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể",
      "C": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng",
      "D": "địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột"
    },
    "correctAnswer": "C",
    "explanation": "Number Format là thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng.",
    "difficulty": "basic",
    "topic": "Number Format"
  },
  {
    "id": "M4Q045",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Currency Format?",
    "options": {
      "A": "trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu",
      "B": "biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian",
      "C": "hàm trả về ngày và giờ hiện tại của hệ thống",
      "D": "định dạng số theo kiểu tiền tệ"
    },
    "correctAnswer": "D",
    "explanation": "Currency Format là định dạng số theo kiểu tiền tệ.",
    "difficulty": "basic",
    "topic": "Currency Format"
  },
  {
    "id": "M4Q046",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Percent Style?",
    "options": {
      "A": "định dạng số theo kiểu phần trăm",
      "B": "hàm logic đảo ngược giá trị TRUE hoặc FALSE",
      "C": "hàm tính tổng các giá trị số trong một vùng",
      "D": "hàm trả về ngày hiện tại của hệ thống"
    },
    "correctAnswer": "A",
    "explanation": "Percent Style là định dạng số theo kiểu phần trăm.",
    "difficulty": "basic",
    "topic": "Percent Style"
  },
  {
    "id": "M4Q047",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Sort A to Z?",
    "options": {
      "A": "định dạng số theo kiểu tiền tệ",
      "B": "chế độ xem trước bảng tính trước khi in",
      "C": "lệnh tô màu nền cho ô",
      "D": "lệnh sắp xếp dữ liệu tăng dần"
    },
    "correctAnswer": "D",
    "explanation": "Sort A to Z là lệnh sắp xếp dữ liệu tăng dần.",
    "difficulty": "basic",
    "topic": "Sort A to Z"
  },
  {
    "id": "M4Q048",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Sort Z to A?",
    "options": {
      "A": "hàm trả về ngày và giờ hiện tại của hệ thống",
      "B": "lệnh sắp xếp dữ liệu giảm dần",
      "C": "địa chỉ ô được tạo bởi tên cột và số hàng, ví dụ A1",
      "D": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể"
    },
    "correctAnswer": "B",
    "explanation": "Sort Z to A là lệnh sắp xếp dữ liệu giảm dần.",
    "difficulty": "basic",
    "topic": "Sort Z to A"
  },
  {
    "id": "M4Q049",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Filter?",
    "options": {
      "A": "chức năng lọc dữ liệu theo điều kiện",
      "B": "hàm lấy một số ký tự từ bên trái chuỗi văn bản",
      "C": "lệnh xuống dòng trong cùng một ô khi nội dung dài",
      "D": "hàm logic đảo ngược giá trị TRUE hoặc FALSE"
    },
    "correctAnswer": "A",
    "explanation": "Filter là chức năng lọc dữ liệu theo điều kiện.",
    "difficulty": "basic",
    "topic": "Filter"
  },
  {
    "id": "M4Q050",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Freeze Panes?",
    "options": {
      "A": "hàm lấy tháng từ một giá trị ngày tháng",
      "B": "lệnh sắp xếp dữ liệu giảm dần",
      "C": "lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính",
      "D": "hàm tính trung bình các ô thỏa mãn một điều kiện"
    },
    "correctAnswer": "C",
    "explanation": "Freeze Panes là lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính.",
    "difficulty": "basic",
    "topic": "Freeze Panes"
  },
  {
    "id": "M4Q051",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Trong Sử dụng bảng tính cơ bản: Nội dung nào đúng nhất về Chart?",
    "options": {
      "A": "chức năng giới hạn dữ liệu nhập vào ô theo quy tắc",
      "B": "biểu đồ dùng để trực quan hóa dữ liệu",
      "C": "biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian",
      "D": "hàm lấy phần nguyên của một số bằng cách làm tròn xuống"
    },
    "correctAnswer": "B",
    "explanation": "Chart là biểu đồ dùng để trực quan hóa dữ liệu.",
    "difficulty": "basic",
    "topic": "Chart"
  },
  {
    "id": "M4Q052",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Column Chart?",
    "options": {
      "A": "hàm đếm các ô chứa dữ liệu kiểu số",
      "B": "biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng",
      "C": "biểu đồ cột phù hợp để so sánh giá trị giữa các nhóm",
      "D": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng"
    },
    "correctAnswer": "C",
    "explanation": "Column Chart là biểu đồ cột phù hợp để so sánh giá trị giữa các nhóm.",
    "difficulty": "basic",
    "topic": "Column Chart"
  },
  {
    "id": "M4Q053",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Pie Chart?",
    "options": {
      "A": "lệnh sắp xếp dữ liệu tăng dần",
      "B": "biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể",
      "C": "địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác",
      "D": "định dạng số theo kiểu tiền tệ"
    },
    "correctAnswer": "B",
    "explanation": "Pie Chart là biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể.",
    "difficulty": "basic",
    "topic": "Pie Chart"
  },
  {
    "id": "M4Q054",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Line Chart?",
    "options": {
      "A": "hàm đếm các ô không rỗng",
      "B": "biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian",
      "C": "địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức",
      "D": "nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy"
    },
    "correctAnswer": "B",
    "explanation": "Line Chart là biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian.",
    "difficulty": "basic",
    "topic": "Line Chart"
  },
  {
    "id": "M4Q055",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Page Layout?",
    "options": {
      "A": "hàm tạo giá trị ngày từ năm, tháng và ngày",
      "B": "nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy",
      "C": "lệnh sắp xếp dữ liệu tăng dần",
      "D": "hàm lấy ngày trong tháng từ một giá trị ngày tháng"
    },
    "correctAnswer": "B",
    "explanation": "Page Layout là nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy.",
    "difficulty": "basic",
    "topic": "Page Layout"
  },
  {
    "id": "M4Q056",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Print Area?",
    "options": {
      "A": "vùng dữ liệu được chọn để in",
      "B": "hàm tính trung bình cộng các giá trị số",
      "C": "hàm logic trả về TRUE khi tất cả điều kiện đều đúng",
      "D": "hàm lấy một số ký tự từ bên phải chuỗi văn bản"
    },
    "correctAnswer": "A",
    "explanation": "Print Area là vùng dữ liệu được chọn để in.",
    "difficulty": "basic",
    "topic": "Print Area"
  },
  {
    "id": "M4Q057",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Trong Sử dụng bảng tính cơ bản: Nội dung nào đúng nhất về Print Preview?",
    "options": {
      "A": "lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính",
      "B": "chức năng định dạng ô tự động theo điều kiện",
      "C": "chế độ xem trước bảng tính trước khi in",
      "D": "hàm đếm số ký tự trong một chuỗi văn bản"
    },
    "correctAnswer": "C",
    "explanation": "Print Preview là chế độ xem trước bảng tính trước khi in.",
    "difficulty": "basic",
    "topic": "Print Preview"
  },
  {
    "id": "M4Q058",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Trong Sử dụng bảng tính cơ bản: Nội dung nào đúng nhất về Wrap Text?",
    "options": {
      "A": "lệnh xuống dòng trong cùng một ô khi nội dung dài",
      "B": "hàm tính tổng các ô thỏa mãn một điều kiện",
      "C": "hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai",
      "D": "thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng"
    },
    "correctAnswer": "A",
    "explanation": "Wrap Text là lệnh xuống dòng trong cùng một ô khi nội dung dài.",
    "difficulty": "basic",
    "topic": "Wrap Text"
  },
  {
    "id": "M4Q059",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Data Validation?",
    "options": {
      "A": "vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3",
      "B": "lệnh sắp xếp dữ liệu tăng dần",
      "C": "lệnh kẻ đường viền cho ô hoặc bảng dữ liệu",
      "D": "chức năng giới hạn dữ liệu nhập vào ô theo quy tắc"
    },
    "correctAnswer": "D",
    "explanation": "Data Validation là chức năng giới hạn dữ liệu nhập vào ô theo quy tắc.",
    "difficulty": "basic",
    "topic": "Data Validation"
  },
  {
    "id": "M4Q060",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Nội dung nào đúng nhất về Conditional Formatting?",
    "options": {
      "A": "lệnh tô màu nền cho ô",
      "B": "chức năng giới hạn dữ liệu nhập vào ô theo quy tắc",
      "C": "chức năng định dạng ô tự động theo điều kiện",
      "D": "lệnh gộp ô và căn giữa nội dung trong vùng đã chọn"
    },
    "correctAnswer": "C",
    "explanation": "Conditional Formatting là chức năng định dạng ô tự động theo điều kiện.",
    "difficulty": "basic",
    "topic": "Conditional Formatting"
  },
  {
    "id": "M4Q061",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu?",
    "options": {
      "A": "Microsoft Excel",
      "B": "MIN",
      "C": "Chart",
      "D": "Number Format"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Microsoft Excel: phần mềm bảng tính dùng để nhập, tính toán, phân tích và trình bày dữ liệu.",
    "difficulty": "basic",
    "topic": "Microsoft Excel"
  },
  {
    "id": "M4Q062",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tệp bảng tính Excel chứa một hoặc nhiều trang tính?",
    "options": {
      "A": "Relative Reference",
      "B": "DATE",
      "C": "AVERAGEIF",
      "D": "Workbook"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Workbook: tệp bảng tính Excel chứa một hoặc nhiều trang tính.",
    "difficulty": "basic",
    "topic": "Workbook"
  },
  {
    "id": "M4Q063",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu?",
    "options": {
      "A": "Worksheet",
      "B": "Function",
      "C": "Workbook",
      "D": "Data Validation"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Worksheet: trang tính gồm các hàng, cột và ô dùng để nhập dữ liệu.",
    "difficulty": "basic",
    "topic": "Worksheet"
  },
  {
    "id": "M4Q064",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: ô tính là giao điểm giữa một hàng và một cột?",
    "options": {
      "A": "Cell Address",
      "B": "Column Chart",
      "C": "MIN",
      "D": "Cell"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Cell: ô tính là giao điểm giữa một hàng và một cột.",
    "difficulty": "basic",
    "topic": "Cell"
  },
  {
    "id": "M4Q065",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàng trong Excel được đánh số 1, 2, 3 và tiếp tục tăng?",
    "options": {
      "A": "Worksheet",
      "B": "MID",
      "C": "Range",
      "D": "Row"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Row: hàng trong Excel được đánh số 1, 2, 3 và tiếp tục tăng.",
    "difficulty": "basic",
    "topic": "Row"
  },
  {
    "id": "M4Q066",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: cột trong Excel được ký hiệu bằng chữ cái A, B, C và tiếp tục?",
    "options": {
      "A": "Column",
      "B": "CONCAT",
      "C": "MONTH",
      "D": "Function"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Column: cột trong Excel được ký hiệu bằng chữ cái A, B, C và tiếp tục.",
    "difficulty": "basic",
    "topic": "Column"
  },
  {
    "id": "M4Q067",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ ô được tạo bởi tên cột và số hàng, ví dụ A1?",
    "options": {
      "A": "Cell Address",
      "B": "Formula",
      "C": "OR",
      "D": "Column"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Cell Address: địa chỉ ô được tạo bởi tên cột và số hàng, ví dụ A1.",
    "difficulty": "basic",
    "topic": "Cell Address"
  },
  {
    "id": "M4Q068",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3?",
    "options": {
      "A": "CONCAT",
      "B": "Percent Style",
      "C": "COUNTIF",
      "D": "Range"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Range: vùng ô gồm một hoặc nhiều ô, ví dụ A1:C3.",
    "difficulty": "basic",
    "topic": "Range"
  },
  {
    "id": "M4Q069",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng?",
    "options": {
      "A": "TODAY",
      "B": "Formula",
      "C": "INT",
      "D": "Range"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Formula: biểu thức tính toán trong Excel, thường bắt đầu bằng dấu bằng.",
    "difficulty": "basic",
    "topic": "Formula"
  },
  {
    "id": "M4Q070",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm có sẵn trong Excel dùng để thực hiện phép tính hoặc xử lý dữ liệu?",
    "options": {
      "A": "Sort Z to A",
      "B": "Workbook",
      "C": "Function",
      "D": "Row"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Function: hàm có sẵn trong Excel dùng để thực hiện phép tính hoặc xử lý dữ liệu.",
    "difficulty": "basic",
    "topic": "Function"
  },
  {
    "id": "M4Q071",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tính tổng các giá trị số trong một vùng?",
    "options": {
      "A": "SUM",
      "B": "Currency Format",
      "C": "Column",
      "D": "COUNTA"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là SUM: hàm tính tổng các giá trị số trong một vùng.",
    "difficulty": "basic",
    "topic": "SUM"
  },
  {
    "id": "M4Q072",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tính trung bình cộng các giá trị số?",
    "options": {
      "A": "TODAY",
      "B": "AVERAGE",
      "C": "Chart",
      "D": "Wrap Text"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là AVERAGE: hàm tính trung bình cộng các giá trị số.",
    "difficulty": "basic",
    "topic": "AVERAGE"
  },
  {
    "id": "M4Q073",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tìm giá trị lớn nhất trong một vùng dữ liệu?",
    "options": {
      "A": "MAX",
      "B": "COUNTIF",
      "C": "Pie Chart",
      "D": "TODAY"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là MAX: hàm tìm giá trị lớn nhất trong một vùng dữ liệu.",
    "difficulty": "basic",
    "topic": "MAX"
  },
  {
    "id": "M4Q074",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu?",
    "options": {
      "A": "DAY",
      "B": "Data Validation",
      "C": "MIN",
      "D": "AutoFill"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là MIN: hàm tìm giá trị nhỏ nhất trong một vùng dữ liệu.",
    "difficulty": "basic",
    "topic": "MIN"
  },
  {
    "id": "M4Q075",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm đếm các ô chứa dữ liệu kiểu số?",
    "options": {
      "A": "COUNT",
      "B": "MAX",
      "C": "TODAY",
      "D": "Line Chart"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là COUNT: hàm đếm các ô chứa dữ liệu kiểu số.",
    "difficulty": "basic",
    "topic": "COUNT"
  },
  {
    "id": "M4Q076",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm đếm các ô không rỗng?",
    "options": {
      "A": "COUNTA",
      "B": "Sort Z to A",
      "C": "Workbook",
      "D": "RIGHT"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là COUNTA: hàm đếm các ô không rỗng.",
    "difficulty": "basic",
    "topic": "COUNTA"
  },
  {
    "id": "M4Q077",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm đếm các ô thỏa mãn một điều kiện?",
    "options": {
      "A": "Print Preview",
      "B": "MAX",
      "C": "MIN",
      "D": "COUNTIF"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là COUNTIF: hàm đếm các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "COUNTIF"
  },
  {
    "id": "M4Q078",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tính tổng các ô thỏa mãn một điều kiện?",
    "options": {
      "A": "SUMIF",
      "B": "IF",
      "C": "AND",
      "D": "Merge & Center"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là SUMIF: hàm tính tổng các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "SUMIF"
  },
  {
    "id": "M4Q079",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tính trung bình các ô thỏa mãn một điều kiện?",
    "options": {
      "A": "AVERAGEIF",
      "B": "MIN",
      "C": "Print Preview",
      "D": "COUNTIF"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là AVERAGEIF: hàm tính trung bình các ô thỏa mãn một điều kiện.",
    "difficulty": "basic",
    "topic": "AVERAGEIF"
  },
  {
    "id": "M4Q080",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai?",
    "options": {
      "A": "Sort Z to A",
      "B": "IF",
      "C": "Worksheet",
      "D": "Column Chart"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là IF: hàm logic trả về một giá trị nếu điều kiện đúng và giá trị khác nếu điều kiện sai.",
    "difficulty": "basic",
    "topic": "IF"
  },
  {
    "id": "M4Q081",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm logic trả về TRUE khi tất cả điều kiện đều đúng?",
    "options": {
      "A": "RIGHT",
      "B": "YEAR",
      "C": "COUNTIF",
      "D": "AND"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là AND: hàm logic trả về TRUE khi tất cả điều kiện đều đúng.",
    "difficulty": "basic",
    "topic": "AND"
  },
  {
    "id": "M4Q082",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm logic trả về TRUE khi có ít nhất một điều kiện đúng?",
    "options": {
      "A": "Function",
      "B": "Freeze Panes",
      "C": "OR",
      "D": "Range"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là OR: hàm logic trả về TRUE khi có ít nhất một điều kiện đúng.",
    "difficulty": "basic",
    "topic": "OR"
  },
  {
    "id": "M4Q083",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm logic đảo ngược giá trị TRUE hoặc FALSE?",
    "options": {
      "A": "NOT",
      "B": "DATE",
      "C": "Cell",
      "D": "Worksheet"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là NOT: hàm logic đảo ngược giá trị TRUE hoặc FALSE.",
    "difficulty": "basic",
    "topic": "NOT"
  },
  {
    "id": "M4Q084",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm trả về ngày hiện tại của hệ thống?",
    "options": {
      "A": "Borders",
      "B": "MIN",
      "C": "TODAY",
      "D": "NOW"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là TODAY: hàm trả về ngày hiện tại của hệ thống.",
    "difficulty": "basic",
    "topic": "TODAY"
  },
  {
    "id": "M4Q085",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm trả về ngày và giờ hiện tại của hệ thống?",
    "options": {
      "A": "Cell",
      "B": "MIN",
      "C": "NOW",
      "D": "LEFT"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là NOW: hàm trả về ngày và giờ hiện tại của hệ thống.",
    "difficulty": "basic",
    "topic": "NOW"
  },
  {
    "id": "M4Q086",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy ngày trong tháng từ một giá trị ngày tháng?",
    "options": {
      "A": "DAY",
      "B": "AVERAGEIF",
      "C": "Column",
      "D": "Function"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là DAY: hàm lấy ngày trong tháng từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "DAY"
  },
  {
    "id": "M4Q087",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy tháng từ một giá trị ngày tháng?",
    "options": {
      "A": "Column Chart",
      "B": "Chart",
      "C": "Relative Reference",
      "D": "MONTH"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là MONTH: hàm lấy tháng từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "MONTH"
  },
  {
    "id": "M4Q088",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy năm từ một giá trị ngày tháng?",
    "options": {
      "A": "YEAR",
      "B": "Number Format",
      "C": "RIGHT",
      "D": "Wrap Text"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là YEAR: hàm lấy năm từ một giá trị ngày tháng.",
    "difficulty": "basic",
    "topic": "YEAR"
  },
  {
    "id": "M4Q089",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm tạo giá trị ngày từ năm, tháng và ngày?",
    "options": {
      "A": "Absolute Reference",
      "B": "DATE",
      "C": "Number Format",
      "D": "MAX"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là DATE: hàm tạo giá trị ngày từ năm, tháng và ngày.",
    "difficulty": "basic",
    "topic": "DATE"
  },
  {
    "id": "M4Q090",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm đếm số ký tự trong một chuỗi văn bản?",
    "options": {
      "A": "Print Area",
      "B": "LEN",
      "C": "Wrap Text",
      "D": "Absolute Reference"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là LEN: hàm đếm số ký tự trong một chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "LEN"
  },
  {
    "id": "M4Q091",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy một số ký tự từ bên trái chuỗi văn bản?",
    "options": {
      "A": "LEFT",
      "B": "YEAR",
      "C": "Borders",
      "D": "Conditional Formatting"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là LEFT: hàm lấy một số ký tự từ bên trái chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "LEFT"
  },
  {
    "id": "M4Q092",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy một số ký tự từ bên phải chuỗi văn bản?",
    "options": {
      "A": "COUNTIF",
      "B": "Print Preview",
      "C": "YEAR",
      "D": "RIGHT"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là RIGHT: hàm lấy một số ký tự từ bên phải chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "RIGHT"
  },
  {
    "id": "M4Q093",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy một số ký tự từ giữa chuỗi văn bản?",
    "options": {
      "A": "AVERAGEIF",
      "B": "MID",
      "C": "SUMIF",
      "D": "MAX"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là MID: hàm lấy một số ký tự từ giữa chuỗi văn bản.",
    "difficulty": "basic",
    "topic": "MID"
  },
  {
    "id": "M4Q094",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm nối các chuỗi văn bản lại với nhau?",
    "options": {
      "A": "CONCAT",
      "B": "INT",
      "C": "AutoFill",
      "D": "Line Chart"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là CONCAT: hàm nối các chuỗi văn bản lại với nhau.",
    "difficulty": "basic",
    "topic": "CONCAT"
  },
  {
    "id": "M4Q095",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm làm tròn số đến số chữ số chỉ định?",
    "options": {
      "A": "ROUND",
      "B": "Number Format",
      "C": "Mixed Reference",
      "D": "MID"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là ROUND: hàm làm tròn số đến số chữ số chỉ định.",
    "difficulty": "basic",
    "topic": "ROUND"
  },
  {
    "id": "M4Q096",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hàm lấy phần nguyên của một số bằng cách làm tròn xuống?",
    "options": {
      "A": "AVERAGE",
      "B": "DATE",
      "C": "Sort Z to A",
      "D": "INT"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là INT: hàm lấy phần nguyên của một số bằng cách làm tròn xuống.",
    "difficulty": "basic",
    "topic": "INT"
  },
  {
    "id": "M4Q097",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác?",
    "options": {
      "A": "Relative Reference",
      "B": "Absolute Reference",
      "C": "MONTH",
      "D": "Conditional Formatting"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Relative Reference: địa chỉ ô tương đối thay đổi khi sao chép công thức sang vị trí khác.",
    "difficulty": "basic",
    "topic": "Relative Reference"
  },
  {
    "id": "M4Q098",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức?",
    "options": {
      "A": "RIGHT",
      "B": "Absolute Reference",
      "C": "Data Validation",
      "D": "SUM"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Absolute Reference: địa chỉ ô tuyệt đối có ký hiệu đô la, không thay đổi khi sao chép công thức.",
    "difficulty": "basic",
    "topic": "Absolute Reference"
  },
  {
    "id": "M4Q099",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột?",
    "options": {
      "A": "Print Area",
      "B": "MONTH",
      "C": "Mixed Reference",
      "D": "Sort A to Z"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Mixed Reference: địa chỉ ô chỉ cố định hàng hoặc chỉ cố định cột.",
    "difficulty": "basic",
    "topic": "Mixed Reference"
  },
  {
    "id": "M4Q100",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng kéo chốt điền để sao chép công thức hoặc tạo chuỗi dữ liệu?",
    "options": {
      "A": "Print Area",
      "B": "AutoFill",
      "C": "Cell",
      "D": "Workbook"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là AutoFill: chức năng kéo chốt điền để sao chép công thức hoặc tạo chuỗi dữ liệu.",
    "difficulty": "basic",
    "topic": "AutoFill"
  },
  {
    "id": "M4Q101",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh gộp ô và căn giữa nội dung trong vùng đã chọn?",
    "options": {
      "A": "Merge & Center",
      "B": "Mixed Reference",
      "C": "MIN",
      "D": "Workbook"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Merge & Center: lệnh gộp ô và căn giữa nội dung trong vùng đã chọn.",
    "difficulty": "basic",
    "topic": "Merge & Center"
  },
  {
    "id": "M4Q102",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh kẻ đường viền cho ô hoặc bảng dữ liệu?",
    "options": {
      "A": "Data Validation",
      "B": "COUNTIF",
      "C": "Borders",
      "D": "Range"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Borders: lệnh kẻ đường viền cho ô hoặc bảng dữ liệu.",
    "difficulty": "basic",
    "topic": "Borders"
  },
  {
    "id": "M4Q103",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tô màu nền cho ô?",
    "options": {
      "A": "MIN",
      "B": "Filter",
      "C": "Currency Format",
      "D": "Fill Color"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Fill Color: lệnh tô màu nền cho ô.",
    "difficulty": "basic",
    "topic": "Fill Color"
  },
  {
    "id": "M4Q104",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng?",
    "options": {
      "A": "Number Format",
      "B": "NOT",
      "C": "Chart",
      "D": "CONCAT"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Number Format: thiết lập định dạng hiển thị số như tiền tệ, phần trăm hoặc ngày tháng.",
    "difficulty": "basic",
    "topic": "Number Format"
  },
  {
    "id": "M4Q105",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng số theo kiểu tiền tệ?",
    "options": {
      "A": "OR",
      "B": "AVERAGE",
      "C": "Currency Format",
      "D": "Freeze Panes"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Currency Format: định dạng số theo kiểu tiền tệ.",
    "difficulty": "basic",
    "topic": "Currency Format"
  },
  {
    "id": "M4Q106",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: định dạng số theo kiểu phần trăm?",
    "options": {
      "A": "Column",
      "B": "CONCAT",
      "C": "TODAY",
      "D": "Percent Style"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Percent Style: định dạng số theo kiểu phần trăm.",
    "difficulty": "basic",
    "topic": "Percent Style"
  },
  {
    "id": "M4Q107",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh sắp xếp dữ liệu tăng dần?",
    "options": {
      "A": "Merge & Center",
      "B": "Sort Z to A",
      "C": "Sort A to Z",
      "D": "Function"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Sort A to Z: lệnh sắp xếp dữ liệu tăng dần.",
    "difficulty": "basic",
    "topic": "Sort A to Z"
  },
  {
    "id": "M4Q108",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh sắp xếp dữ liệu giảm dần?",
    "options": {
      "A": "Sort Z to A",
      "B": "MONTH",
      "C": "Merge & Center",
      "D": "MAX"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Sort Z to A: lệnh sắp xếp dữ liệu giảm dần.",
    "difficulty": "basic",
    "topic": "Sort Z to A"
  },
  {
    "id": "M4Q109",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng lọc dữ liệu theo điều kiện?",
    "options": {
      "A": "Relative Reference",
      "B": "Filter",
      "C": "Print Area",
      "D": "AVERAGEIF"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Filter: chức năng lọc dữ liệu theo điều kiện.",
    "difficulty": "basic",
    "topic": "Filter"
  },
  {
    "id": "M4Q110",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính?",
    "options": {
      "A": "Page Layout",
      "B": "SUMIF",
      "C": "Relative Reference",
      "D": "Freeze Panes"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Freeze Panes: lệnh cố định hàng hoặc cột để dễ xem khi cuộn bảng tính.",
    "difficulty": "basic",
    "topic": "Freeze Panes"
  },
  {
    "id": "M4Q111",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu đồ dùng để trực quan hóa dữ liệu?",
    "options": {
      "A": "Chart",
      "B": "LEN",
      "C": "Merge & Center",
      "D": "Mixed Reference"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Chart: biểu đồ dùng để trực quan hóa dữ liệu.",
    "difficulty": "basic",
    "topic": "Chart"
  },
  {
    "id": "M4Q112",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu đồ cột phù hợp để so sánh giá trị giữa các nhóm?",
    "options": {
      "A": "Column Chart",
      "B": "Print Area",
      "C": "Function",
      "D": "Filter"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Column Chart: biểu đồ cột phù hợp để so sánh giá trị giữa các nhóm.",
    "difficulty": "basic",
    "topic": "Column Chart"
  },
  {
    "id": "M4Q113",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể?",
    "options": {
      "A": "RIGHT",
      "B": "Pie Chart",
      "C": "Print Preview",
      "D": "Workbook"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Pie Chart: biểu đồ tròn phù hợp để biểu diễn tỷ trọng các phần trong tổng thể.",
    "difficulty": "basic",
    "topic": "Pie Chart"
  },
  {
    "id": "M4Q114",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian?",
    "options": {
      "A": "NOW",
      "B": "Line Chart",
      "C": "Wrap Text",
      "D": "Freeze Panes"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Line Chart: biểu đồ đường phù hợp để biểu diễn xu hướng theo thời gian.",
    "difficulty": "basic",
    "topic": "Line Chart"
  },
  {
    "id": "M4Q115",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy?",
    "options": {
      "A": "Worksheet",
      "B": "Range",
      "C": "Formula",
      "D": "Page Layout"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Page Layout: nhóm lệnh thiết lập trang in như lề, hướng giấy và kích thước giấy.",
    "difficulty": "basic",
    "topic": "Page Layout"
  },
  {
    "id": "M4Q116",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vùng dữ liệu được chọn để in?",
    "options": {
      "A": "COUNT",
      "B": "Print Area",
      "C": "LEFT",
      "D": "MIN"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Print Area: vùng dữ liệu được chọn để in.",
    "difficulty": "basic",
    "topic": "Print Area"
  },
  {
    "id": "M4Q117",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ xem trước bảng tính trước khi in?",
    "options": {
      "A": "Merge & Center",
      "B": "Print Preview",
      "C": "COUNTA",
      "D": "SUMIF"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Print Preview: chế độ xem trước bảng tính trước khi in.",
    "difficulty": "basic",
    "topic": "Print Preview"
  },
  {
    "id": "M4Q118",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh xuống dòng trong cùng một ô khi nội dung dài?",
    "options": {
      "A": "MIN",
      "B": "NOT",
      "C": "IF",
      "D": "Wrap Text"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Wrap Text: lệnh xuống dòng trong cùng một ô khi nội dung dài.",
    "difficulty": "basic",
    "topic": "Wrap Text"
  },
  {
    "id": "M4Q119",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng giới hạn dữ liệu nhập vào ô theo quy tắc?",
    "options": {
      "A": "Filter",
      "B": "Data Validation",
      "C": "COUNTIF",
      "D": "Wrap Text"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Data Validation: chức năng giới hạn dữ liệu nhập vào ô theo quy tắc.",
    "difficulty": "basic",
    "topic": "Data Validation"
  },
  {
    "id": "M4Q120",
    "module": 4,
    "moduleName": "Sử dụng bảng tính cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng định dạng ô tự động theo điều kiện?",
    "options": {
      "A": "Row",
      "B": "COUNT",
      "C": "AVERAGE",
      "D": "Conditional Formatting"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Conditional Formatting: chức năng định dạng ô tự động theo điều kiện.",
    "difficulty": "basic",
    "topic": "Conditional Formatting"
  },
  {
    "id": "M5Q001",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Microsoft PowerPoint?",
    "options": {
      "A": "phần mềm dùng để tạo và trình bày bài trình chiếu",
      "B": "lệnh xóa slide khỏi bài trình chiếu",
      "C": "nhóm hiệu ứng làm đối tượng biến mất khỏi slide",
      "D": "kiểu chữ nghệ thuật dùng để tạo chữ nổi bật"
    },
    "correctAnswer": "A",
    "explanation": "Microsoft PowerPoint là phần mềm dùng để tạo và trình bày bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Microsoft PowerPoint"
  },
  {
    "id": "M5Q002",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Presentation?",
    "options": {
      "A": "chế độ xem trình chiếu trong cửa sổ",
      "B": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "C": "tệp bài trình chiếu gồm nhiều slide",
      "D": "biểu đồ dùng để trình bày số liệu trong slide"
    },
    "correctAnswer": "C",
    "explanation": "Presentation là tệp bài trình chiếu gồm nhiều slide.",
    "difficulty": "basic",
    "topic": "Presentation"
  },
  {
    "id": "M5Q003",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Slide?",
    "options": {
      "A": "công cụ xóa nền khỏi hình ảnh",
      "B": "hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide",
      "C": "một trang trong bài trình chiếu PowerPoint",
      "D": "hiệu ứng chuyển tiếp giữa các slide"
    },
    "correctAnswer": "C",
    "explanation": "Slide là một trang trong bài trình chiếu PowerPoint.",
    "difficulty": "basic",
    "topic": "Slide"
  },
  {
    "id": "M5Q004",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Title Slide?",
    "options": {
      "A": "thiết lập kích thước và tỷ lệ khung hình của slide",
      "B": "bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu",
      "C": "lệnh tạo bản sao của slide đang chọn",
      "D": "hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide"
    },
    "correctAnswer": "B",
    "explanation": "Title Slide là bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Title Slide"
  },
  {
    "id": "M5Q005",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Title and Content?",
    "options": {
      "A": "lệnh chèn các hình vẽ như mũi tên, hình tròn hoặc hình chữ nhật",
      "B": "lệnh căn chỉnh các đối tượng trên slide",
      "C": "bố cục slide gồm tiêu đề và vùng nội dung chính",
      "D": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột"
    },
    "correctAnswer": "C",
    "explanation": "Title and Content là bố cục slide gồm tiêu đề và vùng nội dung chính.",
    "difficulty": "basic",
    "topic": "Title and Content"
  },
  {
    "id": "M5Q006",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Two Content?",
    "options": {
      "A": "chế độ xem trình chiếu trong cửa sổ",
      "B": "hiệu ứng chuyển tiếp giữa các slide",
      "C": "bố cục slide có hai vùng nội dung song song",
      "D": "thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu"
    },
    "correctAnswer": "C",
    "explanation": "Two Content là bố cục slide có hai vùng nội dung song song.",
    "difficulty": "basic",
    "topic": "Two Content"
  },
  {
    "id": "M5Q007",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Blank Slide?",
    "options": {
      "A": "tệp bài trình chiếu gồm nhiều slide",
      "B": "bố cục slide có hai vùng nội dung song song",
      "C": "bảng dùng để trình bày dữ liệu theo hàng và cột trên slide",
      "D": "slide trống không có vùng giữ chỗ mặc định"
    },
    "correctAnswer": "D",
    "explanation": "Blank Slide là slide trống không có vùng giữ chỗ mặc định.",
    "difficulty": "basic",
    "topic": "Blank Slide"
  },
  {
    "id": "M5Q008",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về New Slide?",
    "options": {
      "A": "tệp bài trình chiếu gồm nhiều slide",
      "B": "lệnh chèn video vào slide",
      "C": "lệnh thêm một slide mới vào bài trình chiếu",
      "D": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau"
    },
    "correctAnswer": "C",
    "explanation": "New Slide là lệnh thêm một slide mới vào bài trình chiếu.",
    "difficulty": "basic",
    "topic": "New Slide"
  },
  {
    "id": "M5Q009",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Duplicate Slide?",
    "options": {
      "A": "lệnh tạo bản sao của slide đang chọn",
      "B": "slide trống không có vùng giữ chỗ mặc định",
      "C": "một trang trong bài trình chiếu PowerPoint",
      "D": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau"
    },
    "correctAnswer": "A",
    "explanation": "Duplicate Slide là lệnh tạo bản sao của slide đang chọn.",
    "difficulty": "basic",
    "topic": "Duplicate Slide"
  },
  {
    "id": "M5Q010",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Delete Slide?",
    "options": {
      "A": "lệnh xóa slide khỏi bài trình chiếu",
      "B": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "C": "liên kết đến website, tệp hoặc slide khác",
      "D": "lệnh chèn video vào slide"
    },
    "correctAnswer": "A",
    "explanation": "Delete Slide là lệnh xóa slide khỏi bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Delete Slide"
  },
  {
    "id": "M5Q011",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Slide Layout?",
    "options": {
      "A": "khoảng thời gian diễn ra hiệu ứng",
      "B": "lệnh cắt bớt phần không cần thiết của hình ảnh",
      "C": "tổ hợp phím dùng để trình chiếu từ slide hiện tại",
      "D": "thiết lập bố cục các vùng nội dung trên slide"
    },
    "correctAnswer": "D",
    "explanation": "Slide Layout là thiết lập bố cục các vùng nội dung trên slide.",
    "difficulty": "basic",
    "topic": "Slide Layout"
  },
  {
    "id": "M5Q012",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Theme?",
    "options": {
      "A": "liên kết đến website, tệp hoặc slide khác",
      "B": "bộ mẫu thiết kế gồm màu sắc, phông chữ và kiểu trình bày thống nhất",
      "C": "slide trống không có vùng giữ chỗ mặc định",
      "D": "thiết lập bố cục các vùng nội dung trên slide"
    },
    "correctAnswer": "B",
    "explanation": "Theme là bộ mẫu thiết kế gồm màu sắc, phông chữ và kiểu trình bày thống nhất.",
    "difficulty": "basic",
    "topic": "Theme"
  },
  {
    "id": "M5Q013",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Design?",
    "options": {
      "A": "khung quản lý thứ tự và thời gian các hiệu ứng trên slide",
      "B": "thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu",
      "C": "biến thể màu sắc hoặc kiểu trình bày của một theme",
      "D": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng"
    },
    "correctAnswer": "B",
    "explanation": "Design là thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Design"
  },
  {
    "id": "M5Q014",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Variant?",
    "options": {
      "A": "vùng ghi chú dành cho người thuyết trình",
      "B": "bố cục slide gồm tiêu đề và vùng nội dung chính",
      "C": "biến thể màu sắc hoặc kiểu trình bày của một theme",
      "D": "bố cục slide có hai vùng nội dung song song"
    },
    "correctAnswer": "C",
    "explanation": "Variant là biến thể màu sắc hoặc kiểu trình bày của một theme.",
    "difficulty": "basic",
    "topic": "Variant"
  },
  {
    "id": "M5Q015",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Slide Size?",
    "options": {
      "A": "liên kết đến website, tệp hoặc slide khác",
      "B": "bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu",
      "C": "thiết lập kích thước và tỷ lệ khung hình của slide",
      "D": "hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide"
    },
    "correctAnswer": "C",
    "explanation": "Slide Size là thiết lập kích thước và tỷ lệ khung hình của slide.",
    "difficulty": "basic",
    "topic": "Slide Size"
  },
  {
    "id": "M5Q016",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Normal View?",
    "options": {
      "A": "bảng dùng để trình bày dữ liệu theo hàng và cột trên slide",
      "B": "nhóm hiệu ứng làm đối tượng xuất hiện",
      "C": "lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide",
      "D": "chế độ soạn thảo slide thông thường"
    },
    "correctAnswer": "D",
    "explanation": "Normal View là chế độ soạn thảo slide thông thường.",
    "difficulty": "basic",
    "topic": "Normal View"
  },
  {
    "id": "M5Q017",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Slide Sorter View?",
    "options": {
      "A": "lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide",
      "B": "chế độ xem nhiều slide để sắp xếp thứ tự slide",
      "C": "bảng dùng để trình bày dữ liệu theo hàng và cột trên slide",
      "D": "nhóm hiệu ứng làm đối tượng xuất hiện"
    },
    "correctAnswer": "B",
    "explanation": "Slide Sorter View là chế độ xem nhiều slide để sắp xếp thứ tự slide.",
    "difficulty": "basic",
    "topic": "Slide Sorter View"
  },
  {
    "id": "M5Q018",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Reading View?",
    "options": {
      "A": "lệnh căn chỉnh các đối tượng trên slide",
      "B": "chức năng luyện tập và ghi thời gian trình chiếu cho từng slide",
      "C": "chế độ xem trình chiếu trong cửa sổ",
      "D": "biểu đồ dùng để trình bày số liệu trong slide"
    },
    "correctAnswer": "C",
    "explanation": "Reading View là chế độ xem trình chiếu trong cửa sổ.",
    "difficulty": "basic",
    "topic": "Reading View"
  },
  {
    "id": "M5Q019",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Slide Show View?",
    "options": {
      "A": "chế độ trình chiếu toàn màn hình",
      "B": "lệnh cắt bớt phần không cần thiết của hình ảnh",
      "C": "khung quản lý thứ tự và thời gian các hiệu ứng trên slide",
      "D": "nhóm hiệu ứng làm đối tượng xuất hiện"
    },
    "correctAnswer": "A",
    "explanation": "Slide Show View là chế độ trình chiếu toàn màn hình.",
    "difficulty": "basic",
    "topic": "Slide Show View"
  },
  {
    "id": "M5Q020",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về F5?",
    "options": {
      "A": "chức năng xuất bài trình chiếu sang định dạng PDF",
      "B": "thiết lập kích thước và tỷ lệ khung hình của slide",
      "C": "phím dùng để trình chiếu từ slide đầu tiên",
      "D": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau"
    },
    "correctAnswer": "C",
    "explanation": "F5 là phím dùng để trình chiếu từ slide đầu tiên.",
    "difficulty": "basic",
    "topic": "F5"
  },
  {
    "id": "M5Q021",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Shift + F5?",
    "options": {
      "A": "hiệu ứng chuyển slide mờ dần đơn giản và dễ nhìn",
      "B": "tổ hợp phím dùng để trình chiếu từ slide hiện tại",
      "C": "chế độ xem nhiều slide để sắp xếp thứ tự slide",
      "D": "tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó"
    },
    "correctAnswer": "B",
    "explanation": "Shift + F5 là tổ hợp phím dùng để trình chiếu từ slide hiện tại.",
    "difficulty": "basic",
    "topic": "Shift + F5"
  },
  {
    "id": "M5Q022",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Esc?",
    "options": {
      "A": "phần mềm dùng để tạo và trình bày bài trình chiếu",
      "B": "tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó",
      "C": "phím dùng để thoát khỏi chế độ trình chiếu",
      "D": "tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó"
    },
    "correctAnswer": "C",
    "explanation": "Esc là phím dùng để thoát khỏi chế độ trình chiếu.",
    "difficulty": "basic",
    "topic": "Esc"
  },
  {
    "id": "M5Q023",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về Insert Pictures?",
    "options": {
      "A": "chế độ soạn thảo slide thông thường",
      "B": "bố cục slide gồm tiêu đề và vùng nội dung chính",
      "C": "lệnh chèn hình ảnh vào slide",
      "D": "lệnh căn chỉnh các đối tượng trên slide"
    },
    "correctAnswer": "C",
    "explanation": "Insert Pictures là lệnh chèn hình ảnh vào slide.",
    "difficulty": "basic",
    "topic": "Insert Pictures"
  },
  {
    "id": "M5Q024",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Insert Video?",
    "options": {
      "A": "chế độ xem trình chiếu trong cửa sổ",
      "B": "lệnh chèn video vào slide",
      "C": "chức năng lưu bài trình chiếu thành tệp video",
      "D": "tổ hợp phím dùng để trình chiếu từ slide hiện tại"
    },
    "correctAnswer": "B",
    "explanation": "Insert Video là lệnh chèn video vào slide.",
    "difficulty": "basic",
    "topic": "Insert Video"
  },
  {
    "id": "M5Q025",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Insert Audio?",
    "options": {
      "A": "bảng dùng để trình bày dữ liệu theo hàng và cột trên slide",
      "B": "lệnh chèn âm thanh vào slide",
      "C": "chế độ trình chiếu toàn màn hình",
      "D": "chức năng lưu bài trình chiếu thành tệp video"
    },
    "correctAnswer": "B",
    "explanation": "Insert Audio là lệnh chèn âm thanh vào slide.",
    "difficulty": "basic",
    "topic": "Insert Audio"
  },
  {
    "id": "M5Q026",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Insert Shapes?",
    "options": {
      "A": "lệnh chèn các hình vẽ như mũi tên, hình tròn hoặc hình chữ nhật",
      "B": "một trang trong bài trình chiếu PowerPoint",
      "C": "chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu",
      "D": "chế độ soạn thảo slide thông thường"
    },
    "correctAnswer": "A",
    "explanation": "Insert Shapes là lệnh chèn các hình vẽ như mũi tên, hình tròn hoặc hình chữ nhật.",
    "difficulty": "basic",
    "topic": "Insert Shapes"
  },
  {
    "id": "M5Q027",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về Text Box?",
    "options": {
      "A": "phần mềm dùng để tạo và trình bày bài trình chiếu",
      "B": "hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide",
      "C": "slide trống không có vùng giữ chỗ mặc định",
      "D": "lệnh thêm một slide mới vào bài trình chiếu"
    },
    "correctAnswer": "B",
    "explanation": "Text Box là hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide.",
    "difficulty": "basic",
    "topic": "Text Box"
  },
  {
    "id": "M5Q028",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về WordArt?",
    "options": {
      "A": "bố cục slide gồm tiêu đề và vùng nội dung chính",
      "B": "lệnh thêm một slide mới vào bài trình chiếu",
      "C": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "D": "kiểu chữ nghệ thuật dùng để tạo chữ nổi bật"
    },
    "correctAnswer": "D",
    "explanation": "WordArt là kiểu chữ nghệ thuật dùng để tạo chữ nổi bật.",
    "difficulty": "basic",
    "topic": "WordArt"
  },
  {
    "id": "M5Q029",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về SmartArt?",
    "options": {
      "A": "công cụ tạo sơ đồ trực quan như quy trình, chu kỳ hoặc phân cấp",
      "B": "kiểu chữ nghệ thuật dùng để tạo chữ nổi bật",
      "C": "hiệu ứng áp dụng cho đối tượng trên slide",
      "D": "thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu"
    },
    "correctAnswer": "A",
    "explanation": "SmartArt là công cụ tạo sơ đồ trực quan như quy trình, chu kỳ hoặc phân cấp.",
    "difficulty": "basic",
    "topic": "SmartArt"
  },
  {
    "id": "M5Q030",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về Chart?",
    "options": {
      "A": "hiệu ứng di chuyển đối tượng theo đường đi xác định",
      "B": "kiểu chữ nghệ thuật dùng để tạo chữ nổi bật",
      "C": "phím dùng để thoát khỏi chế độ trình chiếu",
      "D": "biểu đồ dùng để trình bày số liệu trong slide"
    },
    "correctAnswer": "D",
    "explanation": "Chart là biểu đồ dùng để trình bày số liệu trong slide.",
    "difficulty": "basic",
    "topic": "Chart"
  },
  {
    "id": "M5Q031",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Table?",
    "options": {
      "A": "bảng dùng để trình bày dữ liệu theo hàng và cột trên slide",
      "B": "chức năng luyện tập và ghi thời gian trình chiếu cho từng slide",
      "C": "bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu",
      "D": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột"
    },
    "correctAnswer": "A",
    "explanation": "Table là bảng dùng để trình bày dữ liệu theo hàng và cột trên slide.",
    "difficulty": "basic",
    "topic": "Table"
  },
  {
    "id": "M5Q032",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về Hyperlink?",
    "options": {
      "A": "chức năng luyện tập và ghi thời gian trình chiếu cho từng slide",
      "B": "thiết lập kích thước và tỷ lệ khung hình của slide",
      "C": "liên kết đến website, tệp hoặc slide khác",
      "D": "lệnh tạo bản sao của slide đang chọn"
    },
    "correctAnswer": "C",
    "explanation": "Hyperlink là liên kết đến website, tệp hoặc slide khác.",
    "difficulty": "basic",
    "topic": "Hyperlink"
  },
  {
    "id": "M5Q033",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Action Button?",
    "options": {
      "A": "nút hành động dùng để chuyển slide, mở liên kết hoặc chạy thao tác khi trình chiếu",
      "B": "khung quản lý thứ tự và thời gian các hiệu ứng trên slide",
      "C": "tệp bài trình chiếu gồm nhiều slide",
      "D": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng"
    },
    "correctAnswer": "A",
    "explanation": "Action Button là nút hành động dùng để chuyển slide, mở liên kết hoặc chạy thao tác khi trình chiếu.",
    "difficulty": "basic",
    "topic": "Action Button"
  },
  {
    "id": "M5Q034",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Animations?",
    "options": {
      "A": "hiệu ứng áp dụng cho đối tượng trên slide",
      "B": "tệp bài trình chiếu gồm nhiều slide",
      "C": "vùng ghi chú dành cho người thuyết trình",
      "D": "chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu"
    },
    "correctAnswer": "A",
    "explanation": "Animations là hiệu ứng áp dụng cho đối tượng trên slide.",
    "difficulty": "basic",
    "topic": "Animations"
  },
  {
    "id": "M5Q035",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Entrance Effect?",
    "options": {
      "A": "chế độ trình chiếu toàn màn hình",
      "B": "khung quản lý thứ tự và thời gian các hiệu ứng trên slide",
      "C": "nhóm hiệu ứng làm đối tượng xuất hiện",
      "D": "nhóm hiệu ứng làm đối tượng biến mất khỏi slide"
    },
    "correctAnswer": "C",
    "explanation": "Entrance Effect là nhóm hiệu ứng làm đối tượng xuất hiện.",
    "difficulty": "basic",
    "topic": "Entrance Effect"
  },
  {
    "id": "M5Q036",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Emphasis Effect?",
    "options": {
      "A": "thiết lập kích thước và tỷ lệ khung hình của slide",
      "B": "bố cục slide có hai vùng nội dung song song",
      "C": "khoảng thời gian diễn ra hiệu ứng",
      "D": "nhóm hiệu ứng nhấn mạnh đối tượng đang có trên slide"
    },
    "correctAnswer": "D",
    "explanation": "Emphasis Effect là nhóm hiệu ứng nhấn mạnh đối tượng đang có trên slide.",
    "difficulty": "basic",
    "topic": "Emphasis Effect"
  },
  {
    "id": "M5Q037",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Exit Effect?",
    "options": {
      "A": "thiết lập bố cục các vùng nội dung trên slide",
      "B": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng",
      "C": "nhóm hiệu ứng làm đối tượng biến mất khỏi slide",
      "D": "lệnh chèn video vào slide"
    },
    "correctAnswer": "C",
    "explanation": "Exit Effect là nhóm hiệu ứng làm đối tượng biến mất khỏi slide.",
    "difficulty": "basic",
    "topic": "Exit Effect"
  },
  {
    "id": "M5Q038",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Motion Path?",
    "options": {
      "A": "nhóm hiệu ứng nhấn mạnh đối tượng đang có trên slide",
      "B": "một trang trong bài trình chiếu PowerPoint",
      "C": "khoảng thời gian diễn ra hiệu ứng",
      "D": "hiệu ứng di chuyển đối tượng theo đường đi xác định"
    },
    "correctAnswer": "D",
    "explanation": "Motion Path là hiệu ứng di chuyển đối tượng theo đường đi xác định.",
    "difficulty": "basic",
    "topic": "Motion Path"
  },
  {
    "id": "M5Q039",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Animation Pane?",
    "options": {
      "A": "chế độ xem nhiều slide để sắp xếp thứ tự slide",
      "B": "khung quản lý thứ tự và thời gian các hiệu ứng trên slide",
      "C": "nhóm hiệu ứng làm đối tượng biến mất khỏi slide",
      "D": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột"
    },
    "correctAnswer": "B",
    "explanation": "Animation Pane là khung quản lý thứ tự và thời gian các hiệu ứng trên slide.",
    "difficulty": "basic",
    "topic": "Animation Pane"
  },
  {
    "id": "M5Q040",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Start On Click?",
    "options": {
      "A": "lệnh căn chỉnh các đối tượng trên slide",
      "B": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau",
      "C": "chế độ soạn thảo slide thông thường",
      "D": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột"
    },
    "correctAnswer": "D",
    "explanation": "Start On Click là tùy chọn hiệu ứng bắt đầu khi nhấp chuột.",
    "difficulty": "basic",
    "topic": "Start On Click"
  },
  {
    "id": "M5Q041",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Start With Previous?",
    "options": {
      "A": "một trang trong bài trình chiếu PowerPoint",
      "B": "thiết lập bố cục các vùng nội dung trên slide",
      "C": "lệnh chèn hình ảnh vào slide",
      "D": "tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó"
    },
    "correctAnswer": "D",
    "explanation": "Start With Previous là tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó.",
    "difficulty": "basic",
    "topic": "Start With Previous"
  },
  {
    "id": "M5Q042",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Start After Previous?",
    "options": {
      "A": "lệnh chèn âm thanh vào slide",
      "B": "tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó",
      "C": "liên kết đến website, tệp hoặc slide khác",
      "D": "nhóm hiệu ứng làm đối tượng xuất hiện"
    },
    "correctAnswer": "B",
    "explanation": "Start After Previous là tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó.",
    "difficulty": "basic",
    "topic": "Start After Previous"
  },
  {
    "id": "M5Q043",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Duration?",
    "options": {
      "A": "khoảng thời gian diễn ra hiệu ứng",
      "B": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột",
      "C": "chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu",
      "D": "chế độ xem nhiều slide để sắp xếp thứ tự slide"
    },
    "correctAnswer": "A",
    "explanation": "Duration là khoảng thời gian diễn ra hiệu ứng.",
    "difficulty": "basic",
    "topic": "Duration"
  },
  {
    "id": "M5Q044",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Delay?",
    "options": {
      "A": "bộ mẫu thiết kế gồm màu sắc, phông chữ và kiểu trình bày thống nhất",
      "B": "phần mềm dùng để tạo và trình bày bài trình chiếu",
      "C": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "D": "lệnh xóa slide khỏi bài trình chiếu"
    },
    "correctAnswer": "C",
    "explanation": "Delay là thời gian chờ trước khi hiệu ứng bắt đầu.",
    "difficulty": "basic",
    "topic": "Delay"
  },
  {
    "id": "M5Q045",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Transitions?",
    "options": {
      "A": "lệnh tạo bản sao của slide đang chọn",
      "B": "hiệu ứng chuyển tiếp giữa các slide",
      "C": "phần mềm dùng để tạo và trình bày bài trình chiếu",
      "D": "tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó"
    },
    "correctAnswer": "B",
    "explanation": "Transitions là hiệu ứng chuyển tiếp giữa các slide.",
    "difficulty": "basic",
    "topic": "Transitions"
  },
  {
    "id": "M5Q046",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Apply To All?",
    "options": {
      "A": "lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide",
      "B": "phím dùng để trình chiếu từ slide đầu tiên",
      "C": "tệp bài trình chiếu gồm nhiều slide",
      "D": "chế độ trình chiếu toàn màn hình"
    },
    "correctAnswer": "A",
    "explanation": "Apply To All là lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide.",
    "difficulty": "basic",
    "topic": "Apply To All"
  },
  {
    "id": "M5Q047",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Morph?",
    "options": {
      "A": "lệnh xóa slide khỏi bài trình chiếu",
      "B": "lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide",
      "C": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng",
      "D": "lệnh thêm một slide mới vào bài trình chiếu"
    },
    "correctAnswer": "C",
    "explanation": "Morph là hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng.",
    "difficulty": "basic",
    "topic": "Morph"
  },
  {
    "id": "M5Q048",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Fade Transition?",
    "options": {
      "A": "bố cục slide gồm tiêu đề và vùng nội dung chính",
      "B": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau",
      "C": "hiệu ứng chuyển slide mờ dần đơn giản và dễ nhìn",
      "D": "chế độ xem nhiều slide để sắp xếp thứ tự slide"
    },
    "correctAnswer": "C",
    "explanation": "Fade Transition là hiệu ứng chuyển slide mờ dần đơn giản và dễ nhìn.",
    "difficulty": "basic",
    "topic": "Fade Transition"
  },
  {
    "id": "M5Q049",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Notes?",
    "options": {
      "A": "chế độ xem nhiều slide để sắp xếp thứ tự slide",
      "B": "vùng ghi chú dành cho người thuyết trình",
      "C": "nhóm hiệu ứng làm đối tượng xuất hiện",
      "D": "tùy chọn hiệu ứng bắt đầu khi nhấp chuột"
    },
    "correctAnswer": "B",
    "explanation": "Notes là vùng ghi chú dành cho người thuyết trình.",
    "difficulty": "basic",
    "topic": "Notes"
  },
  {
    "id": "M5Q050",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Presenter View?",
    "options": {
      "A": "chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu",
      "B": "bố cục slide có hai vùng nội dung song song",
      "C": "chế độ giúp người trình bày xem ghi chú, thời gian và slide kế tiếp",
      "D": "khoảng thời gian diễn ra hiệu ứng"
    },
    "correctAnswer": "C",
    "explanation": "Presenter View là chế độ giúp người trình bày xem ghi chú, thời gian và slide kế tiếp.",
    "difficulty": "basic",
    "topic": "Presenter View"
  },
  {
    "id": "M5Q051",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Hide Slide?",
    "options": {
      "A": "tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó",
      "B": "chế độ trình chiếu toàn màn hình",
      "C": "bố cục slide có hai vùng nội dung song song",
      "D": "lệnh ẩn slide để không hiển thị khi trình chiếu"
    },
    "correctAnswer": "D",
    "explanation": "Hide Slide là lệnh ẩn slide để không hiển thị khi trình chiếu.",
    "difficulty": "basic",
    "topic": "Hide Slide"
  },
  {
    "id": "M5Q052",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Rehearse Timings?",
    "options": {
      "A": "phím dùng để trình chiếu từ slide đầu tiên",
      "B": "tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó",
      "C": "bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu",
      "D": "chức năng luyện tập và ghi thời gian trình chiếu cho từng slide"
    },
    "correctAnswer": "D",
    "explanation": "Rehearse Timings là chức năng luyện tập và ghi thời gian trình chiếu cho từng slide.",
    "difficulty": "basic",
    "topic": "Rehearse Timings"
  },
  {
    "id": "M5Q053",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Record Slide Show?",
    "options": {
      "A": "chức năng ghi lại lời thuyết trình hoặc thao tác trình chiếu",
      "B": "thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu",
      "C": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "D": "lệnh cắt bớt phần không cần thiết của hình ảnh"
    },
    "correctAnswer": "A",
    "explanation": "Record Slide Show là chức năng ghi lại lời thuyết trình hoặc thao tác trình chiếu.",
    "difficulty": "basic",
    "topic": "Record Slide Show"
  },
  {
    "id": "M5Q054",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Nội dung nào đúng nhất về Export PDF?",
    "options": {
      "A": "thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu",
      "B": "một trang trong bài trình chiếu PowerPoint",
      "C": "liên kết đến website, tệp hoặc slide khác",
      "D": "chức năng xuất bài trình chiếu sang định dạng PDF"
    },
    "correctAnswer": "D",
    "explanation": "Export PDF là chức năng xuất bài trình chiếu sang định dạng PDF.",
    "difficulty": "basic",
    "topic": "Export PDF"
  },
  {
    "id": "M5Q055",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Save As Video?",
    "options": {
      "A": "chức năng lưu bài trình chiếu thành tệp video",
      "B": "chức năng luyện tập và ghi thời gian trình chiếu cho từng slide",
      "C": "lệnh tạo bản sao của slide đang chọn",
      "D": "hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide"
    },
    "correctAnswer": "A",
    "explanation": "Save As Video là chức năng lưu bài trình chiếu thành tệp video.",
    "difficulty": "basic",
    "topic": "Save As Video"
  },
  {
    "id": "M5Q056",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Compress Media?",
    "options": {
      "A": "phím dùng để trình chiếu từ slide đầu tiên",
      "B": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng",
      "C": "thời gian chờ trước khi hiệu ứng bắt đầu",
      "D": "chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu"
    },
    "correctAnswer": "D",
    "explanation": "Compress Media là chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Compress Media"
  },
  {
    "id": "M5Q057",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Crop Picture?",
    "options": {
      "A": "tổ hợp phím dùng để trình chiếu từ slide hiện tại",
      "B": "lệnh chèn video vào slide",
      "C": "biểu đồ dùng để trình bày số liệu trong slide",
      "D": "lệnh cắt bớt phần không cần thiết của hình ảnh"
    },
    "correctAnswer": "D",
    "explanation": "Crop Picture là lệnh cắt bớt phần không cần thiết của hình ảnh.",
    "difficulty": "basic",
    "topic": "Crop Picture"
  },
  {
    "id": "M5Q058",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Remove Background?",
    "options": {
      "A": "nhóm hiệu ứng làm đối tượng xuất hiện",
      "B": "tệp bài trình chiếu gồm nhiều slide",
      "C": "công cụ xóa nền khỏi hình ảnh",
      "D": "slide trống không có vùng giữ chỗ mặc định"
    },
    "correctAnswer": "C",
    "explanation": "Remove Background là công cụ xóa nền khỏi hình ảnh.",
    "difficulty": "basic",
    "topic": "Remove Background"
  },
  {
    "id": "M5Q059",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Align Objects?",
    "options": {
      "A": "chế độ soạn thảo slide thông thường",
      "B": "lệnh căn chỉnh các đối tượng trên slide",
      "C": "tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó",
      "D": "phím dùng để thoát khỏi chế độ trình chiếu"
    },
    "correctAnswer": "B",
    "explanation": "Align Objects là lệnh căn chỉnh các đối tượng trên slide.",
    "difficulty": "basic",
    "topic": "Align Objects"
  },
  {
    "id": "M5Q060",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Nội dung nào đúng nhất về Group Objects?",
    "options": {
      "A": "lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau",
      "B": "hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng",
      "C": "công cụ tạo sơ đồ trực quan như quy trình, chu kỳ hoặc phân cấp",
      "D": "một trang trong bài trình chiếu PowerPoint"
    },
    "correctAnswer": "A",
    "explanation": "Group Objects là lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau.",
    "difficulty": "basic",
    "topic": "Group Objects"
  },
  {
    "id": "M5Q061",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm dùng để tạo và trình bày bài trình chiếu?",
    "options": {
      "A": "Microsoft PowerPoint",
      "B": "Insert Video",
      "C": "Animation Pane",
      "D": "Design"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Microsoft PowerPoint: phần mềm dùng để tạo và trình bày bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Microsoft PowerPoint"
  },
  {
    "id": "M5Q062",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tệp bài trình chiếu gồm nhiều slide?",
    "options": {
      "A": "Title Slide",
      "B": "Presentation",
      "C": "Exit Effect",
      "D": "Apply To All"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Presentation: tệp bài trình chiếu gồm nhiều slide.",
    "difficulty": "basic",
    "topic": "Presentation"
  },
  {
    "id": "M5Q063",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: một trang trong bài trình chiếu PowerPoint?",
    "options": {
      "A": "Slide",
      "B": "Entrance Effect",
      "C": "Esc",
      "D": "Delay"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Slide: một trang trong bài trình chiếu PowerPoint.",
    "difficulty": "basic",
    "topic": "Slide"
  },
  {
    "id": "M5Q064",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu?",
    "options": {
      "A": "Theme",
      "B": "Title Slide",
      "C": "Action Button",
      "D": "Slide Layout"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Title Slide: bố cục slide thường dùng cho trang tiêu đề của bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Title Slide"
  },
  {
    "id": "M5Q065",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bố cục slide gồm tiêu đề và vùng nội dung chính?",
    "options": {
      "A": "Slide Show View",
      "B": "Title Slide",
      "C": "Blank Slide",
      "D": "Title and Content"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Title and Content: bố cục slide gồm tiêu đề và vùng nội dung chính.",
    "difficulty": "basic",
    "topic": "Title and Content"
  },
  {
    "id": "M5Q066",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bố cục slide có hai vùng nội dung song song?",
    "options": {
      "A": "Normal View",
      "B": "Motion Path",
      "C": "Insert Pictures",
      "D": "Two Content"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Two Content: bố cục slide có hai vùng nội dung song song.",
    "difficulty": "basic",
    "topic": "Two Content"
  },
  {
    "id": "M5Q067",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: slide trống không có vùng giữ chỗ mặc định?",
    "options": {
      "A": "Slide Show View",
      "B": "Hide Slide",
      "C": "Blank Slide",
      "D": "Slide Size"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Blank Slide: slide trống không có vùng giữ chỗ mặc định.",
    "difficulty": "basic",
    "topic": "Blank Slide"
  },
  {
    "id": "M5Q068",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh thêm một slide mới vào bài trình chiếu?",
    "options": {
      "A": "Slide Size",
      "B": "F5",
      "C": "New Slide",
      "D": "Hyperlink"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là New Slide: lệnh thêm một slide mới vào bài trình chiếu.",
    "difficulty": "basic",
    "topic": "New Slide"
  },
  {
    "id": "M5Q069",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tạo bản sao của slide đang chọn?",
    "options": {
      "A": "Duplicate Slide",
      "B": "Motion Path",
      "C": "Entrance Effect",
      "D": "Variant"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Duplicate Slide: lệnh tạo bản sao của slide đang chọn.",
    "difficulty": "basic",
    "topic": "Duplicate Slide"
  },
  {
    "id": "M5Q070",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh xóa slide khỏi bài trình chiếu?",
    "options": {
      "A": "Notes",
      "B": "Slide Sorter View",
      "C": "Esc",
      "D": "Delete Slide"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Delete Slide: lệnh xóa slide khỏi bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Delete Slide"
  },
  {
    "id": "M5Q071",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập bố cục các vùng nội dung trên slide?",
    "options": {
      "A": "Align Objects",
      "B": "Emphasis Effect",
      "C": "Slide Layout",
      "D": "Transitions"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Slide Layout: thiết lập bố cục các vùng nội dung trên slide.",
    "difficulty": "basic",
    "topic": "Slide Layout"
  },
  {
    "id": "M5Q072",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ mẫu thiết kế gồm màu sắc, phông chữ và kiểu trình bày thống nhất?",
    "options": {
      "A": "Delay",
      "B": "Microsoft PowerPoint",
      "C": "Theme",
      "D": "Text Box"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Theme: bộ mẫu thiết kế gồm màu sắc, phông chữ và kiểu trình bày thống nhất.",
    "difficulty": "basic",
    "topic": "Theme"
  },
  {
    "id": "M5Q073",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu?",
    "options": {
      "A": "Start After Previous",
      "B": "Design",
      "C": "Start With Previous",
      "D": "Emphasis Effect"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Design: thẻ dùng để chọn mẫu thiết kế và định dạng giao diện bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Design"
  },
  {
    "id": "M5Q074",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biến thể màu sắc hoặc kiểu trình bày của một theme?",
    "options": {
      "A": "Variant",
      "B": "Align Objects",
      "C": "Insert Shapes",
      "D": "Motion Path"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Variant: biến thể màu sắc hoặc kiểu trình bày của một theme.",
    "difficulty": "basic",
    "topic": "Variant"
  },
  {
    "id": "M5Q075",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thiết lập kích thước và tỷ lệ khung hình của slide?",
    "options": {
      "A": "Notes",
      "B": "Slide Size",
      "C": "Variant",
      "D": "Align Objects"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Slide Size: thiết lập kích thước và tỷ lệ khung hình của slide.",
    "difficulty": "basic",
    "topic": "Slide Size"
  },
  {
    "id": "M5Q076",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ soạn thảo slide thông thường?",
    "options": {
      "A": "Title Slide",
      "B": "Normal View",
      "C": "Morph",
      "D": "Esc"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Normal View: chế độ soạn thảo slide thông thường.",
    "difficulty": "basic",
    "topic": "Normal View"
  },
  {
    "id": "M5Q077",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ xem nhiều slide để sắp xếp thứ tự slide?",
    "options": {
      "A": "Motion Path",
      "B": "F5",
      "C": "Entrance Effect",
      "D": "Slide Sorter View"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Slide Sorter View: chế độ xem nhiều slide để sắp xếp thứ tự slide.",
    "difficulty": "basic",
    "topic": "Slide Sorter View"
  },
  {
    "id": "M5Q078",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ xem trình chiếu trong cửa sổ?",
    "options": {
      "A": "Chart",
      "B": "Reading View",
      "C": "Insert Video",
      "D": "Slide Sorter View"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Reading View: chế độ xem trình chiếu trong cửa sổ.",
    "difficulty": "basic",
    "topic": "Reading View"
  },
  {
    "id": "M5Q079",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ trình chiếu toàn màn hình?",
    "options": {
      "A": "Delete Slide",
      "B": "Slide Show View",
      "C": "SmartArt",
      "D": "Esc"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Slide Show View: chế độ trình chiếu toàn màn hình.",
    "difficulty": "basic",
    "topic": "Slide Show View"
  },
  {
    "id": "M5Q080",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phím dùng để trình chiếu từ slide đầu tiên?",
    "options": {
      "A": "Rehearse Timings",
      "B": "F5",
      "C": "Save As Video",
      "D": "Table"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là F5: phím dùng để trình chiếu từ slide đầu tiên.",
    "difficulty": "basic",
    "topic": "F5"
  },
  {
    "id": "M5Q081",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tổ hợp phím dùng để trình chiếu từ slide hiện tại?",
    "options": {
      "A": "Animation Pane",
      "B": "Slide Show View",
      "C": "Hyperlink",
      "D": "Shift + F5"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Shift + F5: tổ hợp phím dùng để trình chiếu từ slide hiện tại.",
    "difficulty": "basic",
    "topic": "Shift + F5"
  },
  {
    "id": "M5Q082",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phím dùng để thoát khỏi chế độ trình chiếu?",
    "options": {
      "A": "Esc",
      "B": "Insert Shapes",
      "C": "Animations",
      "D": "Start With Previous"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Esc: phím dùng để thoát khỏi chế độ trình chiếu.",
    "difficulty": "basic",
    "topic": "Esc"
  },
  {
    "id": "M5Q083",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn hình ảnh vào slide?",
    "options": {
      "A": "Theme",
      "B": "Insert Pictures",
      "C": "SmartArt",
      "D": "Slide Size"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Insert Pictures: lệnh chèn hình ảnh vào slide.",
    "difficulty": "basic",
    "topic": "Insert Pictures"
  },
  {
    "id": "M5Q084",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn video vào slide?",
    "options": {
      "A": "Duplicate Slide",
      "B": "Slide Sorter View",
      "C": "Animation Pane",
      "D": "Insert Video"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Insert Video: lệnh chèn video vào slide.",
    "difficulty": "basic",
    "topic": "Insert Video"
  },
  {
    "id": "M5Q085",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn âm thanh vào slide?",
    "options": {
      "A": "Insert Video",
      "B": "Motion Path",
      "C": "Insert Audio",
      "D": "Animation Pane"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Insert Audio: lệnh chèn âm thanh vào slide.",
    "difficulty": "basic",
    "topic": "Insert Audio"
  },
  {
    "id": "M5Q086",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chèn các hình vẽ như mũi tên, hình tròn hoặc hình chữ nhật?",
    "options": {
      "A": "Insert Pictures",
      "B": "Insert Shapes",
      "C": "Animation Pane",
      "D": "Hyperlink"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Insert Shapes: lệnh chèn các hình vẽ như mũi tên, hình tròn hoặc hình chữ nhật.",
    "difficulty": "basic",
    "topic": "Insert Shapes"
  },
  {
    "id": "M5Q087",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide?",
    "options": {
      "A": "Text Box",
      "B": "Animations",
      "C": "Esc",
      "D": "Two Content"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Text Box: hộp văn bản dùng để đặt chữ ở vị trí linh hoạt trên slide.",
    "difficulty": "basic",
    "topic": "Text Box"
  },
  {
    "id": "M5Q088",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: kiểu chữ nghệ thuật dùng để tạo chữ nổi bật?",
    "options": {
      "A": "Text Box",
      "B": "Theme",
      "C": "WordArt",
      "D": "Slide"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là WordArt: kiểu chữ nghệ thuật dùng để tạo chữ nổi bật.",
    "difficulty": "basic",
    "topic": "WordArt"
  },
  {
    "id": "M5Q089",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ tạo sơ đồ trực quan như quy trình, chu kỳ hoặc phân cấp?",
    "options": {
      "A": "SmartArt",
      "B": "Fade Transition",
      "C": "Insert Audio",
      "D": "Two Content"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là SmartArt: công cụ tạo sơ đồ trực quan như quy trình, chu kỳ hoặc phân cấp.",
    "difficulty": "basic",
    "topic": "SmartArt"
  },
  {
    "id": "M5Q090",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu đồ dùng để trình bày số liệu trong slide?",
    "options": {
      "A": "Normal View",
      "B": "Chart",
      "C": "Exit Effect",
      "D": "Start On Click"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Chart: biểu đồ dùng để trình bày số liệu trong slide.",
    "difficulty": "basic",
    "topic": "Chart"
  },
  {
    "id": "M5Q091",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bảng dùng để trình bày dữ liệu theo hàng và cột trên slide?",
    "options": {
      "A": "Table",
      "B": "Transitions",
      "C": "Rehearse Timings",
      "D": "Two Content"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Table: bảng dùng để trình bày dữ liệu theo hàng và cột trên slide.",
    "difficulty": "basic",
    "topic": "Table"
  },
  {
    "id": "M5Q092",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: liên kết đến website, tệp hoặc slide khác?",
    "options": {
      "A": "Table",
      "B": "Crop Picture",
      "C": "Microsoft PowerPoint",
      "D": "Hyperlink"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Hyperlink: liên kết đến website, tệp hoặc slide khác.",
    "difficulty": "basic",
    "topic": "Hyperlink"
  },
  {
    "id": "M5Q093",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút hành động dùng để chuyển slide, mở liên kết hoặc chạy thao tác khi trình chiếu?",
    "options": {
      "A": "Group Objects",
      "B": "Action Button",
      "C": "SmartArt",
      "D": "Align Objects"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Action Button: nút hành động dùng để chuyển slide, mở liên kết hoặc chạy thao tác khi trình chiếu.",
    "difficulty": "basic",
    "topic": "Action Button"
  },
  {
    "id": "M5Q094",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hiệu ứng áp dụng cho đối tượng trên slide?",
    "options": {
      "A": "Animations",
      "B": "Morph",
      "C": "Motion Path",
      "D": "Align Objects"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Animations: hiệu ứng áp dụng cho đối tượng trên slide.",
    "difficulty": "basic",
    "topic": "Animations"
  },
  {
    "id": "M5Q095",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nhóm hiệu ứng làm đối tượng xuất hiện?",
    "options": {
      "A": "Rehearse Timings",
      "B": "Insert Audio",
      "C": "Record Slide Show",
      "D": "Entrance Effect"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Entrance Effect: nhóm hiệu ứng làm đối tượng xuất hiện.",
    "difficulty": "basic",
    "topic": "Entrance Effect"
  },
  {
    "id": "M5Q096",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nhóm hiệu ứng nhấn mạnh đối tượng đang có trên slide?",
    "options": {
      "A": "Emphasis Effect",
      "B": "Transitions",
      "C": "Esc",
      "D": "New Slide"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Emphasis Effect: nhóm hiệu ứng nhấn mạnh đối tượng đang có trên slide.",
    "difficulty": "basic",
    "topic": "Emphasis Effect"
  },
  {
    "id": "M5Q097",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nhóm hiệu ứng làm đối tượng biến mất khỏi slide?",
    "options": {
      "A": "Reading View",
      "B": "Exit Effect",
      "C": "Insert Shapes",
      "D": "Normal View"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Exit Effect: nhóm hiệu ứng làm đối tượng biến mất khỏi slide.",
    "difficulty": "basic",
    "topic": "Exit Effect"
  },
  {
    "id": "M5Q098",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hiệu ứng di chuyển đối tượng theo đường đi xác định?",
    "options": {
      "A": "Export PDF",
      "B": "Record Slide Show",
      "C": "Esc",
      "D": "Motion Path"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Motion Path: hiệu ứng di chuyển đối tượng theo đường đi xác định.",
    "difficulty": "basic",
    "topic": "Motion Path"
  },
  {
    "id": "M5Q099",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khung quản lý thứ tự và thời gian các hiệu ứng trên slide?",
    "options": {
      "A": "Action Button",
      "B": "Animation Pane",
      "C": "Text Box",
      "D": "Crop Picture"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Animation Pane: khung quản lý thứ tự và thời gian các hiệu ứng trên slide.",
    "difficulty": "basic",
    "topic": "Animation Pane"
  },
  {
    "id": "M5Q100",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tùy chọn hiệu ứng bắt đầu khi nhấp chuột?",
    "options": {
      "A": "Slide",
      "B": "Remove Background",
      "C": "Start On Click",
      "D": "Compress Media"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Start On Click: tùy chọn hiệu ứng bắt đầu khi nhấp chuột.",
    "difficulty": "basic",
    "topic": "Start On Click"
  },
  {
    "id": "M5Q101",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó?",
    "options": {
      "A": "Save As Video",
      "B": "Animations",
      "C": "Start With Previous",
      "D": "Action Button"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Start With Previous: tùy chọn hiệu ứng bắt đầu cùng hiệu ứng trước đó.",
    "difficulty": "basic",
    "topic": "Start With Previous"
  },
  {
    "id": "M5Q102",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó?",
    "options": {
      "A": "Start After Previous",
      "B": "Delay",
      "C": "Title and Content",
      "D": "F5"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Start After Previous: tùy chọn hiệu ứng bắt đầu sau hiệu ứng trước đó.",
    "difficulty": "basic",
    "topic": "Start After Previous"
  },
  {
    "id": "M5Q103",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khoảng thời gian diễn ra hiệu ứng?",
    "options": {
      "A": "Slide Sorter View",
      "B": "Record Slide Show",
      "C": "Duration",
      "D": "F5"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Duration: khoảng thời gian diễn ra hiệu ứng.",
    "difficulty": "basic",
    "topic": "Duration"
  },
  {
    "id": "M5Q104",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thời gian chờ trước khi hiệu ứng bắt đầu?",
    "options": {
      "A": "Animation Pane",
      "B": "Slide Sorter View",
      "C": "Delay",
      "D": "Presenter View"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Delay: thời gian chờ trước khi hiệu ứng bắt đầu.",
    "difficulty": "basic",
    "topic": "Delay"
  },
  {
    "id": "M5Q105",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hiệu ứng chuyển tiếp giữa các slide?",
    "options": {
      "A": "SmartArt",
      "B": "Start On Click",
      "C": "Delay",
      "D": "Transitions"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Transitions: hiệu ứng chuyển tiếp giữa các slide.",
    "difficulty": "basic",
    "topic": "Transitions"
  },
  {
    "id": "M5Q106",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide?",
    "options": {
      "A": "F5",
      "B": "Crop Picture",
      "C": "Apply To All",
      "D": "Start With Previous"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Apply To All: lệnh áp dụng hiệu ứng hoặc thiết lập cho tất cả slide.",
    "difficulty": "basic",
    "topic": "Apply To All"
  },
  {
    "id": "M5Q107",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng?",
    "options": {
      "A": "Fade Transition",
      "B": "Animations",
      "C": "Rehearse Timings",
      "D": "Morph"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Morph: hiệu ứng chuyển slide giúp tạo cảm giác biến đổi mượt giữa các đối tượng.",
    "difficulty": "basic",
    "topic": "Morph"
  },
  {
    "id": "M5Q108",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hiệu ứng chuyển slide mờ dần đơn giản và dễ nhìn?",
    "options": {
      "A": "Fade Transition",
      "B": "Slide Show View",
      "C": "Chart",
      "D": "Insert Video"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Fade Transition: hiệu ứng chuyển slide mờ dần đơn giản và dễ nhìn.",
    "difficulty": "basic",
    "topic": "Fade Transition"
  },
  {
    "id": "M5Q109",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vùng ghi chú dành cho người thuyết trình?",
    "options": {
      "A": "Reading View",
      "B": "Notes",
      "C": "Insert Audio",
      "D": "Text Box"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Notes: vùng ghi chú dành cho người thuyết trình.",
    "difficulty": "basic",
    "topic": "Notes"
  },
  {
    "id": "M5Q110",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ giúp người trình bày xem ghi chú, thời gian và slide kế tiếp?",
    "options": {
      "A": "Table",
      "B": "Motion Path",
      "C": "Exit Effect",
      "D": "Presenter View"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Presenter View: chế độ giúp người trình bày xem ghi chú, thời gian và slide kế tiếp.",
    "difficulty": "basic",
    "topic": "Presenter View"
  },
  {
    "id": "M5Q111",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh ẩn slide để không hiển thị khi trình chiếu?",
    "options": {
      "A": "Slide Size",
      "B": "Group Objects",
      "C": "Crop Picture",
      "D": "Hide Slide"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Hide Slide: lệnh ẩn slide để không hiển thị khi trình chiếu.",
    "difficulty": "basic",
    "topic": "Hide Slide"
  },
  {
    "id": "M5Q112",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng luyện tập và ghi thời gian trình chiếu cho từng slide?",
    "options": {
      "A": "Entrance Effect",
      "B": "Rehearse Timings",
      "C": "Animation Pane",
      "D": "Presenter View"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Rehearse Timings: chức năng luyện tập và ghi thời gian trình chiếu cho từng slide.",
    "difficulty": "basic",
    "topic": "Rehearse Timings"
  },
  {
    "id": "M5Q113",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng ghi lại lời thuyết trình hoặc thao tác trình chiếu?",
    "options": {
      "A": "Record Slide Show",
      "B": "Export PDF",
      "C": "Delete Slide",
      "D": "Two Content"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Record Slide Show: chức năng ghi lại lời thuyết trình hoặc thao tác trình chiếu.",
    "difficulty": "basic",
    "topic": "Record Slide Show"
  },
  {
    "id": "M5Q114",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng xuất bài trình chiếu sang định dạng PDF?",
    "options": {
      "A": "Apply To All",
      "B": "Animation Pane",
      "C": "Start On Click",
      "D": "Export PDF"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Export PDF: chức năng xuất bài trình chiếu sang định dạng PDF.",
    "difficulty": "basic",
    "topic": "Export PDF"
  },
  {
    "id": "M5Q115",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng lưu bài trình chiếu thành tệp video?",
    "options": {
      "A": "Insert Pictures",
      "B": "Save As Video",
      "C": "Slide Show View",
      "D": "Insert Video"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Save As Video: chức năng lưu bài trình chiếu thành tệp video.",
    "difficulty": "basic",
    "topic": "Save As Video"
  },
  {
    "id": "M5Q116",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu?",
    "options": {
      "A": "Compress Media",
      "B": "Presenter View",
      "C": "Chart",
      "D": "Microsoft PowerPoint"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Compress Media: chức năng giảm dung lượng các tệp âm thanh hoặc video trong bài trình chiếu.",
    "difficulty": "basic",
    "topic": "Compress Media"
  },
  {
    "id": "M5Q117",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Trong Sử dụng trình chiếu cơ bản: Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh cắt bớt phần không cần thiết của hình ảnh?",
    "options": {
      "A": "Insert Pictures",
      "B": "Title Slide",
      "C": "Crop Picture",
      "D": "Hyperlink"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Crop Picture: lệnh cắt bớt phần không cần thiết của hình ảnh.",
    "difficulty": "basic",
    "topic": "Crop Picture"
  },
  {
    "id": "M5Q118",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: công cụ xóa nền khỏi hình ảnh?",
    "options": {
      "A": "Remove Background",
      "B": "Presenter View",
      "C": "Slide Size",
      "D": "Duration"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Remove Background: công cụ xóa nền khỏi hình ảnh.",
    "difficulty": "basic",
    "topic": "Remove Background"
  },
  {
    "id": "M5Q119",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh căn chỉnh các đối tượng trên slide?",
    "options": {
      "A": "Align Objects",
      "B": "Variant",
      "C": "Slide",
      "D": "Transitions"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Align Objects: lệnh căn chỉnh các đối tượng trên slide.",
    "difficulty": "basic",
    "topic": "Align Objects"
  },
  {
    "id": "M5Q120",
    "module": 5,
    "moduleName": "Sử dụng trình chiếu cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau?",
    "options": {
      "A": "Morph",
      "B": "Group Objects",
      "C": "Delay",
      "D": "Apply To All"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Group Objects: lệnh nhóm nhiều đối tượng để di chuyển hoặc định dạng cùng nhau.",
    "difficulty": "basic",
    "topic": "Group Objects"
  },
  {
    "id": "M6Q001",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Trình duyệt web?",
    "options": {
      "A": "giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP",
      "B": "phần mềm dùng để truy cập và hiển thị các trang web",
      "C": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn",
      "D": "trường nhập địa chỉ người nhận chính trong email"
    },
    "correctAnswer": "B",
    "explanation": "Trình duyệt web là phần mềm dùng để truy cập và hiển thị các trang web.",
    "difficulty": "basic",
    "topic": "Trình duyệt web"
  },
  {
    "id": "M6Q002",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Google Chrome?",
    "options": {
      "A": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "B": "một trình duyệt web phổ biến",
      "C": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn",
      "D": "danh sách các trang web đã truy cập trước đó"
    },
    "correctAnswer": "B",
    "explanation": "Google Chrome là một trình duyệt web phổ biến.",
    "difficulty": "basic",
    "topic": "Google Chrome"
  },
  {
    "id": "M6Q003",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Microsoft Edge?",
    "options": {
      "A": "chức năng tự động phân loại hoặc xử lý email theo điều kiện",
      "B": "việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet",
      "C": "trình duyệt web do Microsoft phát triển",
      "D": "nơi lưu thông tin liên hệ để gửi email nhanh hơn"
    },
    "correctAnswer": "C",
    "explanation": "Microsoft Edge là trình duyệt web do Microsoft phát triển.",
    "difficulty": "basic",
    "topic": "Microsoft Edge"
  },
  {
    "id": "M6Q004",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Mozilla Firefox?",
    "options": {
      "A": "một trình duyệt web mã nguồn mở phổ biến",
      "B": "dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google",
      "C": "thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ",
      "D": "quyền của tác giả hoặc chủ sở hữu đối với nội dung số"
    },
    "correctAnswer": "A",
    "explanation": "Mozilla Firefox là một trình duyệt web mã nguồn mở phổ biến.",
    "difficulty": "basic",
    "topic": "Mozilla Firefox"
  },
  {
    "id": "M6Q005",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Thanh địa chỉ?",
    "options": {
      "A": "việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet",
      "B": "nút quay lại trang web đã xem trước đó",
      "C": "vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm",
      "D": "thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến"
    },
    "correctAnswer": "C",
    "explanation": "Thanh địa chỉ là vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm.",
    "difficulty": "basic",
    "topic": "Thanh địa chỉ"
  },
  {
    "id": "M6Q006",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Trang chủ trình duyệt?",
    "options": {
      "A": "trang web được mở mặc định khi khởi động trình duyệt",
      "B": "thao tác tải tệp từ Internet về máy tính",
      "C": "quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet",
      "D": "toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định"
    },
    "correctAnswer": "A",
    "explanation": "Trang chủ trình duyệt là trang web được mở mặc định khi khởi động trình duyệt.",
    "difficulty": "basic",
    "topic": "Trang chủ trình duyệt"
  },
  {
    "id": "M6Q007",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Tab?",
    "options": {
      "A": "một trình duyệt web mã nguồn mở phổ biến",
      "B": "lệnh chuyển tiếp email cho người khác",
      "C": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình",
      "D": "thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ"
    },
    "correctAnswer": "D",
    "explanation": "Tab là thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ.",
    "difficulty": "basic",
    "topic": "Tab"
  },
  {
    "id": "M6Q008",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Refresh?",
    "options": {
      "A": "quyền của tác giả hoặc chủ sở hữu đối với nội dung số",
      "B": "nơi lưu thông tin liên hệ để gửi email nhanh hơn",
      "C": "lệnh tải lại trang web hiện tại",
      "D": "một trình duyệt web mã nguồn mở phổ biến"
    },
    "correctAnswer": "C",
    "explanation": "Refresh là lệnh tải lại trang web hiện tại.",
    "difficulty": "basic",
    "topic": "Refresh"
  },
  {
    "id": "M6Q009",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Back?",
    "options": {
      "A": "nút quay lại trang web đã xem trước đó",
      "B": "địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền",
      "C": "phần mềm dùng để truy cập và hiển thị các trang web",
      "D": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy"
    },
    "correctAnswer": "A",
    "explanation": "Back là nút quay lại trang web đã xem trước đó.",
    "difficulty": "basic",
    "topic": "Back"
  },
  {
    "id": "M6Q010",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Nút Forward?",
    "options": {
      "A": "lệnh tải lại trang web hiện tại",
      "B": "dòng chủ đề nêu nội dung chính của email",
      "C": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "D": "nút đi tới trang web sau trong lịch sử duyệt"
    },
    "correctAnswer": "D",
    "explanation": "Nút Forward là nút đi tới trang web sau trong lịch sử duyệt.",
    "difficulty": "basic",
    "topic": "Nút Forward"
  },
  {
    "id": "M6Q011",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Bookmark/Favorites?",
    "options": {
      "A": "chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh",
      "B": "tên dễ nhớ đại diện cho địa chỉ website",
      "C": "dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn",
      "D": "lệnh trả lời tất cả người tham gia trong email"
    },
    "correctAnswer": "A",
    "explanation": "Bookmark/Favorites là chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh.",
    "difficulty": "basic",
    "topic": "Bookmark/Favorites"
  },
  {
    "id": "M6Q012",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về History?",
    "options": {
      "A": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "B": "thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ",
      "C": "danh sách các trang web đã truy cập trước đó",
      "D": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau"
    },
    "correctAnswer": "C",
    "explanation": "History là danh sách các trang web đã truy cập trước đó.",
    "difficulty": "basic",
    "topic": "History"
  },
  {
    "id": "M6Q013",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Download?",
    "options": {
      "A": "thao tác tải tệp từ Internet về máy tính",
      "B": "nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin",
      "C": "một trình duyệt web mã nguồn mở phổ biến",
      "D": "quyền cho phép người khác thay đổi nội dung được chia sẻ"
    },
    "correctAnswer": "A",
    "explanation": "Download là thao tác tải tệp từ Internet về máy tính.",
    "difficulty": "basic",
    "topic": "Download"
  },
  {
    "id": "M6Q014",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Upload?",
    "options": {
      "A": "phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ",
      "B": "thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến",
      "C": "lệnh tải lại trang web hiện tại",
      "D": "dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn"
    },
    "correctAnswer": "B",
    "explanation": "Upload là thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến.",
    "difficulty": "basic",
    "topic": "Upload"
  },
  {
    "id": "M6Q015",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Trong Sử dụng Internet cơ bản: Nội dung nào đúng nhất về URL?",
    "options": {
      "A": "cách tìm chính xác một cụm từ trên công cụ tìm kiếm",
      "B": "dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản",
      "C": "địa chỉ của một tài nguyên hoặc trang web trên Internet",
      "D": "trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này"
    },
    "correctAnswer": "C",
    "explanation": "URL là địa chỉ của một tài nguyên hoặc trang web trên Internet.",
    "difficulty": "basic",
    "topic": "URL"
  },
  {
    "id": "M6Q016",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Trong Sử dụng Internet cơ bản: Nội dung nào đúng nhất về Tên miền?",
    "options": {
      "A": "nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin",
      "B": "dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google",
      "C": "tên dễ nhớ đại diện cho địa chỉ website",
      "D": "dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản"
    },
    "correctAnswer": "C",
    "explanation": "Tên miền là tên dễ nhớ đại diện cho địa chỉ website.",
    "difficulty": "basic",
    "topic": "Tên miền"
  },
  {
    "id": "M6Q017",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Trong Sử dụng Internet cơ bản: Nội dung nào đúng nhất về HTTPS?",
    "options": {
      "A": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình",
      "B": "tệp đính kèm được gửi cùng email",
      "C": "nút quay lại trang web đã xem trước đó",
      "D": "giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP"
    },
    "correctAnswer": "D",
    "explanation": "HTTPS là giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP.",
    "difficulty": "basic",
    "topic": "HTTPS"
  },
  {
    "id": "M6Q018",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Ổ khóa trên trình duyệt?",
    "options": {
      "A": "phần mềm dùng để truy cập và hiển thị các trang web",
      "B": "lệnh trả lời tất cả người tham gia trong email",
      "C": "phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ",
      "D": "biểu tượng thường cho biết kết nối đến website đang được mã hóa"
    },
    "correctAnswer": "D",
    "explanation": "Ổ khóa trên trình duyệt là biểu tượng thường cho biết kết nối đến website đang được mã hóa.",
    "difficulty": "basic",
    "topic": "Ổ khóa trên trình duyệt"
  },
  {
    "id": "M6Q019",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Công cụ tìm kiếm?",
    "options": {
      "A": "dòng chủ đề nêu nội dung chính của email",
      "B": "nút đi tới trang web sau trong lịch sử duyệt",
      "C": "phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh",
      "D": "dịch vụ giúp người dùng tìm thông tin trên Internet bằng từ khóa"
    },
    "correctAnswer": "D",
    "explanation": "Công cụ tìm kiếm là dịch vụ giúp người dùng tìm thông tin trên Internet bằng từ khóa.",
    "difficulty": "basic",
    "topic": "Công cụ tìm kiếm"
  },
  {
    "id": "M6Q020",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Từ khóa tìm kiếm?",
    "options": {
      "A": "biểu tượng thường cho biết kết nối đến website đang được mã hóa",
      "B": "dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản",
      "C": "từ hoặc cụm từ nhập vào công cụ tìm kiếm để tìm thông tin",
      "D": "một trình duyệt web phổ biến"
    },
    "correctAnswer": "C",
    "explanation": "Từ khóa tìm kiếm là từ hoặc cụm từ nhập vào công cụ tìm kiếm để tìm thông tin.",
    "difficulty": "basic",
    "topic": "Từ khóa tìm kiếm"
  },
  {
    "id": "M6Q021",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Dấu ngoặc kép trong tìm kiếm?",
    "options": {
      "A": "thư rác hoặc thư không mong muốn",
      "B": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "C": "nút quay lại trang web đã xem trước đó",
      "D": "cách tìm chính xác một cụm từ trên công cụ tìm kiếm"
    },
    "correctAnswer": "D",
    "explanation": "Dấu ngoặc kép trong tìm kiếm là cách tìm chính xác một cụm từ trên công cụ tìm kiếm.",
    "difficulty": "basic",
    "topic": "Dấu ngoặc kép trong tìm kiếm"
  },
  {
    "id": "M6Q022",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Toán tử site:?",
    "options": {
      "A": "bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn",
      "B": "quyền cho phép người khác thay đổi nội dung được chia sẻ",
      "C": "toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định",
      "D": "danh sách các trang web đã truy cập trước đó"
    },
    "correctAnswer": "C",
    "explanation": "Toán tử site: là toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định.",
    "difficulty": "basic",
    "topic": "Toán tử site:"
  },
  {
    "id": "M6Q023",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Toán tử filetype:?",
    "options": {
      "A": "toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx",
      "B": "nút quay lại trang web đã xem trước đó",
      "C": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "D": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau"
    },
    "correctAnswer": "A",
    "explanation": "Toán tử filetype: là toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx.",
    "difficulty": "basic",
    "topic": "Toán tử filetype:"
  },
  {
    "id": "M6Q024",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Email?",
    "options": {
      "A": "chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh",
      "B": "dịch vụ lưu trữ đám mây của Microsoft",
      "C": "dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet",
      "D": "biểu tượng thường cho biết kết nối đến website đang được mã hóa"
    },
    "correctAnswer": "C",
    "explanation": "Email là dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet.",
    "difficulty": "basic",
    "topic": "Email"
  },
  {
    "id": "M6Q025",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Địa chỉ email?",
    "options": {
      "A": "chức năng tự động phân loại hoặc xử lý email theo điều kiện",
      "B": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "C": "địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền",
      "D": "trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này"
    },
    "correctAnswer": "C",
    "explanation": "Địa chỉ email là địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền.",
    "difficulty": "basic",
    "topic": "Địa chỉ email"
  },
  {
    "id": "M6Q026",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về To?",
    "options": {
      "A": "phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ",
      "B": "việc nâng cấp trình duyệt để vá lỗi, tăng bảo mật và cải thiện tính năng",
      "C": "lệnh trả lời tất cả người tham gia trong email",
      "D": "trường nhập địa chỉ người nhận chính trong email"
    },
    "correctAnswer": "D",
    "explanation": "To là trường nhập địa chỉ người nhận chính trong email.",
    "difficulty": "basic",
    "topic": "To"
  },
  {
    "id": "M6Q027",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Cc?",
    "options": {
      "A": "địa chỉ của một tài nguyên hoặc trang web trên Internet",
      "B": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "C": "nơi lưu thông tin liên hệ để gửi email nhanh hơn",
      "D": "trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này"
    },
    "correctAnswer": "D",
    "explanation": "Cc là trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này.",
    "difficulty": "basic",
    "topic": "Cc"
  },
  {
    "id": "M6Q028",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Bcc?",
    "options": {
      "A": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "B": "từ hoặc cụm từ nhập vào công cụ tìm kiếm để tìm thông tin",
      "C": "tên dễ nhớ đại diện cho địa chỉ website",
      "D": "quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ"
    },
    "correctAnswer": "A",
    "explanation": "Bcc là trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau.",
    "difficulty": "basic",
    "topic": "Bcc"
  },
  {
    "id": "M6Q029",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Subject?",
    "options": {
      "A": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn",
      "B": "mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt",
      "C": "đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường",
      "D": "dòng chủ đề nêu nội dung chính của email"
    },
    "correctAnswer": "D",
    "explanation": "Subject là dòng chủ đề nêu nội dung chính của email.",
    "difficulty": "basic",
    "topic": "Subject"
  },
  {
    "id": "M6Q030",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Attachment?",
    "options": {
      "A": "dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive",
      "B": "email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản",
      "C": "tệp đính kèm được gửi cùng email",
      "D": "chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ"
    },
    "correctAnswer": "C",
    "explanation": "Attachment là tệp đính kèm được gửi cùng email.",
    "difficulty": "basic",
    "topic": "Attachment"
  },
  {
    "id": "M6Q031",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Reply?",
    "options": {
      "A": "giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP",
      "B": "thao tác tải tệp từ Internet về máy tính",
      "C": "địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền",
      "D": "lệnh trả lời người gửi email"
    },
    "correctAnswer": "D",
    "explanation": "Reply là lệnh trả lời người gửi email.",
    "difficulty": "basic",
    "topic": "Reply"
  },
  {
    "id": "M6Q032",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Reply All?",
    "options": {
      "A": "dòng chủ đề nêu nội dung chính của email",
      "B": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "C": "lệnh trả lời tất cả người tham gia trong email",
      "D": "thao tác tải tệp từ Internet về máy tính"
    },
    "correctAnswer": "C",
    "explanation": "Reply All là lệnh trả lời tất cả người tham gia trong email.",
    "difficulty": "basic",
    "topic": "Reply All"
  },
  {
    "id": "M6Q033",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Forward email?",
    "options": {
      "A": "địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền",
      "B": "giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP",
      "C": "lệnh chuyển tiếp email cho người khác",
      "D": "phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh"
    },
    "correctAnswer": "C",
    "explanation": "Forward email là lệnh chuyển tiếp email cho người khác.",
    "difficulty": "basic",
    "topic": "Forward email"
  },
  {
    "id": "M6Q034",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Spam?",
    "options": {
      "A": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình",
      "B": "trang web được mở mặc định khi khởi động trình duyệt",
      "C": "thư rác hoặc thư không mong muốn",
      "D": "chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ"
    },
    "correctAnswer": "C",
    "explanation": "Spam là thư rác hoặc thư không mong muốn.",
    "difficulty": "basic",
    "topic": "Spam"
  },
  {
    "id": "M6Q035",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Phishing email?",
    "options": {
      "A": "toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định",
      "B": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "C": "email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản",
      "D": "vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm"
    },
    "correctAnswer": "C",
    "explanation": "Phishing email là email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản.",
    "difficulty": "basic",
    "topic": "Phishing email"
  },
  {
    "id": "M6Q036",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Mật khẩu mạnh?",
    "options": {
      "A": "mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt",
      "B": "địa chỉ của một tài nguyên hoặc trang web trên Internet",
      "C": "dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google",
      "D": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến"
    },
    "correctAnswer": "A",
    "explanation": "Mật khẩu mạnh là mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt.",
    "difficulty": "basic",
    "topic": "Mật khẩu mạnh"
  },
  {
    "id": "M6Q037",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Xác thực hai bước?",
    "options": {
      "A": "phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh",
      "B": "khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân",
      "C": "dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet",
      "D": "lệnh trả lời tất cả người tham gia trong email"
    },
    "correctAnswer": "A",
    "explanation": "Xác thực hai bước là phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh.",
    "difficulty": "basic",
    "topic": "Xác thực hai bước"
  },
  {
    "id": "M6Q038",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Cookie?",
    "options": {
      "A": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "B": "địa chỉ của một tài nguyên hoặc trang web trên Internet",
      "C": "dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn",
      "D": "nút quay lại trang web đã xem trước đó"
    },
    "correctAnswer": "C",
    "explanation": "Cookie là dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn.",
    "difficulty": "basic",
    "topic": "Cookie"
  },
  {
    "id": "M6Q039",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Cache trình duyệt?",
    "options": {
      "A": "đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường",
      "B": "bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn",
      "C": "địa chỉ của một tài nguyên hoặc trang web trên Internet",
      "D": "chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ"
    },
    "correctAnswer": "B",
    "explanation": "Cache trình duyệt là bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn.",
    "difficulty": "basic",
    "topic": "Cache trình duyệt"
  },
  {
    "id": "M6Q040",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Private Browsing?",
    "options": {
      "A": "chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ",
      "B": "mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt",
      "C": "một trình duyệt web mã nguồn mở phổ biến",
      "D": "dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản"
    },
    "correctAnswer": "A",
    "explanation": "Private Browsing là chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ.",
    "difficulty": "basic",
    "topic": "Private Browsing"
  },
  {
    "id": "M6Q041",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Cloud storage?",
    "options": {
      "A": "quyền của tác giả hoặc chủ sở hữu đối với nội dung số",
      "B": "email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản",
      "C": "dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive",
      "D": "quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ"
    },
    "correctAnswer": "C",
    "explanation": "Cloud storage là dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive.",
    "difficulty": "basic",
    "topic": "Cloud storage"
  },
  {
    "id": "M6Q042",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Google Drive?",
    "options": {
      "A": "dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google",
      "B": "dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive",
      "C": "lệnh trả lời người gửi email",
      "D": "cách tìm chính xác một cụm từ trên công cụ tìm kiếm"
    },
    "correctAnswer": "A",
    "explanation": "Google Drive là dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google.",
    "difficulty": "basic",
    "topic": "Google Drive"
  },
  {
    "id": "M6Q043",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về OneDrive?",
    "options": {
      "A": "danh sách các trang web đã truy cập trước đó",
      "B": "khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân",
      "C": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn",
      "D": "dịch vụ lưu trữ đám mây của Microsoft"
    },
    "correctAnswer": "D",
    "explanation": "OneDrive là dịch vụ lưu trữ đám mây của Microsoft.",
    "difficulty": "basic",
    "topic": "OneDrive"
  },
  {
    "id": "M6Q044",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Share link?",
    "options": {
      "A": "dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet",
      "B": "toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx",
      "C": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "D": "quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet"
    },
    "correctAnswer": "C",
    "explanation": "Share link là liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến.",
    "difficulty": "basic",
    "topic": "Share link"
  },
  {
    "id": "M6Q045",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Quyền xem?",
    "options": {
      "A": "trình duyệt web do Microsoft phát triển",
      "B": "nơi lưu thông tin liên hệ để gửi email nhanh hơn",
      "C": "nút quay lại trang web đã xem trước đó",
      "D": "quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ"
    },
    "correctAnswer": "D",
    "explanation": "Quyền xem là quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ.",
    "difficulty": "basic",
    "topic": "Quyền xem"
  },
  {
    "id": "M6Q046",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Quyền chỉnh sửa?",
    "options": {
      "A": "chức năng tự động phân loại hoặc xử lý email theo điều kiện",
      "B": "trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này",
      "C": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "D": "quyền cho phép người khác thay đổi nội dung được chia sẻ"
    },
    "correctAnswer": "D",
    "explanation": "Quyền chỉnh sửa là quyền cho phép người khác thay đổi nội dung được chia sẻ.",
    "difficulty": "basic",
    "topic": "Quyền chỉnh sửa"
  },
  {
    "id": "M6Q047",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Mạng xã hội?",
    "options": {
      "A": "thư rác hoặc thư không mong muốn",
      "B": "chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh",
      "C": "nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin",
      "D": "quyền cho phép người khác thay đổi nội dung được chia sẻ"
    },
    "correctAnswer": "C",
    "explanation": "Mạng xã hội là nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin.",
    "difficulty": "basic",
    "topic": "Mạng xã hội"
  },
  {
    "id": "M6Q048",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Thông tin cá nhân?",
    "options": {
      "A": "dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn",
      "B": "dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản",
      "C": "địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền",
      "D": "phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ"
    },
    "correctAnswer": "B",
    "explanation": "Thông tin cá nhân là dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản.",
    "difficulty": "basic",
    "topic": "Thông tin cá nhân"
  },
  {
    "id": "M6Q049",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Quyền riêng tư?",
    "options": {
      "A": "quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ",
      "B": "khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân",
      "C": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn",
      "D": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau"
    },
    "correctAnswer": "B",
    "explanation": "Quyền riêng tư là khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân.",
    "difficulty": "basic",
    "topic": "Quyền riêng tư"
  },
  {
    "id": "M6Q050",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Bản quyền số?",
    "options": {
      "A": "lệnh tải lại trang web hiện tại",
      "B": "quyền của tác giả hoặc chủ sở hữu đối với nội dung số",
      "C": "dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive",
      "D": "biểu tượng thường cho biết kết nối đến website đang được mã hóa"
    },
    "correctAnswer": "B",
    "explanation": "Bản quyền số là quyền của tác giả hoặc chủ sở hữu đối với nội dung số.",
    "difficulty": "basic",
    "topic": "Bản quyền số"
  },
  {
    "id": "M6Q051",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Trích dẫn nguồn?",
    "options": {
      "A": "lệnh trả lời tất cả người tham gia trong email",
      "B": "liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến",
      "C": "lệnh chuyển tiếp email cho người khác",
      "D": "việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet"
    },
    "correctAnswer": "D",
    "explanation": "Trích dẫn nguồn là việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet.",
    "difficulty": "basic",
    "topic": "Trích dẫn nguồn"
  },
  {
    "id": "M6Q052",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Tải phần mềm an toàn?",
    "options": {
      "A": "bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn",
      "B": "thư rác hoặc thư không mong muốn",
      "C": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "D": "biểu tượng thường cho biết kết nối đến website đang được mã hóa"
    },
    "correctAnswer": "C",
    "explanation": "Tải phần mềm an toàn là tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy.",
    "difficulty": "basic",
    "topic": "Tải phần mềm an toàn"
  },
  {
    "id": "M6Q053",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Liên kết đáng ngờ?",
    "options": {
      "A": "vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm",
      "B": "một trình duyệt web mã nguồn mở phổ biến",
      "C": "đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường",
      "D": "lệnh tải lại trang web hiện tại"
    },
    "correctAnswer": "C",
    "explanation": "Liên kết đáng ngờ là đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường.",
    "difficulty": "basic",
    "topic": "Liên kết đáng ngờ"
  },
  {
    "id": "M6Q054",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Cập nhật trình duyệt?",
    "options": {
      "A": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình",
      "B": "quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet",
      "C": "bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn",
      "D": "việc nâng cấp trình duyệt để vá lỗi, tăng bảo mật và cải thiện tính năng"
    },
    "correctAnswer": "D",
    "explanation": "Cập nhật trình duyệt là việc nâng cấp trình duyệt để vá lỗi, tăng bảo mật và cải thiện tính năng.",
    "difficulty": "basic",
    "topic": "Cập nhật trình duyệt"
  },
  {
    "id": "M6Q055",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Netiquette?",
    "options": {
      "A": "email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản",
      "B": "quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet",
      "C": "biểu tượng thường cho biết kết nối đến website đang được mã hóa",
      "D": "quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ"
    },
    "correctAnswer": "B",
    "explanation": "Netiquette là quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet.",
    "difficulty": "basic",
    "topic": "Netiquette"
  },
  {
    "id": "M6Q056",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Họp trực tuyến?",
    "options": {
      "A": "dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn",
      "B": "vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm",
      "C": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình",
      "D": "biểu tượng thường cho biết kết nối đến website đang được mã hóa"
    },
    "correctAnswer": "C",
    "explanation": "Họp trực tuyến là hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình.",
    "difficulty": "basic",
    "topic": "Họp trực tuyến"
  },
  {
    "id": "M6Q057",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Chữ ký email?",
    "options": {
      "A": "toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx",
      "B": "phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ",
      "C": "thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến",
      "D": "hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình"
    },
    "correctAnswer": "B",
    "explanation": "Chữ ký email là phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ.",
    "difficulty": "basic",
    "topic": "Chữ ký email"
  },
  {
    "id": "M6Q058",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Lọc thư?",
    "options": {
      "A": "dòng chủ đề nêu nội dung chính của email",
      "B": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "C": "trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau",
      "D": "chức năng tự động phân loại hoặc xử lý email theo điều kiện"
    },
    "correctAnswer": "D",
    "explanation": "Lọc thư là chức năng tự động phân loại hoặc xử lý email theo điều kiện.",
    "difficulty": "basic",
    "topic": "Lọc thư"
  },
  {
    "id": "M6Q059",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Danh bạ email?",
    "options": {
      "A": "lệnh tải lại trang web hiện tại",
      "B": "nơi lưu thông tin liên hệ để gửi email nhanh hơn",
      "C": "dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet",
      "D": "chức năng tự động phân loại hoặc xử lý email theo điều kiện"
    },
    "correctAnswer": "B",
    "explanation": "Danh bạ email là nơi lưu thông tin liên hệ để gửi email nhanh hơn.",
    "difficulty": "basic",
    "topic": "Danh bạ email"
  },
  {
    "id": "M6Q060",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Nội dung nào đúng nhất về Mã độc từ Internet?",
    "options": {
      "A": "nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin",
      "B": "toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx",
      "C": "tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy",
      "D": "phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn"
    },
    "correctAnswer": "D",
    "explanation": "Mã độc từ Internet là phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn.",
    "difficulty": "basic",
    "topic": "Mã độc từ Internet"
  },
  {
    "id": "M6Q061",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm dùng để truy cập và hiển thị các trang web?",
    "options": {
      "A": "URL",
      "B": "Chữ ký email",
      "C": "Cập nhật trình duyệt",
      "D": "Trình duyệt web"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Trình duyệt web: phần mềm dùng để truy cập và hiển thị các trang web.",
    "difficulty": "basic",
    "topic": "Trình duyệt web"
  },
  {
    "id": "M6Q062",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: một trình duyệt web phổ biến?",
    "options": {
      "A": "Quyền riêng tư",
      "B": "Share link",
      "C": "Tải phần mềm an toàn",
      "D": "Google Chrome"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Google Chrome: một trình duyệt web phổ biến.",
    "difficulty": "basic",
    "topic": "Google Chrome"
  },
  {
    "id": "M6Q063",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trình duyệt web do Microsoft phát triển?",
    "options": {
      "A": "Địa chỉ email",
      "B": "Trình duyệt web",
      "C": "HTTPS",
      "D": "Microsoft Edge"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Microsoft Edge: trình duyệt web do Microsoft phát triển.",
    "difficulty": "basic",
    "topic": "Microsoft Edge"
  },
  {
    "id": "M6Q064",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: một trình duyệt web mã nguồn mở phổ biến?",
    "options": {
      "A": "Mozilla Firefox",
      "B": "Trích dẫn nguồn",
      "C": "Cookie",
      "D": "Lọc thư"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Mozilla Firefox: một trình duyệt web mã nguồn mở phổ biến.",
    "difficulty": "basic",
    "topic": "Mozilla Firefox"
  },
  {
    "id": "M6Q065",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm?",
    "options": {
      "A": "Forward email",
      "B": "Thanh địa chỉ",
      "C": "Subject",
      "D": "Bcc"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Thanh địa chỉ: vị trí trên trình duyệt để nhập URL hoặc từ khóa tìm kiếm.",
    "difficulty": "basic",
    "topic": "Thanh địa chỉ"
  },
  {
    "id": "M6Q066",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trang web được mở mặc định khi khởi động trình duyệt?",
    "options": {
      "A": "Subject",
      "B": "Refresh",
      "C": "Trang chủ trình duyệt",
      "D": "Danh bạ email"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Trang chủ trình duyệt: trang web được mở mặc định khi khởi động trình duyệt.",
    "difficulty": "basic",
    "topic": "Trang chủ trình duyệt"
  },
  {
    "id": "M6Q067",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ?",
    "options": {
      "A": "Quyền riêng tư",
      "B": "Tab",
      "C": "Dấu ngoặc kép trong tìm kiếm",
      "D": "Cc"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Tab: thẻ trình duyệt cho phép mở nhiều trang web trong cùng một cửa sổ.",
    "difficulty": "basic",
    "topic": "Tab"
  },
  {
    "id": "M6Q068",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh tải lại trang web hiện tại?",
    "options": {
      "A": "Quyền chỉnh sửa",
      "B": "Thanh địa chỉ",
      "C": "Refresh",
      "D": "Cookie"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Refresh: lệnh tải lại trang web hiện tại.",
    "difficulty": "basic",
    "topic": "Refresh"
  },
  {
    "id": "M6Q069",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút quay lại trang web đã xem trước đó?",
    "options": {
      "A": "Forward email",
      "B": "Back",
      "C": "Bản quyền số",
      "D": "Lọc thư"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Back: nút quay lại trang web đã xem trước đó.",
    "difficulty": "basic",
    "topic": "Back"
  },
  {
    "id": "M6Q070",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nút đi tới trang web sau trong lịch sử duyệt?",
    "options": {
      "A": "Bookmark/Favorites",
      "B": "Nút Forward",
      "C": "Toán tử filetype:",
      "D": "Attachment"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Nút Forward: nút đi tới trang web sau trong lịch sử duyệt.",
    "difficulty": "basic",
    "topic": "Nút Forward"
  },
  {
    "id": "M6Q071",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh?",
    "options": {
      "A": "Cập nhật trình duyệt",
      "B": "Bookmark/Favorites",
      "C": "Mạng xã hội",
      "D": "Download"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Bookmark/Favorites: chức năng lưu địa chỉ trang web yêu thích để truy cập nhanh.",
    "difficulty": "basic",
    "topic": "Bookmark/Favorites"
  },
  {
    "id": "M6Q072",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: danh sách các trang web đã truy cập trước đó?",
    "options": {
      "A": "Họp trực tuyến",
      "B": "History",
      "C": "Tab",
      "D": "Thanh địa chỉ"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là History: danh sách các trang web đã truy cập trước đó.",
    "difficulty": "basic",
    "topic": "History"
  },
  {
    "id": "M6Q073",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thao tác tải tệp từ Internet về máy tính?",
    "options": {
      "A": "Chữ ký email",
      "B": "Download",
      "C": "Xác thực hai bước",
      "D": "Mạng xã hội"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Download: thao tác tải tệp từ Internet về máy tính.",
    "difficulty": "basic",
    "topic": "Download"
  },
  {
    "id": "M6Q074",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến?",
    "options": {
      "A": "Phishing email",
      "B": "Toán tử site:",
      "C": "Chữ ký email",
      "D": "Upload"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Upload: thao tác đưa tệp từ máy tính lên Internet hoặc dịch vụ trực tuyến.",
    "difficulty": "basic",
    "topic": "Upload"
  },
  {
    "id": "M6Q075",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ của một tài nguyên hoặc trang web trên Internet?",
    "options": {
      "A": "Bcc",
      "B": "URL",
      "C": "Tab",
      "D": "Lọc thư"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là URL: địa chỉ của một tài nguyên hoặc trang web trên Internet.",
    "difficulty": "basic",
    "topic": "URL"
  },
  {
    "id": "M6Q076",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tên dễ nhớ đại diện cho địa chỉ website?",
    "options": {
      "A": "Cloud storage",
      "B": "Trích dẫn nguồn",
      "C": "Bookmark/Favorites",
      "D": "Tên miền"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Tên miền: tên dễ nhớ đại diện cho địa chỉ website.",
    "difficulty": "basic",
    "topic": "Tên miền"
  },
  {
    "id": "M6Q077",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP?",
    "options": {
      "A": "Thanh địa chỉ",
      "B": "Email",
      "C": "HTTPS",
      "D": "Toán tử filetype:"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là HTTPS: giao thức web có mã hóa giúp bảo vệ dữ liệu truyền qua mạng tốt hơn HTTP.",
    "difficulty": "basic",
    "topic": "HTTPS"
  },
  {
    "id": "M6Q078",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: biểu tượng thường cho biết kết nối đến website đang được mã hóa?",
    "options": {
      "A": "Ổ khóa trên trình duyệt",
      "B": "Phishing email",
      "C": "Nút Forward",
      "D": "OneDrive"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Ổ khóa trên trình duyệt: biểu tượng thường cho biết kết nối đến website đang được mã hóa.",
    "difficulty": "basic",
    "topic": "Ổ khóa trên trình duyệt"
  },
  {
    "id": "M6Q079",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dịch vụ giúp người dùng tìm thông tin trên Internet bằng từ khóa?",
    "options": {
      "A": "Chữ ký email",
      "B": "Spam",
      "C": "Công cụ tìm kiếm",
      "D": "Netiquette"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Công cụ tìm kiếm: dịch vụ giúp người dùng tìm thông tin trên Internet bằng từ khóa.",
    "difficulty": "basic",
    "topic": "Công cụ tìm kiếm"
  },
  {
    "id": "M6Q080",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: từ hoặc cụm từ nhập vào công cụ tìm kiếm để tìm thông tin?",
    "options": {
      "A": "Từ khóa tìm kiếm",
      "B": "Ổ khóa trên trình duyệt",
      "C": "Microsoft Edge",
      "D": "Toán tử filetype:"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Từ khóa tìm kiếm: từ hoặc cụm từ nhập vào công cụ tìm kiếm để tìm thông tin.",
    "difficulty": "basic",
    "topic": "Từ khóa tìm kiếm"
  },
  {
    "id": "M6Q081",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: cách tìm chính xác một cụm từ trên công cụ tìm kiếm?",
    "options": {
      "A": "Công cụ tìm kiếm",
      "B": "Toán tử filetype:",
      "C": "Dấu ngoặc kép trong tìm kiếm",
      "D": "Trình duyệt web"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Dấu ngoặc kép trong tìm kiếm: cách tìm chính xác một cụm từ trên công cụ tìm kiếm.",
    "difficulty": "basic",
    "topic": "Dấu ngoặc kép trong tìm kiếm"
  },
  {
    "id": "M6Q082",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định?",
    "options": {
      "A": "Mạng xã hội",
      "B": "Chữ ký email",
      "C": "Cloud storage",
      "D": "Toán tử site:"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Toán tử site:: toán tử tìm kiếm giới hạn kết quả trong một website hoặc tên miền nhất định.",
    "difficulty": "basic",
    "topic": "Toán tử site:"
  },
  {
    "id": "M6Q083",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx?",
    "options": {
      "A": "Mozilla Firefox",
      "B": "Liên kết đáng ngờ",
      "C": "Bcc",
      "D": "Toán tử filetype:"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Toán tử filetype:: toán tử tìm kiếm theo định dạng tệp như pdf, docx hoặc pptx.",
    "difficulty": "basic",
    "topic": "Toán tử filetype:"
  },
  {
    "id": "M6Q084",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet?",
    "options": {
      "A": "Email",
      "B": "Toán tử filetype:",
      "C": "Công cụ tìm kiếm",
      "D": "Cookie"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Email: dịch vụ thư điện tử dùng để gửi và nhận thư qua Internet.",
    "difficulty": "basic",
    "topic": "Email"
  },
  {
    "id": "M6Q085",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền?",
    "options": {
      "A": "Back",
      "B": "Cập nhật trình duyệt",
      "C": "History",
      "D": "Địa chỉ email"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Địa chỉ email: địa chỉ định danh hộp thư điện tử, thường có dạng tên@tênmiền.",
    "difficulty": "basic",
    "topic": "Địa chỉ email"
  },
  {
    "id": "M6Q086",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trường nhập địa chỉ người nhận chính trong email?",
    "options": {
      "A": "To",
      "B": "Tải phần mềm an toàn",
      "C": "Xác thực hai bước",
      "D": "Họp trực tuyến"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là To: trường nhập địa chỉ người nhận chính trong email.",
    "difficulty": "basic",
    "topic": "To"
  },
  {
    "id": "M6Q087",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này?",
    "options": {
      "A": "Dấu ngoặc kép trong tìm kiếm",
      "B": "Cc",
      "C": "Google Drive",
      "D": "Nút Forward"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Cc: trường gửi bản sao email cho người khác và người nhận có thể thấy địa chỉ này.",
    "difficulty": "basic",
    "topic": "Cc"
  },
  {
    "id": "M6Q088",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau?",
    "options": {
      "A": "Bcc",
      "B": "Trình duyệt web",
      "C": "Thông tin cá nhân",
      "D": "Tải phần mềm an toàn"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Bcc: trường gửi bản sao ẩn để người nhận không thấy địa chỉ của nhau.",
    "difficulty": "basic",
    "topic": "Bcc"
  },
  {
    "id": "M6Q089",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dòng chủ đề nêu nội dung chính của email?",
    "options": {
      "A": "OneDrive",
      "B": "Subject",
      "C": "Reply",
      "D": "Bản quyền số"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Subject: dòng chủ đề nêu nội dung chính của email.",
    "difficulty": "basic",
    "topic": "Subject"
  },
  {
    "id": "M6Q090",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tệp đính kèm được gửi cùng email?",
    "options": {
      "A": "Back",
      "B": "Attachment",
      "C": "Mật khẩu mạnh",
      "D": "HTTPS"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Attachment: tệp đính kèm được gửi cùng email.",
    "difficulty": "basic",
    "topic": "Attachment"
  },
  {
    "id": "M6Q091",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh trả lời người gửi email?",
    "options": {
      "A": "Reply",
      "B": "Cc",
      "C": "Từ khóa tìm kiếm",
      "D": "Subject"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Reply: lệnh trả lời người gửi email.",
    "difficulty": "basic",
    "topic": "Reply"
  },
  {
    "id": "M6Q092",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh trả lời tất cả người tham gia trong email?",
    "options": {
      "A": "Reply All",
      "B": "URL",
      "C": "Forward email",
      "D": "Chữ ký email"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Reply All: lệnh trả lời tất cả người tham gia trong email.",
    "difficulty": "basic",
    "topic": "Reply All"
  },
  {
    "id": "M6Q093",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: lệnh chuyển tiếp email cho người khác?",
    "options": {
      "A": "Mật khẩu mạnh",
      "B": "URL",
      "C": "Thông tin cá nhân",
      "D": "Forward email"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Forward email: lệnh chuyển tiếp email cho người khác.",
    "difficulty": "basic",
    "topic": "Forward email"
  },
  {
    "id": "M6Q094",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: thư rác hoặc thư không mong muốn?",
    "options": {
      "A": "Share link",
      "B": "Spam",
      "C": "Xác thực hai bước",
      "D": "Mã độc từ Internet"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Spam: thư rác hoặc thư không mong muốn.",
    "difficulty": "basic",
    "topic": "Spam"
  },
  {
    "id": "M6Q095",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản?",
    "options": {
      "A": "Refresh",
      "B": "Phishing email",
      "C": "Mật khẩu mạnh",
      "D": "Thông tin cá nhân"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Phishing email: email lừa đảo nhằm lấy cắp thông tin cá nhân hoặc tài khoản.",
    "difficulty": "basic",
    "topic": "Phishing email"
  },
  {
    "id": "M6Q096",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt?",
    "options": {
      "A": "Mật khẩu mạnh",
      "B": "Netiquette",
      "C": "Tên miền",
      "D": "Tải phần mềm an toàn"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Mật khẩu mạnh: mật khẩu đủ dài, khó đoán và nên kết hợp chữ hoa, chữ thường, số, ký tự đặc biệt.",
    "difficulty": "basic",
    "topic": "Mật khẩu mạnh"
  },
  {
    "id": "M6Q097",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh?",
    "options": {
      "A": "Xác thực hai bước",
      "B": "Liên kết đáng ngờ",
      "C": "Cookie",
      "D": "Mật khẩu mạnh"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Xác thực hai bước: phương thức bảo vệ tài khoản bằng cách yêu cầu thêm mã hoặc thiết bị xác minh.",
    "difficulty": "basic",
    "topic": "Xác thực hai bước"
  },
  {
    "id": "M6Q098",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn?",
    "options": {
      "A": "Forward email",
      "B": "Thông tin cá nhân",
      "C": "Share link",
      "D": "Cookie"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Cookie: dữ liệu nhỏ mà website lưu trên trình duyệt để ghi nhớ phiên truy cập hoặc tùy chọn.",
    "difficulty": "basic",
    "topic": "Cookie"
  },
  {
    "id": "M6Q099",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn?",
    "options": {
      "A": "Cache trình duyệt",
      "B": "Microsoft Edge",
      "C": "Mã độc từ Internet",
      "D": "Attachment"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Cache trình duyệt: bộ nhớ tạm lưu thành phần trang web để tải lại nhanh hơn.",
    "difficulty": "basic",
    "topic": "Cache trình duyệt"
  },
  {
    "id": "M6Q100",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ?",
    "options": {
      "A": "Refresh",
      "B": "Netiquette",
      "C": "Dấu ngoặc kép trong tìm kiếm",
      "D": "Private Browsing"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Private Browsing: chế độ duyệt web không lưu lịch sử duyệt trên thiết bị sau khi đóng cửa sổ.",
    "difficulty": "basic",
    "topic": "Private Browsing"
  },
  {
    "id": "M6Q101",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive?",
    "options": {
      "A": "Cloud storage",
      "B": "Quyền chỉnh sửa",
      "C": "Nút Forward",
      "D": "Cache trình duyệt"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Cloud storage: dịch vụ lưu trữ dữ liệu trực tuyến như Google Drive hoặc OneDrive.",
    "difficulty": "basic",
    "topic": "Cloud storage"
  },
  {
    "id": "M6Q102",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google?",
    "options": {
      "A": "Email",
      "B": "Trang chủ trình duyệt",
      "C": "Google Drive",
      "D": "OneDrive"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Google Drive: dịch vụ lưu trữ và chia sẻ tệp trực tuyến của Google.",
    "difficulty": "basic",
    "topic": "Google Drive"
  },
  {
    "id": "M6Q103",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dịch vụ lưu trữ đám mây của Microsoft?",
    "options": {
      "A": "Tên miền",
      "B": "Upload",
      "C": "OneDrive",
      "D": "Bản quyền số"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là OneDrive: dịch vụ lưu trữ đám mây của Microsoft.",
    "difficulty": "basic",
    "topic": "OneDrive"
  },
  {
    "id": "M6Q104",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến?",
    "options": {
      "A": "Công cụ tìm kiếm",
      "B": "Private Browsing",
      "C": "Share link",
      "D": "Cập nhật trình duyệt"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Share link: liên kết dùng để chia sẻ tệp hoặc thư mục trực tuyến.",
    "difficulty": "basic",
    "topic": "Share link"
  },
  {
    "id": "M6Q105",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ?",
    "options": {
      "A": "Mạng xã hội",
      "B": "Microsoft Edge",
      "C": "Quyền xem",
      "D": "Nút Forward"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Quyền xem: quyền cho phép người khác chỉ đọc hoặc xem nội dung được chia sẻ.",
    "difficulty": "basic",
    "topic": "Quyền xem"
  },
  {
    "id": "M6Q106",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: quyền cho phép người khác thay đổi nội dung được chia sẻ?",
    "options": {
      "A": "Bản quyền số",
      "B": "Upload",
      "C": "Cc",
      "D": "Quyền chỉnh sửa"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Quyền chỉnh sửa: quyền cho phép người khác thay đổi nội dung được chia sẻ.",
    "difficulty": "basic",
    "topic": "Quyền chỉnh sửa"
  },
  {
    "id": "M6Q107",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin?",
    "options": {
      "A": "Thông tin cá nhân",
      "B": "Attachment",
      "C": "Trang chủ trình duyệt",
      "D": "Mạng xã hội"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Mạng xã hội: nền tảng trực tuyến giúp người dùng kết nối, chia sẻ và trao đổi thông tin.",
    "difficulty": "basic",
    "topic": "Mạng xã hội"
  },
  {
    "id": "M6Q108",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản?",
    "options": {
      "A": "Danh bạ email",
      "B": "Thông tin cá nhân",
      "C": "Mạng xã hội",
      "D": "Quyền xem"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Thông tin cá nhân: dữ liệu có thể xác định một cá nhân như họ tên, số điện thoại, địa chỉ hoặc tài khoản.",
    "difficulty": "basic",
    "topic": "Thông tin cá nhân"
  },
  {
    "id": "M6Q109",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân?",
    "options": {
      "A": "Từ khóa tìm kiếm",
      "B": "Mã độc từ Internet",
      "C": "Bookmark/Favorites",
      "D": "Quyền riêng tư"
    },
    "correctAnswer": "D",
    "explanation": "Đáp án đúng là Quyền riêng tư: khả năng kiểm soát việc thu thập, sử dụng và chia sẻ thông tin cá nhân.",
    "difficulty": "basic",
    "topic": "Quyền riêng tư"
  },
  {
    "id": "M6Q110",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: quyền của tác giả hoặc chủ sở hữu đối với nội dung số?",
    "options": {
      "A": "Liên kết đáng ngờ",
      "B": "Bản quyền số",
      "C": "Upload",
      "D": "Tab"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Bản quyền số: quyền của tác giả hoặc chủ sở hữu đối với nội dung số.",
    "difficulty": "basic",
    "topic": "Bản quyền số"
  },
  {
    "id": "M6Q111",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet?",
    "options": {
      "A": "Reply All",
      "B": "Mạng xã hội",
      "C": "Trích dẫn nguồn",
      "D": "Dấu ngoặc kép trong tìm kiếm"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Trích dẫn nguồn: việc ghi rõ nguồn thông tin khi sử dụng tài liệu từ Internet.",
    "difficulty": "basic",
    "topic": "Trích dẫn nguồn"
  },
  {
    "id": "M6Q112",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy?",
    "options": {
      "A": "Tải phần mềm an toàn",
      "B": "Mozilla Firefox",
      "C": "Quyền riêng tư",
      "D": "Refresh"
    },
    "correctAnswer": "A",
    "explanation": "Đáp án đúng là Tải phần mềm an toàn: tải phần mềm từ website chính thức hoặc nguồn đáng tin cậy.",
    "difficulty": "basic",
    "topic": "Tải phần mềm an toàn"
  },
  {
    "id": "M6Q113",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường?",
    "options": {
      "A": "Toán tử site:",
      "B": "Liên kết đáng ngờ",
      "C": "Thông tin cá nhân",
      "D": "Lọc thư"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Liên kết đáng ngờ: đường dẫn có dấu hiệu lừa đảo, sai chính tả hoặc yêu cầu thông tin nhạy cảm bất thường.",
    "difficulty": "basic",
    "topic": "Liên kết đáng ngờ"
  },
  {
    "id": "M6Q114",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: việc nâng cấp trình duyệt để vá lỗi, tăng bảo mật và cải thiện tính năng?",
    "options": {
      "A": "Bookmark/Favorites",
      "B": "Cập nhật trình duyệt",
      "C": "Danh bạ email",
      "D": "Bcc"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Cập nhật trình duyệt: việc nâng cấp trình duyệt để vá lỗi, tăng bảo mật và cải thiện tính năng.",
    "difficulty": "basic",
    "topic": "Cập nhật trình duyệt"
  },
  {
    "id": "M6Q115",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet?",
    "options": {
      "A": "Địa chỉ email",
      "B": "Attachment",
      "C": "Netiquette",
      "D": "Toán tử filetype:"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Netiquette: quy tắc ứng xử lịch sự và phù hợp khi giao tiếp trên Internet.",
    "difficulty": "basic",
    "topic": "Netiquette"
  },
  {
    "id": "M6Q116",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình?",
    "options": {
      "A": "HTTPS",
      "B": "Share link",
      "C": "Họp trực tuyến",
      "D": "Mật khẩu mạnh"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Họp trực tuyến: hình thức trao đổi qua Internet bằng âm thanh, hình ảnh và chia sẻ màn hình.",
    "difficulty": "basic",
    "topic": "Họp trực tuyến"
  },
  {
    "id": "M6Q117",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ?",
    "options": {
      "A": "Google Chrome",
      "B": "Chữ ký email",
      "C": "Bản quyền số",
      "D": "HTTPS"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Chữ ký email: phần thông tin tự động ở cuối email như họ tên, chức vụ và số liên hệ.",
    "difficulty": "basic",
    "topic": "Chữ ký email"
  },
  {
    "id": "M6Q118",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: chức năng tự động phân loại hoặc xử lý email theo điều kiện?",
    "options": {
      "A": "Mạng xã hội",
      "B": "Địa chỉ email",
      "C": "Lọc thư",
      "D": "Toán tử site:"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Lọc thư: chức năng tự động phân loại hoặc xử lý email theo điều kiện.",
    "difficulty": "basic",
    "topic": "Lọc thư"
  },
  {
    "id": "M6Q119",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: nơi lưu thông tin liên hệ để gửi email nhanh hơn?",
    "options": {
      "A": "Thông tin cá nhân",
      "B": "Microsoft Edge",
      "C": "Danh bạ email",
      "D": "Trình duyệt web"
    },
    "correctAnswer": "C",
    "explanation": "Đáp án đúng là Danh bạ email: nơi lưu thông tin liên hệ để gửi email nhanh hơn.",
    "difficulty": "basic",
    "topic": "Danh bạ email"
  },
  {
    "id": "M6Q120",
    "module": 6,
    "moduleName": "Sử dụng Internet cơ bản",
    "question": "Khái niệm, lệnh hoặc chức năng nào phù hợp nhất với mô tả sau: phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn?",
    "options": {
      "A": "Cloud storage",
      "B": "Mã độc từ Internet",
      "C": "Download",
      "D": "Bản quyền số"
    },
    "correctAnswer": "B",
    "explanation": "Đáp án đúng là Mã độc từ Internet: phần mềm độc hại có thể xâm nhập khi tải tệp, mở liên kết hoặc cài chương trình không an toàn.",
    "difficulty": "basic",
    "topic": "Mã độc từ Internet"
  }
];


  window.EXAM_CONFIG = {
    moduleQuestionCount: 20,
    moduleMinutes: 20,
    finalQuestionCount: 25,
    finalMinutes: 30,
    finalDistribution: { 1: 4, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4 },
    passingScore: 5
  };

  window.MODULES = MODULES;
  window.QUESTIONS = QUESTIONS;
})();
