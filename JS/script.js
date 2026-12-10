/* ============================================================
   FILE JAVASCRIPT DÙNG CHUNG CHO TOÀN BỘ WEBSITE
   Quy tắc:
   1. Khai báo hàm bằng function
   2. Dùng const và let
   3. Báo kết quả bằng alert
   4. Đóng hộp thoại bằng bootstrap.Modal.getInstance(...).hide()
   5. Form kiểm tra xong thì return false
   6. Tên hàm tiếng Việt không dấu dạng camelCase
============================================================ */

// Hàm bật/tắt menu 3 gạch ngang trên thiết bị nhỏ (mobile/tablet)
function batTatMenuMobile() {
  const menu = document.getElementById("menuChinh");
  if (menu) {
    menu.classList.toggle("hien-thi");
  }
}

// Hàm thông báo dành cho các chức năng / tư liệu đang chờ đi thực tế
function thongBaoDangCapNhat(tenLang) {
  alert("Dữ liệu thực tế của " + tenLang + " (văn bản khảo sát, bộ ảnh xưởng nghề, video phỏng vấn nghệ nhân) đang được nhóm đi thực địa thu thập và sẽ cập nhật sớm nhất!");
}

// Hàm kiểm tra form liên hệ / đóng góp ý kiến
function kiemTraLienHe() {
  const hoTen = document.getElementById("hoTen").value.trim();
  const soDienThoai = document.getElementById("soDienThoai").value.trim();
  const email = document.getElementById("email").value.trim();
  const noiDung = document.getElementById("noiDung").value.trim();

  if (hoTen === "") {
    alert("Vui lòng nhập họ và tên của bạn!");
    return false;
  }

  if (soDienThoai === "") {
    alert("Vui lòng nhập số điện thoại liên hệ!");
    return false;
  }

  if (email === "") {
    alert("Vui lòng nhập địa chỉ email!");
    return false;
  }

  if (noiDung === "") {
    alert("Vui lòng nhập nội dung đóng góp ý kiến hoặc tư liệu của bạn!");
    return false;
  }

  alert("Cảm ơn bạn " + hoTen + " đã gửi tư liệu đóng góp cho dự án gìn giữ làng nghề truyền thống! Ban biên tập sẽ kiểm tra và phản hồi sớm.");
  document.getElementById("formLienHe").reset();
  return false;
}

// Hàm kiểm tra form đăng ký tham gia tour trải nghiệm làng nghề
function kiemTraDangKyTour() {
  const hoTen = document.getElementById("tourHoTen").value.trim();
  const sdt = document.getElementById("tourSdt").value.trim();
  const langNghe = document.getElementById("tourLangNghe").value;
  const soNguoi = document.getElementById("tourSoNguoi").value;

  if (hoTen === "") {
    alert("Vui lòng nhập họ tên người đăng ký!");
    return false;
  }

  if (sdt === "") {
    alert("Vui lòng nhập số điện thoại!");
    return false;
  }

  if (langNghe === "") {
    alert("Vui lòng chọn làng nghề bạn muốn trải nghiệm thực tế!");
    return false;
  }

  if (soNguoi === "" || parseInt(soNguoi) <= 0) {
    alert("Vui lòng nhập số lượng người tham gia hợp lệ!");
    return false;
  }

  alert("Đăng ký thành công cho đoàn " + soNguoi + " người tham gia trải nghiệm tại " + langNghe + "! Trưởng đoàn khảo sát sẽ liên hệ xác nhận lịch trình.");
  
  // Đóng modal đăng ký nếu có mở qua modal
  const modalElement = document.getElementById("modalDangKyTour");
  if (modalElement) {
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    if (modalInstance) {
      modalInstance.hide();
    }
  }

  document.getElementById("formDangKyTour").reset();
  return false;
}

// Hàm mở modal phát video phỏng vấn
function moModalVideo(duongDanVideo, tieuDe) {
  const iframeVideo = document.getElementById("khungPhatVideo");
  const tieuDeModal = document.getElementById("tieuDeModalVideo");

  if (iframeVideo) {
    iframeVideo.src = duongDanVideo;
  }

  if (tieuDeModal) {
    tieuDeModal.innerText = tieuDe;
  }

  const modalElement = document.getElementById("modalXemVideo");
  if (modalElement) {
    const modalInstance = new bootstrap.Modal(modalElement);
    modalInstance.show();
  }
}

// Hàm đóng modal video và dừng phát
function dongModalVideo() {
  const modalElement = document.getElementById("modalXemVideo");
  if (modalElement) {
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    if (modalInstance) {
      modalInstance.hide();
    }
  }

  const iframeVideo = document.getElementById("khungPhatVideo");
  if (iframeVideo) {
    iframeVideo.src = "";
  }
}
