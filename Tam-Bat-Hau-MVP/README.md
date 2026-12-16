# Tam Bất Hầu

Prototype một chặng cho ba người. Câm thấy thứ tự chuẩn, Điếc thấy dấu và gửi lệnh, Mù chỉ thấy số ô và có quyền đổi thẻ. Điếc phát lệnh qua TTS trình duyệt. Mù và Câm có dòng khẩu lệnh dự phòng nếu thiết bị không đọc tiếng Việt.

Chạy tại máy bằng Node.js 22+ với `npm start`, rồi mở http://localhost:3000 trong ba tab. Phiên local lưu phòng trong bộ nhớ.

Để chạy trên Vercel, nhập thư mục này vào một project với preset Other. Tạo Redis có REST API tương thích Upstash rồi đặt UPSTASH_REDIS_REST_URL và UPSTASH_REDIS_REST_TOKEN trong project. Function /api/match dùng Redis để đồng bộ giữa các instance. Sau khi cấu hình project, triển khai và thử lại bằng ba trình duyệt riêng. 
