# Tam Bất Hầu
**Đặc tả trò chơi và luật vận hành · v0.2 · 16/12/2026**

Ba người lạ vào cùng một phòng. Một người biết đáp án, một người truyền lệnh, một người điều khiển bàn chơi. Trong ván đầy đủ, cả đội phải xếp thẻ, giải mã chuông rồi về đích trước khi đồng hồ 7 phút về 0.

## Luật chơi nhanh

| Vai | Bạn thấy gì? | Bạn làm gì? |
|---|---|---|
| Câm | Bàn màu và đáp án riêng. | Chọn hai ô cần đổi, bấm **Gửi dấu**. Chỉ Điếc nhận dấu. Nghe lệnh để kịp sửa nếu đồng đội đọc nhầm. |
| Điếc | Bàn màu và hai ô được ghim. Âm thanh tắt. | Kiểm tra số ô rồi bấm **Đọc lệnh**. Mù và Câm cùng nhận khẩu lệnh. |
| Mù | Sáu thẻ xám giống nhau, đánh số từ 1 đến 6. | Nghe lệnh, chọn hai ô rồi bấm **Đổi thẻ**. Bạn là người duy nhất thay đổi bàn chơi. |

## Một lượt đổi thẻ

Dãy đích của Câm từ trái sang phải là **Đỏ – Cam – Vàng – Tím – Lam – Lục**. Số ô gắn với vị trí trên bàn và giữ nguyên khi đổi thẻ.

| Bàn của Câm | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Trước lượt | Cam | Đỏ | Vàng | Tím | Lục | Lam |
| Sau lượt | Đỏ | Cam | Vàng | Tím | Lục | Lam |

Câm ghim ô 2 và 1. Điếc phát “Đổi ô 2 và ô 1”. Mù thực hiện một lần đổi. Dấu và lệnh cũ biến mất. Câm ghim tiếp ô 5 và 6 để hoàn thành dãy.

## Phạm vi từng bản

**MVP đã đóng gói** có một chặng xếp thẻ trong 3 phút. Xếp đúng dãy trước khi hết giờ là thắng. Cả đội dùng các nút lệnh. Mù và Câm có thêm dòng chữ dự phòng cho giọng đọc tiếng Việt.

**Thiết kế đầy đủ v0.2** có ba chặng trong 7 phút, hỗ trợ mic theo vai và cho phép kết nối lại. Các trang sau mô tả luật mục tiêu và tiêu chí kiểm thử.

---

# Vận hành một ván

Máy chủ giữ đáp án, trạng thái bàn, vai và đồng hồ. Mỗi người nhận dữ liệu theo vai. Cả ba cùng thấy tiến độ, thời gian còn lại và kết quả của đội.

## Từ hàng chờ đến kết quả

| Trạng thái | Quy tắc chuyển trạng thái |
|---|---|
| Tìm trận | Ghép ba phiên riêng biệt từ hàng chờ chung. Hiện số người đã vào. Cho rời hàng chờ và trả lại chỗ trống. |
| Nhận vai | Chia ngẫu nhiên, mỗi vai đúng một người. Mỗi màn hình hiển thị nhiệm vụ và nút thao tác của vai đó. Bắt đầu tính giờ khi cả ba đã tải xong. |
| Đang chơi | Mở chặng kế ngay khi đạt điều kiện. Dùng chung 7 phút. Đội có thể dùng thời gian tiết kiệm ở chặng trước cho chặng sau. |
| Gián đoạn mạng | Tạm dừng thao tác và đồng hồ tối đa 30 giây cộng dồn mỗi ván. Khi đủ người, khôi phục đúng vai và bàn mới nhất. Nếu hết hạn chờ, kết thúc với kết quả **Gián đoạn**. |
| Kết thúc | Máy chủ ghi thắng khi nhận bước về đích trước hạn. Hết giờ thì thua. Khóa thao tác, hiện số chặng đã qua, thời gian chơi và lỗi của đội. Cho phép tìm ván mới. |

## Ai nhận được tín hiệu?

| Tín hiệu | Câm | Điếc | Mù |
|---|---|---|---|
| Dấu do Câm gửi | Xem lựa chọn của mình | Nhận dấu | Ẩn |
| Giọng đọc hệ thống (TTS) | Nghe | Chỉ thấy nút đã bấm | Nghe |
| Mic của Điếc | Nghe | Tắt đầu ra | Nghe |
| Mic của Mù | Nghe | Tắt đầu ra | Người nói |
| Chuông | Nghe và thấy rung | Chỉ thấy rung | Nghe và thấy rung |

**Quyền giao tiếp.** Câm bị khóa mic và chat chữ. Điếc tắt toàn bộ âm thanh đầu ra. Mù thấy màn hình đen trắng. Khóa chat chữ tự do trong phòng. Người nghe có thể tắt giọng đồng đội mà vẫn nhận TTS. Cho phép báo cáo hoặc chặn sau ván.

**Khi cả đội tắt mic.** Điếc chủ động bấm nút phát lệnh theo chặng. Mỗi lần chỉ phát một lệnh. Lệnh mới thay lệnh cũ. Người chơi có thể thử âm thanh tại sảnh trước khi vào hàng chờ.

---

# Luật ba chặng

Mốc 1, 2 và 4 phút dưới đây dùng để cân chỉnh độ khó khi chơi thử. Đồng hồ chung là giới hạn thời gian duy nhất.

## 1 · Xếp sáu thẻ  /  1 phút

Mỗi màu xuất hiện đúng một lần. Máy chủ xáo sáu thẻ, loại dãy đã đúng từ đầu. Câm thấy dãy đích ở trang 1. Điếc nhận tối đa hai dấu. Mù chọn hai ô khác nhau rồi xác nhận, hoặc kéo một thẻ sang ô kia. Thả ra ngoài hoặc về ô cũ sẽ hủy thao tác.

Máy chủ đổi đồng thời hai thẻ, xóa dấu và lệnh, rồi kiểm tra cả dãy. Chỉ báo hoàn thành khi đủ sáu ô đúng. Nếu lần lượt đưa đúng thẻ vào từng ô từ trái sang phải, đội cần tối đa **5 lần đổi**. Đội được phép sửa sai đến khi hết giờ.

## 2 · Giải mã chuông  /  2 phút

Mù gõ chuông đang hoạt động. Mỗi lần gõ, cả ba màn hình cùng hiện vòng sóng. Câm và Mù nghe âm. Câm dùng bảng mã riêng ghép bốn cao độ với bốn màu, rồi ghim một trong bốn nút màu có số. Điếc đọc số nút. Mù bấm nút tương ứng.

Cho phép gõ lại cùng âm. Chỉ nhận câu trả lời sau khi chuông đã vang. Mỗi lần bấm hợp lệ đều xóa dấu và lệnh. Bấm sai tính một lỗi và giữ lượt hiện tại. Bấm đúng chuyển lượt. Qua chặng sau **4 lượt đúng**.

## 3 · Vượt đường bẫy  /  4 phút

Câm thấy lối an toàn và ghim một ô kề. Điếc thấy vị trí hiện tại và dấu, chọn **Trái, Phải, Tiến hoặc Lùi**. Ba màn hình dùng chung hướng nhìn. Tiến là lên trên, Lùi là xuống dưới. Mù di chuyển đúng một ô mỗi lần bấm rồi đứng yên.

Chỉ Câm nhận dữ liệu tuyến an toàn. Trên màn hình Mù, ô bẫy và ô an toàn có cùng độ sáng, viền và hiệu ứng. Lối đi giữ cố định trong từng đoạn và chỉ có thể đổi tại điểm kiểm soát. Mỗi bước hợp lệ xóa dấu và lệnh. Đi vào bẫy tính một lỗi và đưa nhân vật về điểm kiểm soát gần nhất, hoặc ô xuất phát nếu chưa qua mốc nào. Chạm ô đích trước hạn là thắng.

## Khi đồng đội truyền sai

Khi đổi chặng hoặc về điểm kiểm soát, xóa toàn bộ dấu và ngắt lệnh đang phát. Nếu Mù chưa thao tác, Câm thay dấu và Điếc phát lại lệnh. Nếu Mù đã thao tác, cả đội căn cứ vào bàn mới. Máy chủ từ chối yêu cầu dùng phiên bản bàn cũ. Giao diện tải lại trạng thái hiện tại để người chơi chọn lại.

---

# Nghiệm thu và chơi thử

Các tình huống dưới đây là tiêu chí kiểm thử. Đánh giá riêng từng bản vì thời lượng và số chặng khác nhau.

## Ca kiểm thử bắt buộc

| Tình huống | Kết quả cần quan sát |
|---|---|
| Ba người cùng vào | Ba vai khác nhau, cùng một bàn và hạn giờ. Người thứ tư chờ ở phòng khác. |
| Kiểm tra dữ liệu | Mù chỉ nhận vị trí, không nhận màu hay dấu. Điếc không nhận đáp án. Chỉ Mù được đổi thẻ, bấm đáp án và di chuyển. |
| Đổi thẻ và gửi lặp | Đổi một cặp hai lần với cùng phiên bản chỉ có hiệu lực một lần. Dấu và lệnh cũ biến mất ngay sau lượt được chấp nhận. |
| Tắt mic cả đội | Điếc bấm phát lệnh. Câm và Mù nghe đúng một lần. Điếc không nghe. Kiểm tra riêng âm thanh và chữ dự phòng. |
| Gõ lại và trả lời sai | Cả ba thấy chuông rung mỗi lần gõ. Bấm sai xóa dấu, giữ lượt. Sau bốn lượt đúng chỉ mở chặng 3 một lần. |
| Di chuyển và gặp bẫy | Có đúng bốn hướng. Một lần bấm đi một ô. Dấu mất sau mỗi bước. Vào bẫy trở về đúng mốc. |
| Mất mạng và hết giờ | Thử hai lần ngắt cộng dồn qua 30 giây. Xác minh kết quả gián đoạn. Thử riêng thao tác đến đúng hạn giờ và kiểm tra máy chủ từ chối. |

## Hai chỉ số cho nhóm chơi lần đầu

**Thời gian đến lần đổi đúng đầu tiên.** Đề xuất đo từ lúc cả ba nhận vai đến lần đổi đầu tiên làm tăng số ô đúng. Báo trung vị của các đội đạt được, số đội chưa đạt và tỷ lệ đạt trong 60 giây đầu.

**Tỷ lệ qua chặng 1 khi tắt mic.** Chia số đội qua chặng 1 trong thời hạn ván cho tổng số đội bắt đầu với cả ba mic tắt và giữ tắt trong chặng. Báo cả tử số và mẫu số. Dưới **80%**, rà lại hướng dẫn nhận vai, cách hiển thị dấu và nút đọc lệnh.

## Đối chiếu với MVP hiện có

Gói MVP bắt đầu tính giờ khi đủ ba phiên và hỗ trợ tải lại trong cùng phiên. Bản này chưa có mic trực tiếp, hai chặng sau, tạm dừng 30 giây hay đo tự động hai chỉ số. Dãy đích cố định có thể được ghi nhớ. Khi chơi thử, ghi riêng các đội đã biết đáp án.
