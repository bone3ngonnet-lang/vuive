// Dán URL Web App của Apps Script (kết thúc bằng /exec) vào đây
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxgmXQ_kcGPPCPJJiui9PgCilPnY11JYLQu8mkebUuPQfQbp8119gc_ZYS_g2dKkm1lsg/exec',

  // Tài khoản nhận tiền (hiện mã QR ở tab Chia tiền)
  BANK: {
    image: 'qr.jpg',              // ảnh QR (đặt cùng thư mục với index.html)
    bankId: 'VIB',                // mã ngân hàng theo VietQR
    account: '898683835',
    accountName: 'PHAN THANH HIEN',
    // Tên của chủ tài khoản ĐÚNG NHƯ trong danh sách thành viên của app.
    // Khi ai đó phải chuyển cho người này, app sẽ hiện mã QR có sẵn số tiền.
    // Người này cũng là "thủ quỹ": ai âm chuyển hết cho người này, ai dương thì người này chuyển lại.
    memberName: 'Phan Thanh Hiển'
  }
};
