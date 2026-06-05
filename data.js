// Du lieu 120 cau local. Khi co file Word chinh thuc, thay noi dung cac mang
// ben duoi bang cau hoi goc va giu nguyen cau truc: question, options, answer, explanation.
(function () {
  const optionLetters = ["A", "B", "C", "D"];

  const MODULES = [
    {
      id: 1,
      name: "Hiểu biết về CNTT cơ bản",
      shortName: "CNTT cơ bản",
      description: "Khái niệm phần cứng, phần mềm, dữ liệu, mạng và an toàn thông tin.",
      icon: "cpu"
    },
    {
      id: 2,
      name: "Sử dụng máy tính cơ bản",
      shortName: "Máy tính cơ bản",
      description: "Thao tác hệ điều hành, thư mục, tệp tin, thiết bị và thiết lập cơ bản.",
      icon: "folder"
    },
    {
      id: 3,
      name: "Xử lý văn bản cơ bản",
      shortName: "Word",
      description: "Soạn thảo, định dạng, bảng biểu, in ấn và quản lý tài liệu văn bản.",
      icon: "fileText"
    },
    {
      id: 4,
      name: "Sử dụng bảng tính cơ bản",
      shortName: "Excel",
      description: "Ô tính, công thức, hàm, sắp xếp, lọc dữ liệu, biểu đồ và in bảng tính.",
      icon: "table"
    },
    {
      id: 5,
      name: "Sử dụng trình chiếu cơ bản",
      shortName: "PowerPoint",
      description: "Tạo slide, bố cục, chủ đề, hiệu ứng, trình chiếu và xuất bản bài trình bày.",
      icon: "presentation"
    },
    {
      id: 6,
      name: "Sử dụng Internet cơ bản",
      shortName: "Internet",
      description: "Trình duyệt, email, tìm kiếm, an toàn trực tuyến và dịch vụ Internet thông dụng.",
      icon: "globe"
    }
  ];

  const rawQuestions = {
    1: [
      ["CNTT là viết tắt của cụm từ nào?", ["Công nghệ truyền thông", "Công nghệ thông tin", "Công nghệ tính toán", "Công nghệ trực tuyến"], 1, "CNTT là viết tắt của Công nghệ thông tin."],
      ["Thiết bị nào được xem là bộ não xử lý chính của máy tính?", ["RAM", "CPU", "Ổ cứng", "Màn hình"], 1, "CPU thực hiện lệnh và xử lý dữ liệu chính trong máy tính."],
      ["Đơn vị nhỏ nhất dùng để biểu diễn dữ liệu trong máy tính là gì?", ["Byte", "Bit", "Kilobyte", "Megabyte"], 1, "Bit là đơn vị nhỏ nhất, chỉ có hai trạng thái 0 hoặc 1."],
      ["Phần mềm hệ thống phổ biến nhất trên máy tính cá nhân là gì?", ["Trình duyệt web", "Hệ điều hành", "Phần mềm kế toán", "Phần mềm trình chiếu"], 1, "Hệ điều hành quản lý phần cứng và cung cấp môi trường chạy ứng dụng."],
      ["Thiết bị nào sau đây là thiết bị nhập dữ liệu?", ["Máy in", "Màn hình", "Bàn phím", "Loa"], 2, "Bàn phím dùng để nhập ký tự và lệnh vào máy tính."],
      ["Thiết bị nào sau đây là thiết bị xuất dữ liệu?", ["Chuột", "Máy quét", "Màn hình", "Bàn phím"], 2, "Màn hình hiển thị thông tin ra cho người dùng."],
      ["RAM có đặc điểm nào đúng?", ["Lưu trữ lâu dài khi tắt máy", "Là bộ nhớ truy cập ngẫu nhiên, mất dữ liệu khi tắt máy", "Chỉ dùng để in tài liệu", "Không ảnh hưởng tới tốc độ máy"], 1, "RAM là bộ nhớ tạm thời, dữ liệu mất khi mất nguồn."],
      ["Ổ SSD thường có ưu điểm nào so với ổ HDD truyền thống?", ["Đọc ghi nhanh hơn", "Luôn rẻ hơn", "Không cần kết nối máy tính", "Chỉ lưu được văn bản"], 0, "SSD dùng bộ nhớ flash nên thường truy xuất dữ liệu nhanh hơn HDD."],
      ["Mạng LAN thường được hiểu là gì?", ["Mạng cục bộ trong phạm vi nhỏ", "Mạng toàn cầu", "Mạng vệ tinh quốc tế", "Mạng chỉ dùng cho điện thoại"], 0, "LAN là mạng cục bộ trong gia đình, văn phòng hoặc trường học."],
      ["Internet là gì?", ["Một phần mềm soạn thảo", "Mạng máy tính toàn cầu", "Một loại máy in", "Một thiết bị lưu trữ"], 1, "Internet là mạng kết nối nhiều mạng máy tính trên phạm vi toàn cầu."],
      ["Phần mềm diệt virus dùng để làm gì?", ["Tăng độ sáng màn hình", "Phát hiện và xử lý mã độc", "Chuyển đổi font chữ", "Tạo biểu đồ"], 1, "Phần mềm diệt virus giúp phát hiện, ngăn chặn hoặc loại bỏ mã độc."],
      ["Sao lưu dữ liệu có mục đích chính là gì?", ["Làm đẹp giao diện", "Tạo bản dự phòng khi dữ liệu gốc bị mất", "Xóa hết tệp cũ", "Tăng kích thước tệp"], 1, "Sao lưu giúp khôi phục dữ liệu khi có sự cố."],
      ["Mã nguồn mở là phần mềm có đặc điểm nào?", ["Không thể sửa đổi", "Cho phép xem, sử dụng và có thể sửa mã nguồn theo giấy phép", "Chỉ chạy khi có Internet", "Luôn là phần mềm thương mại"], 1, "Phần mềm mã nguồn mở công bố mã nguồn theo điều kiện giấy phép."],
      ["Bản quyền phần mềm giúp bảo vệ điều gì?", ["Quyền sở hữu trí tuệ của tác giả hoặc nhà sản xuất", "Tốc độ mạng", "Dung lượng pin", "Màu sắc màn hình"], 0, "Bản quyền phần mềm bảo vệ quyền tác giả và quyền khai thác hợp pháp."],
      ["Cloud storage là dịch vụ gì?", ["Lưu trữ dữ liệu trên máy chủ qua Internet", "Lưu trữ trên giấy", "Tăng tốc bàn phím", "Chỉ để chỉnh sửa ảnh"], 0, "Dịch vụ lưu trữ đám mây cho phép lưu và truy cập dữ liệu qua Internet."],
      ["Mật khẩu mạnh nên có đặc điểm nào?", ["Ngắn và dễ đoán", "Chỉ gồm ngày sinh", "Dài, kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt", "Giống tên đăng nhập"], 2, "Mật khẩu mạnh nên đủ dài và khó đoán."],
      ["Phishing là hình thức tấn công nhằm mục đích gì?", ["Lừa người dùng cung cấp thông tin nhạy cảm", "Tăng tốc máy tính", "Sửa lỗi chính tả", "Nén tệp tin"], 0, "Phishing thường giả mạo tổ chức uy tín để lấy mật khẩu hoặc thông tin cá nhân."],
      ["Tường lửa có vai trò chính là gì?", ["Kiểm soát lưu lượng mạng và ngăn truy cập không mong muốn", "Định dạng văn bản", "Vẽ biểu đồ", "Làm mát CPU"], 0, "Tường lửa giúp lọc kết nối ra vào theo quy tắc bảo mật."],
      ["Ergonomics trong sử dụng máy tính liên quan đến điều gì?", ["Tư thế, môi trường làm việc và sự thoải mái khi dùng máy", "Tốc độ tải tệp", "Cách đặt tên website", "Mã hóa ổ đĩa"], 0, "Ergonomics giúp giảm mỏi mắt, đau lưng và chấn thương do làm việc lâu."],
      ["1 KB theo cách tính thông dụng trong máy tính bằng bao nhiêu byte?", ["100 byte", "512 byte", "1024 byte", "2048 byte"], 2, "Trong tin học cơ bản, 1 KB thường được tính là 1024 byte."]
    ],
    2: [
      ["Hệ điều hành có nhiệm vụ chính nào?", ["Quản lý tài nguyên máy tính và điều khiển hoạt động phần mềm", "Chỉ dùng để vẽ hình", "Chỉ lưu mật khẩu", "Thay thế toàn bộ phần cứng"], 0, "Hệ điều hành quản lý CPU, bộ nhớ, tệp tin, thiết bị và ứng dụng."],
      ["Thao tác nào dùng để mở một tệp hoặc thư mục trong Windows?", ["Nhấp đúp chuột trái", "Nhấp chuột phải rồi tắt máy", "Kéo vào thùng rác", "Nhấn phím Esc liên tục"], 0, "Nhấp đúp thường dùng để mở tệp, thư mục hoặc chương trình."],
      ["File Explorer dùng để làm gì?", ["Quản lý tệp và thư mục", "Soạn email", "Tạo trình chiếu tự động", "Chỉnh sửa BIOS"], 0, "File Explorer cho phép xem, sao chép, di chuyển, đổi tên và xóa tệp."],
      ["Phím tắt Ctrl + C thường dùng để làm gì?", ["Dán dữ liệu", "Sao chép dữ liệu", "Cắt dữ liệu", "Lưu dữ liệu"], 1, "Ctrl + C là lệnh sao chép nội dung đã chọn."],
      ["Phím tắt Ctrl + V thường dùng để làm gì?", ["Dán dữ liệu", "Tìm kiếm", "Đổi tên tệp", "In tài liệu"], 0, "Ctrl + V dùng để dán nội dung đã sao chép hoặc cắt."],
      ["Recycle Bin trong Windows dùng để làm gì?", ["Lưu tạm các tệp đã xóa", "Tạo mật khẩu mới", "Cài đặt máy in", "Chạy chương trình diệt virus"], 0, "Tệp bị xóa thường được đưa vào Recycle Bin trước khi xóa vĩnh viễn."],
      ["Để đổi tên tệp đang chọn trong Windows, phím chức năng nào thường được dùng?", ["F1", "F2", "F5", "F12"], 1, "F2 thường dùng để đổi tên tệp hoặc thư mục đang chọn."],
      ["Đuôi tệp .txt thường là loại tệp gì?", ["Tệp văn bản thuần", "Tệp âm thanh", "Tệp nén", "Tệp trình chiếu"], 0, ".txt là định dạng văn bản thuần đơn giản."],
      ["Đuôi tệp .zip thường dùng cho loại tệp nào?", ["Tệp nén", "Tệp bảng tính", "Tệp ảnh vector duy nhất", "Tệp hệ điều hành"], 0, ".zip là định dạng nén giúp gộp và giảm dung lượng tệp."],
      ["Thao tác kéo thả tệp từ thư mục này sang thư mục khác có thể dùng để làm gì?", ["Di chuyển hoặc sao chép tệp tùy vị trí đích", "Xóa luôn hệ điều hành", "Đổi mật khẩu BIOS", "Tăng dung lượng RAM"], 0, "Kéo thả có thể di chuyển hoặc sao chép tệp tùy ổ đĩa và phím hỗ trợ."],
      ["Shortcut trên màn hình Desktop là gì?", ["Lối tắt trỏ tới chương trình, tệp hoặc thư mục", "Bản sao bắt buộc của ổ cứng", "Loại virus", "Thiết bị phần cứng"], 0, "Shortcut giúp mở nhanh đối tượng mà không cần vào vị trí gốc."],
      ["Task Manager thường dùng để làm gì?", ["Theo dõi và quản lý tiến trình, hiệu năng hệ thống", "Chỉnh sửa văn bản", "Tạo slide", "Đổi màu máy in"], 0, "Task Manager hiển thị ứng dụng, tiến trình và mức sử dụng tài nguyên."],
      ["Để chụp toàn bộ màn hình trong Windows, phím nào thường được dùng?", ["Print Screen", "Caps Lock", "Num Lock", "Scroll Lock"], 0, "Print Screen thường dùng để chụp ảnh màn hình."],
      ["Lệnh Search trong hệ điều hành giúp người dùng làm gì?", ["Tìm tệp, ứng dụng hoặc thiết lập", "Định dạng bảng tính", "Chặn hoàn toàn Internet", "Tăng độ phân giải vật lý"], 0, "Tìm kiếm giúp mở nhanh tệp, ứng dụng và cài đặt."],
      ["Trước khi rút USB, thao tác an toàn nên làm là gì?", ["Eject hoặc Safely Remove Hardware", "Rút ngay khi đang sao chép", "Format ổ đĩa", "Tắt màn hình"], 0, "Eject giúp hệ thống hoàn tất ghi dữ liệu trước khi rút thiết bị."],
      ["Cửa sổ Settings trong Windows dùng để làm gì?", ["Thay đổi các thiết lập hệ thống", "Chỉ xem phim", "Lập trình website", "Tạo tài khoản ngân hàng"], 0, "Settings cho phép điều chỉnh mạng, âm thanh, màn hình, tài khoản và nhiều mục khác."],
      ["Biểu tượng loa trên thanh tác vụ thường dùng để làm gì?", ["Điều chỉnh âm lượng và thiết bị âm thanh", "Tạo thư mục", "Mở bảng tính", "Khóa bàn phím"], 0, "Biểu tượng loa giúp kiểm tra và thay đổi âm lượng."],
      ["Định dạng ổ đĩa sẽ gây tác động gì?", ["Xóa dữ liệu trên phân vùng được định dạng", "Tăng tốc Internet chắc chắn", "Tự động sao lưu mọi tệp", "Cài đặt font chữ"], 0, "Format thường xóa dữ liệu trên ổ hoặc phân vùng được chọn."],
      ["Quyền truy cập tệp giúp kiểm soát điều gì?", ["Ai có thể xem, sửa hoặc thực thi tệp", "Màu nền Desktop", "Kích thước con trỏ chuột", "Tốc độ quạt CPU"], 0, "Phân quyền giúp bảo vệ dữ liệu khỏi truy cập không phù hợp."],
      ["Cập nhật hệ điều hành thường nhằm mục đích gì?", ["Bổ sung tính năng và vá lỗi bảo mật", "Xóa toàn bộ tài liệu cá nhân", "Chỉ thay đổi hình nền", "Tắt tất cả phần mềm"], 0, "Cập nhật giúp hệ thống an toàn, ổn định và tương thích hơn."]
    ],
    3: [
      ["Trong phần mềm soạn thảo văn bản, lệnh Save dùng để làm gì?", ["Lưu tài liệu", "Xóa tài liệu", "In ngay tài liệu", "Đóng máy tính"], 0, "Save ghi nội dung tài liệu vào tệp."],
      ["Phím tắt Ctrl + S thường dùng để làm gì?", ["Mở tệp mới", "Lưu tài liệu", "In tài liệu", "Chọn toàn bộ văn bản"], 1, "Ctrl + S là phím tắt lưu tài liệu."],
      ["Định dạng Bold có tác dụng gì?", ["Làm chữ in nghiêng", "Gạch dưới chữ", "Làm chữ đậm", "Đổi chữ thành hoa"], 2, "Bold làm chữ được chọn hiển thị đậm hơn."],
      ["Định dạng Italic có tác dụng gì?", ["Làm chữ nghiêng", "Làm chữ đậm", "Căn giữa đoạn", "Tạo bảng"], 0, "Italic làm chữ được chọn nghiêng."],
      ["Lệnh Underline dùng để làm gì?", ["Tô màu chữ", "Gạch dưới văn bản", "Tạo chú thích cuối trang", "Chèn ảnh"], 1, "Underline tạo đường gạch dưới đoạn văn bản được chọn."],
      ["Căn lề Justify có tác dụng gì?", ["Căn đều hai bên lề", "Chỉ căn trái", "Chỉ căn phải", "Tăng kích thước chữ"], 0, "Justify dàn đều dòng văn bản theo cả lề trái và lề phải."],
      ["Margins trong tài liệu dùng để thiết lập gì?", ["Khoảng cách lề trang", "Màu chữ", "Kiểu gạch đầu dòng", "Tên tệp"], 0, "Margins quy định khoảng cách nội dung tới mép trang."],
      ["Page Orientation cho phép chọn gì?", ["Khổ giấy ngang hoặc dọc", "Màu nền Desktop", "Tốc độ gõ phím", "Mật khẩu tài liệu"], 0, "Orientation gồm Portrait dọc và Landscape ngang."],
      ["Header trong tài liệu là vùng nào?", ["Vùng đầu trang", "Vùng chân trang", "Vùng giữa bảng", "Tên thư mục"], 0, "Header là phần đầu trang có thể chứa tiêu đề, ngày tháng hoặc số trang."],
      ["Footer trong tài liệu là vùng nào?", ["Vùng đầu trang", "Vùng chân trang", "Thanh công cụ", "Cửa sổ tìm kiếm"], 1, "Footer là phần chân trang của tài liệu."],
      ["Bullets dùng để làm gì?", ["Tạo danh sách có ký hiệu đầu dòng", "Tạo biểu đồ", "Xóa định dạng", "Chèn công thức Excel"], 0, "Bullets giúp trình bày danh sách bằng các ký hiệu đầu dòng."],
      ["Numbering dùng để làm gì?", ["Tạo danh sách đánh số", "Tăng độ sáng màn hình", "Ẩn tài liệu", "Chèn video"], 0, "Numbering tạo danh sách theo số hoặc chữ cái."],
      ["Find and Replace dùng để làm gì?", ["Tìm và thay thế văn bản", "Nén tệp", "Chia sẻ Wi-Fi", "Đổi tên máy tính"], 0, "Find and Replace giúp tìm một chuỗi và thay bằng chuỗi khác."],
      ["Spell Check hỗ trợ người dùng việc gì?", ["Kiểm tra chính tả", "Tạo mật khẩu", "Gửi email hàng loạt", "Định dạng ổ đĩa"], 0, "Spell Check giúp phát hiện lỗi chính tả trong tài liệu."],
      ["Table trong văn bản dùng để làm gì?", ["Trình bày dữ liệu dạng hàng và cột", "Chỉ để đổi font chữ", "Tắt tự động lưu", "Ẩn tất cả hình ảnh"], 0, "Bảng giúp tổ chức dữ liệu thành các ô theo hàng và cột."],
      ["Format Painter có chức năng gì?", ["Sao chép định dạng", "Sao chép toàn bộ ổ cứng", "Vẽ hình tự do", "Đếm số trang"], 0, "Format Painter lấy định dạng từ vùng này áp dụng sang vùng khác."],
      ["Mail Merge thường dùng để làm gì?", ["Trộn thư, tạo nhiều văn bản cá nhân hóa từ dữ liệu nguồn", "Tạo hiệu ứng chuyển slide", "Nén ảnh", "Sắp xếp tệp tin"], 0, "Mail Merge hữu ích khi tạo thư mời, nhãn hoặc phiếu có dữ liệu thay đổi."],
      ["Track Changes dùng trong trường hợp nào?", ["Theo dõi chỉnh sửa trong tài liệu", "Theo dõi tốc độ Internet", "Tạo tài khoản Windows", "Tự động dịch văn bản"], 0, "Track Changes ghi lại các thay đổi để người khác xem và duyệt."],
      ["Để xuất tài liệu Word sang PDF, thường dùng lệnh nào?", ["Save As hoặc Export sang PDF", "Format Disk", "Task Manager", "Slide Show"], 0, "Save As hoặc Export có thể tạo tệp PDF từ tài liệu."],
      ["Line Spacing dùng để chỉnh gì?", ["Khoảng cách giữa các dòng", "Khoảng cách giữa các ổ đĩa", "Tốc độ máy in", "Dung lượng RAM"], 0, "Line Spacing điều chỉnh độ giãn giữa các dòng trong đoạn văn."]
    ],
    4: [
      ["Trong bảng tính, ô tính được xác định bởi gì?", ["Tên hàng và tên cột", "Tên cột và số hàng", "Màu nền và font chữ", "Tên máy tính"], 1, "Ví dụ A1 là ô ở cột A, hàng 1."],
      ["Công thức trong Excel thường bắt đầu bằng ký tự nào?", ["#", "=", "@", "$"], 1, "Công thức thường bắt đầu bằng dấu bằng."],
      ["Hàm SUM dùng để làm gì?", ["Tính tổng", "Tính trung bình", "Đếm chữ cái", "Sắp xếp dữ liệu"], 0, "SUM cộng các giá trị trong vùng dữ liệu."],
      ["Hàm AVERAGE dùng để làm gì?", ["Tìm giá trị lớn nhất", "Tính trung bình cộng", "Đếm ô trống", "Nối chuỗi"], 1, "AVERAGE tính trung bình các giá trị số."],
      ["Hàm MAX dùng để làm gì?", ["Tìm giá trị lớn nhất", "Tìm giá trị nhỏ nhất", "Tính tổng", "Lọc dữ liệu"], 0, "MAX trả về giá trị lớn nhất trong vùng."],
      ["Hàm MIN dùng để làm gì?", ["Tìm giá trị nhỏ nhất", "Tạo biểu đồ", "Đổi tên sheet", "Ẩn cột"], 0, "MIN trả về giá trị nhỏ nhất trong vùng."],
      ["Hàm IF dùng để làm gì?", ["Kiểm tra điều kiện và trả về kết quả tương ứng", "Chỉ tính tổng", "Chỉ tạo biểu đồ", "Đóng tệp"], 0, "IF trả kết quả khác nhau tùy điều kiện đúng hay sai."],
      ["Tham chiếu tuyệt đối trong Excel thường có ký hiệu nào?", ["Dấu $", "Dấu %", "Dấu &", "Dấu !"], 0, "Dấu $ cố định cột hoặc hàng trong tham chiếu."],
      ["Fill Handle dùng để làm gì?", ["Kéo sao chép công thức hoặc tạo chuỗi dữ liệu", "Xóa bảng tính", "Tạo mật khẩu", "Chèn âm thanh"], 0, "Fill Handle là chấm nhỏ ở góc ô dùng để kéo điền dữ liệu."],
      ["Sort trong bảng tính dùng để làm gì?", ["Sắp xếp dữ liệu", "Tạo tiêu đề trang", "Chụp màn hình", "Chèn ghi chú âm thanh"], 0, "Sort sắp xếp dữ liệu tăng dần, giảm dần hoặc theo điều kiện."],
      ["Filter dùng để làm gì?", ["Lọc dữ liệu theo điều kiện", "Xóa công thức", "Đổi định dạng tệp", "Khóa chuột"], 0, "Filter giúp chỉ hiển thị các dòng đáp ứng tiêu chí."],
      ["Chart trong Excel dùng để làm gì?", ["Biểu diễn dữ liệu bằng biểu đồ", "Nén tệp", "Tạo email", "Xóa hàng loạt tệp"], 0, "Biểu đồ giúp trực quan hóa dữ liệu trong bảng tính."],
      ["Workbook là gì?", ["Tệp bảng tính có thể chứa nhiều worksheet", "Một ô tính duy nhất", "Một kiểu font", "Một thiết bị nhập"], 0, "Workbook là sổ làm việc, bên trong có thể có nhiều trang tính."],
      ["Worksheet là gì?", ["Một trang tính trong workbook", "Một công thức duy nhất", "Một máy in", "Một tệp âm thanh"], 0, "Worksheet là trang tính gồm các hàng, cột và ô."],
      ["Freeze Panes có tác dụng gì?", ["Cố định hàng hoặc cột khi cuộn", "Đóng băng máy tính", "Nén bảng tính", "Tự động gửi email"], 0, "Freeze Panes giúp giữ tiêu đề hàng hoặc cột luôn nhìn thấy khi cuộn."],
      ["Conditional Formatting dùng để làm gì?", ["Định dạng ô theo điều kiện", "Sao lưu ổ đĩa", "Tạo slide mới", "Đổi mật khẩu"], 0, "Định dạng có điều kiện làm nổi bật dữ liệu theo quy tắc."],
      ["Data Validation dùng để làm gì?", ["Giới hạn hoặc kiểm tra dữ liệu nhập vào ô", "Tạo biểu đồ 3D bắt buộc", "Ẩn toàn bộ workbook", "Đổi tên hệ điều hành"], 0, "Data Validation giúp nhập dữ liệu đúng kiểu hoặc trong danh sách cho phép."],
      ["Print Area dùng để làm gì?", ["Chọn vùng bảng tính sẽ in", "Tăng tốc mạng", "Chèn hình nền hệ thống", "Khóa bàn phím"], 0, "Print Area giới hạn phần dữ liệu được đưa ra máy in."],
      ["Công thức =A1+B1 có ý nghĩa gì?", ["Cộng giá trị ô A1 và B1", "Nối tên hai sheet", "Xóa hai ô", "Tạo biểu đồ từ hai ô"], 0, "Dấu cộng trong công thức thực hiện phép cộng hai ô."],
      ["Định dạng phần trăm trong bảng tính thường dùng để hiển thị gì?", ["Tỷ lệ theo phần trăm", "Tên tệp", "Màu chữ mặc định", "Số trang in"], 0, "Percentage format hiển thị số dưới dạng phần trăm."]
    ],
    5: [
      ["Slide trong phần mềm trình chiếu là gì?", ["Một trang của bài trình chiếu", "Một ô trong bảng tính", "Một thư mục hệ thống", "Một kiểu máy in"], 0, "Bài trình chiếu gồm nhiều slide."],
      ["Layout của slide dùng để làm gì?", ["Quy định bố cục vị trí nội dung trên slide", "Tạo mật khẩu", "Sửa lỗi ổ cứng", "Đổi tên máy tính"], 0, "Layout giúp sắp xếp tiêu đề, văn bản, hình ảnh và nội dung khác."],
      ["Theme trong PowerPoint dùng để làm gì?", ["Áp dụng bộ màu, font và phong cách thiết kế thống nhất", "Tắt âm thanh", "Nén video", "Xóa hệ điều hành"], 0, "Theme giúp bài trình chiếu có giao diện đồng bộ."],
      ["Transition là gì?", ["Hiệu ứng chuyển giữa các slide", "Hiệu ứng cho từng chữ trong ô Excel", "Lệnh in tài liệu Word", "Thiết bị trình chiếu"], 0, "Transition xuất hiện khi chuyển từ slide này sang slide khác."],
      ["Animation là gì?", ["Hiệu ứng cho đối tượng trên slide", "Mật khẩu slide", "Tên tệp trình chiếu", "Bảng điều khiển máy in"], 0, "Animation áp dụng cho văn bản, hình ảnh, biểu đồ hoặc đối tượng."],
      ["Slide Master dùng để làm gì?", ["Thiết lập định dạng chung cho nhiều slide", "Chỉ để phát âm thanh", "Tạo tài khoản email", "Xóa ảnh trong Windows"], 0, "Slide Master giúp chỉnh bố cục và định dạng tổng thể."],
      ["Presenter View hỗ trợ người thuyết trình điều gì?", ["Xem ghi chú, slide hiện tại và slide kế tiếp", "Tự động sửa ổ cứng", "Nén tệp Excel", "Chặn toàn bộ mạng"], 0, "Presenter View hiển thị công cụ hỗ trợ cho người trình bày."],
      ["Notes trong PowerPoint dùng để làm gì?", ["Ghi chú nội dung hỗ trợ người trình bày", "Tạo hàng trong bảng tính", "Đổi tên thư mục", "Xóa hiệu ứng Windows"], 0, "Notes không nhất thiết hiển thị cho khán giả khi trình chiếu."],
      ["Phím F5 trong PowerPoint thường dùng để làm gì?", ["Bắt đầu trình chiếu từ đầu", "Lưu tệp", "Tạo bảng mới", "Tắt máy"], 0, "F5 khởi chạy trình chiếu từ slide đầu tiên."],
      ["Phím Shift + F5 thường dùng để làm gì?", ["Trình chiếu từ slide hiện tại", "Mở Task Manager", "Chèn công thức", "Đổi font hệ thống"], 0, "Shift + F5 bắt đầu trình chiếu từ slide đang chọn."],
      ["Để chèn hình ảnh vào slide, thường dùng thẻ hoặc lệnh nào?", ["Insert Pictures", "Format Disk", "Data Validation", "Mail Merge"], 0, "Insert Pictures cho phép thêm ảnh vào slide."],
      ["Hyperlink trong slide dùng để làm gì?", ["Liên kết tới trang web, tệp hoặc slide khác", "Chỉ đổi màu nền", "Tắt máy chiếu", "Xóa ghi chú"], 0, "Hyperlink giúp điều hướng hoặc mở tài nguyên liên quan."],
      ["Định dạng 16:9 trong trình chiếu liên quan đến điều gì?", ["Tỷ lệ khung hình của slide", "Số lượng hiệu ứng", "Mật khẩu tệp", "Tốc độ mạng"], 0, "16:9 là tỷ lệ màn hình rộng phổ biến."],
      ["Bài trình chiếu chuyên nghiệp nên dùng văn bản như thế nào?", ["Ngắn gọn, dễ đọc, cỡ chữ phù hợp", "Càng nhiều chữ càng tốt", "Chỉ dùng chữ rất nhỏ", "Không cần tương phản"], 0, "Slide nên hỗ trợ thuyết trình, không nên nhồi quá nhiều chữ."],
      ["Để thay đổi thứ tự slide, người dùng có thể làm gì?", ["Kéo thả slide trong khung danh sách slide", "Format ổ đĩa", "Đổi tên tài khoản Windows", "Cắt nguồn máy tính"], 0, "Kéo thả thumbnail slide là cách nhanh để sắp xếp lại."],
      ["Export to PDF trong PowerPoint dùng để làm gì?", ["Tạo bản PDF của bài trình chiếu", "Tăng RAM", "Tạo tài khoản email", "Sửa lỗi chính tả tự động trong mọi ngôn ngữ"], 0, "Xuất PDF giúp chia sẻ bài trình chiếu ở định dạng khó chỉnh sửa hơn."],
      ["SmartArt thường dùng để làm gì?", ["Trình bày quy trình, sơ đồ hoặc danh sách trực quan", "Nén ảnh bắt buộc", "Mở trình duyệt", "Tắt hiệu ứng"], 0, "SmartArt tạo sơ đồ trực quan từ nội dung."],
      ["Khi dùng màu nền và màu chữ trên slide, điều gì quan trọng?", ["Đảm bảo độ tương phản để dễ đọc", "Luôn dùng cùng một màu", "Chỉ dùng màu neon", "Không cần kiểm tra trên máy chiếu"], 0, "Tương phản tốt giúp người xem đọc được nội dung."],
      ["Lệnh Duplicate Slide dùng để làm gì?", ["Nhân bản slide đang chọn", "Xóa toàn bộ bài", "Chèn âm thanh từ Internet bắt buộc", "Đóng ứng dụng"], 0, "Duplicate Slide tạo bản sao của slide hiện tại."],
      ["Tệp .pptx thường là loại tệp gì?", ["Tệp trình chiếu PowerPoint", "Tệp văn bản thuần", "Tệp nén hệ thống", "Tệp âm thanh"], 0, ".pptx là định dạng bài trình chiếu PowerPoint hiện đại."]
    ],
    6: [
      ["Trình duyệt web dùng để làm gì?", ["Truy cập và hiển thị trang web", "Chỉ để tạo bảng tính", "Định dạng ổ cứng", "Thay thế CPU"], 0, "Trình duyệt như Chrome, Edge hoặc Firefox dùng để mở website."],
      ["URL là gì?", ["Địa chỉ của tài nguyên trên Internet", "Tên của một loại RAM", "Một phần mềm diệt virus", "Một định dạng máy in"], 0, "URL cho biết địa chỉ truy cập trang web hoặc tài nguyên trực tuyến."],
      ["HTTPS khác HTTP ở điểm quan trọng nào?", ["Có lớp mã hóa bảo mật hơn", "Luôn tải chậm hơn", "Chỉ dùng trong mạng nội bộ", "Không dùng được cho website"], 0, "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ."],
      ["Email dùng để làm gì?", ["Gửi và nhận thư điện tử", "Tăng dung lượng ổ cứng", "Tạo hiệu ứng slide", "Quản lý CPU"], 0, "Email là dịch vụ trao đổi thư qua mạng."],
      ["Cc trong email có nghĩa là gì?", ["Gửi bản sao cho người nhận khác", "Ẩn người nhận", "Xóa tệp đính kèm", "Mã hóa ổ đĩa"], 0, "Cc gửi bản sao và người nhận có thể thấy nhau."],
      ["Bcc trong email có tác dụng gì?", ["Gửi bản sao ẩn cho người nhận", "Tắt âm thanh", "Nén nội dung thư", "Đổi mật khẩu tự động"], 0, "Bcc giúp ẩn địa chỉ người nhận khỏi những người khác."],
      ["Attachment trong email là gì?", ["Tệp đính kèm", "Dòng tiêu đề", "Mật khẩu email", "Bộ lọc thư rác"], 0, "Attachment là tệp gửi kèm email."],
      ["Bookmark trong trình duyệt dùng để làm gì?", ["Lưu địa chỉ trang web để truy cập lại nhanh", "Xóa lịch sử bắt buộc", "Chặn mọi quảng cáo", "Tăng tốc CPU"], 0, "Bookmark giúp lưu trang web yêu thích hoặc thường dùng."],
      ["Download là thao tác gì?", ["Tải dữ liệu từ Internet về thiết bị", "Gửi dữ liệu từ máy lên Internet", "Tạo mật khẩu mới", "Xóa trình duyệt"], 0, "Download là tải xuống từ máy chủ hoặc dịch vụ trực tuyến."],
      ["Upload là thao tác gì?", ["Tải dữ liệu từ thiết bị lên Internet", "Tải dữ liệu về máy", "Xóa email", "Tạo bảng tính"], 0, "Upload là gửi tệp hoặc dữ liệu lên dịch vụ trực tuyến."],
      ["Tìm kiếm bằng dấu ngoặc kép quanh cụm từ thường có tác dụng gì?", ["Tìm chính xác cụm từ", "Tắt bộ lọc an toàn", "Xóa bộ nhớ trình duyệt", "Mở nhiều tab tự động"], 0, "Dấu ngoặc kép giúp công cụ tìm kiếm ưu tiên cụm từ đúng thứ tự."],
      ["Cookie trên website thường dùng để làm gì?", ["Lưu một số thông tin phiên làm việc hoặc tùy chọn", "Làm hỏng phần cứng", "Tạo ảnh chụp màn hình", "Tăng dung lượng pin"], 0, "Cookie giúp website ghi nhớ phiên đăng nhập hoặc tùy chọn người dùng."],
      ["Thư rác email thường được gọi là gì?", ["Spam", "Cache", "Cookie", "Theme"], 0, "Spam là thư không mong muốn, thường mang nội dung quảng cáo hoặc lừa đảo."],
      ["Dấu hiệu nào có thể là email lừa đảo?", ["Yêu cầu cung cấp mật khẩu qua liên kết lạ", "Có lời chào rõ ràng từ đồng nghiệp đã xác minh", "Tệp gửi từ nguồn tin cậy đã kiểm tra", "Thông báo nội bộ có chữ ký hợp lệ"], 0, "Email lừa đảo thường thúc ép người dùng bấm liên kết và nhập thông tin nhạy cảm."],
      ["Wi-Fi công cộng có rủi ro nào?", ["Dữ liệu có thể bị theo dõi nếu kết nối không an toàn", "Luôn nhanh hơn mạng riêng", "Không bao giờ có mã độc", "Tự động sao lưu mọi tài liệu"], 0, "Wi-Fi công cộng cần dùng cẩn thận, ưu tiên HTTPS và tránh giao dịch nhạy cảm."],
      ["Xác thực hai yếu tố có lợi ích gì?", ["Tăng bảo mật bằng bước xác minh bổ sung", "Làm giảm dung lượng tệp", "Tạo slide tự động", "Tắt cập nhật hệ điều hành"], 0, "2FA yêu cầu thêm mã xác minh hoặc thiết bị tin cậy ngoài mật khẩu."],
      ["Dịch vụ lưu trữ trực tuyến như Google Drive, OneDrive dùng để làm gì?", ["Lưu, đồng bộ và chia sẻ tệp qua Internet", "Thay CPU", "Chỉ in tài liệu", "Chặn mọi email"], 0, "Dịch vụ đám mây hỗ trợ truy cập tệp từ nhiều thiết bị."],
      ["Khi chia sẻ tài liệu trực tuyến, quyền View có nghĩa là gì?", ["Chỉ được xem", "Được xóa mọi phiên bản", "Được thay đổi chủ sở hữu", "Được định dạng ổ đĩa"], 0, "Quyền View thường chỉ cho phép xem nội dung."],
      ["Netiquette là gì?", ["Quy tắc ứng xử lịch sự trên Internet", "Một loại virus", "Một phần mềm bảng tính", "Một giao thức mạng nội bộ"], 0, "Netiquette khuyến khích giao tiếp văn minh, tôn trọng trên môi trường số."],
      ["Khi tham gia họp trực tuyến, việc nên làm là gì?", ["Kiểm tra micro, camera và đường truyền trước khi họp", "Luôn bật nhạc lớn", "Chia sẻ mật khẩu công khai", "Gửi tệp lạ cho mọi người"], 0, "Chuẩn bị thiết bị giúp cuộc họp trực tuyến diễn ra thuận lợi."]
    ]
  };

  function buildQuestions(moduleId, items) {
    const moduleInfo = MODULES.find((module) => module.id === moduleId);

    return items.map((item, index) => ({
      id: `M${moduleId}Q${index + 1}`,
      module: moduleId,
      moduleName: moduleInfo.name,
      question: item[0],
      options: Object.fromEntries(optionLetters.map((letter, optionIndex) => [letter, item[1][optionIndex]])),
      correctAnswer: optionLetters[item[2]],
      explanation: item[3]
    }));
  }

  const QUESTIONS = Object.entries(rawQuestions).flatMap(([moduleId, items]) => buildQuestions(Number(moduleId), items));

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
