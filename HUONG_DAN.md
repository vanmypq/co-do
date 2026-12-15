# Cờ đỏ trực ban – bản ứng dụng (PWA + Firebase)

App chạy trên Android và iPhone, cài lên màn hình chính, nhập được khi mất mạng và tự đồng bộ khi có mạng. Cờ đỏ KHÔNG cần tài khoản claude.ai.

## Bước 1. Tạo dự án Firebase (làm một lần, miễn phí)
1. Vào https://console.firebase.google.com → Add project → đặt tên (ví dụ co-do-phu-quy). Tắt Google Analytics cho gọn.
2. Menu Build → **Firestore Database** → Create database → chọn chế độ Production → chọn vùng gần nhất (ví dụ asia-southeast1).
3. Menu Build → **Authentication** → Get started → tab Sign-in method → bật **Anonymous**.
4. Firestore → tab **Rules** → xóa nội dung cũ, dán toàn bộ file `firestore.rules` → Publish.

## Bước 2. Lấy cấu hình
Project settings (biểu tượng bánh răng) → Your apps → biểu tượng web `</>` → đặt tên app → Register. Copy khối `firebaseConfig`.

## Bước 3. Dán cấu hình
Mở `firebase-config.js`, dán các giá trị apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId.

## Bước 4. Đưa lên mạng (cần HTTPS)
Chọn một cách:
- **GitHub Pages:** tạo repo, tải toàn bộ file trong thư mục này lên, Settings → Pages → Deploy from branch (main, thư mục root).
- **Firebase Hosting:** cài firebase-tools, chạy `firebase init hosting` (thư mục public = thư mục này), rồi `firebase deploy`.
Sau đó mở địa chỉ của trang trên điện thoại.

## Bước 5. Cài lên màn hình chính
- **Android (Chrome):** menu ⋮ → "Cài đặt ứng dụng" / "Thêm vào màn hình chính".
- **iPhone (Safari):** nút Chia sẻ → "Thêm vào MH chính". Phải dùng Safari.
Mở app một lần khi có mạng để máy lưu sẵn trang, sau đó mở lại được khi mất mạng.

## Bước 6. Thiết lập trong app
Cài đặt → đặt PIN quản trị ngay (ai vào trước đặt được trước) → kiểm tra danh sách lớp, ngày tuần 1, ngày bắt đầu HK2.

## Cập nhật app sau này
Thay file mới, tăng số trong `const V="cdtb-v1"` ở sw.js (ví dụ cdtb-v2), tải lại lên. Máy cũ nhận bản mới sau 1–2 lần mở.

## Lưu ý
- Ai có địa chỉ trang đều đăng nhập ẩn danh được và ghi dữ liệu; PIN lớp, PIN cờ đỏ, PIN quản trị là lớp bảo vệ mềm. Chỉ chia sẻ địa chỉ cho cờ đỏ và giáo viên.
- Dữ liệu (kể cả ghi chú tên học sinh) nằm trên Google Firebase. Hãy hỏi nhà trường/phòng giáo dục có cho phép không.
- Vẫn tải Excel và bản sao lưu mỗi tuần.
- Chưa có cấu hình Firebase thì app vẫn chạy ở chế độ cục bộ (chỉ lưu trên máy).
