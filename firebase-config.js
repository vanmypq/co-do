// Cấu hình Firebase của dự án co-do-phu-quy (xem HUONG_DAN.md, bước 3).
// Để trống apiKey thì app vẫn chạy ở chế độ cục bộ (chỉ lưu trên máy).
window.FIREBASE_CONFIG={
  apiKey:"AIzaSyBP2-XdFHnTbOzl8TTsjlBz2xb-bk6UA0o",
  authDomain:"co-do-phu-quy.firebaseapp.com",
  projectId:"co-do-phu-quy",
  storageBucket:"co-do-phu-quy.firebasestorage.app",
  messagingSenderId:"382200472744",
  appId:"1:382200472744:web:8099bef8b115accb1b8e9d"
};

// Ghi song song sang Google Sheet (xem HUONG_DAN_GOOGLE_SHEET.md). Để trống = không dùng.
window.SHEET_URL="https://script.google.com/macros/s/AKfycbyK2pg72DXEk0CApXPLQHZJ0C2luKRXBc3A29JT9FGGb8hEIYsjiX25PiYm-nywBVnz/exec";   // dán địa chỉ Web app (kết thúc bằng /exec)
window.SHEET_KEY="12345678";   // trùng với KEY trong Code.gs
