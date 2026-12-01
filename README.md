# Dự án Website: Gìn Giữ và Phát Huy Giá Trị Làng Nghề Truyền Thống Việt Nam

Website giới thiệu hành trình trải nghiệm thực tế và bảo tồn giá trị di sản văn hóa tại **3 làng nghề truyền thống Bắc Bộ**, được thực hiện bởi **nhóm sinh viên Trường Ngoại ngữ-Du lịch, Đại học Công nghiệp Hà Nội (HaUI)**.

---

## 1. Nội dung chính của Website
Website tổng hợp bài viết báo cáo thực địa, bộ ảnh xưởng nghề và video phỏng vấn nghệ nhân tại 3 địa điểm:

1. **Làng Tranh Dân Gian Đông Hồ** *(Thuận Thành, Bắc Ninh)*
   - Hơn 400 năm lịch sử với nền giấy điệp óng ánh, 5 sắc màu tự nhiên và kỹ nghệ in ván khắc gỗ.
   - Ghi nhận chuyến tham quan Trung tâm bảo tồn tranh Đông Hồ và trò chuyện cùng **chị Nguyễn Thảo My** (thế hệ thứ 22 gia đình nghệ nhân Nguyễn Đăng Chế).
2. **Làng Lụa Vạn Phúc** *(Hà Đông, Hà Nội)*
   - Hơn 1.000 năm dệt tơ tằm bên dòng sông Nhuệ, nổi danh với lụa vân tinh xảo.
   - Di sản văn hóa phi vật thể quốc gia (2023) và điểm du lịch làng nghề Hà Nội (2026).
3. **Làng Nghề Chạm Khắc Gỗ Sơn Đồng** *(Sơn Đồng, Hà Nội)*
   - Được Hội đồng Thủ công Thế giới công nhận danh hiệu **Làng thủ công thế giới về tác phẩm chạm khắc gỗ tâm linh và sơn mài mạ vàng** (17/01/2026).
   - Phỏng vấn **nghệ nhân chú Hà** (hơn 40 năm gắn bó nghề) cùng video ghi hình trực tiếp tại xưởng.

---

## 2. Cấu trúc thư mục
```text
Web_Safeguard_Traditional_Craft_Village/
├── index.html              # Tự động chuyển hướng vào HTML/index.html cho GitHub Pages
├── HTML/
│   ├── index.html          # Trang chủ tổng quan dự án & 3 làng nghề
│   ├── tranhDongHo.html    # Bài báo cáo chi tiết Tranh Đông Hồ
│   ├── langLua.html        # Bài báo cáo chi tiết Làng lụa Vạn Phúc
│   ├── langSonDong.html    # Bài báo cáo chi tiết Làng nghề Sơn Đồng (+ 3 video thực tế)
│   └── lienHe.html         # Trang đóng góp tư liệu & đăng ký tour trải nghiệm
├── CSS/
│   ├── style.css           # Biến màu di sản, bộ nút & nhãn chung, Navbar, Footer
│   ├── trangChu.css        # Giao diện trang chủ
│   ├── chiTietLang.css     # Giao diện bài viết, lưới ảnh & khung video
│   └── lienHe.css          # Giao diện form liên hệ & đăng ký
├── JS/
│   └── script.js           # Xử lý kiểm tra form và thông báo tương tác
├── Images and Video/       # Ảnh thực tế được chắt lọc cho từng làng nghề
└── TaiLieu/                # Các file báo cáo gốc của nhóm
```

---

## 3. Công nghệ & Quy chuẩn thiết kế
* **HTML5, CSS3, Bootstrap 5.3** (chỉ sử dụng hệ thống lưới & căn lề của Bootstrap) và **Bootstrap Icons**.
* **Flat Design (Giao diện phẳng):** Sử dụng bảng màu di sản làng nghề Việt Nam (đỏ chu sa, vàng thếp, nâu gỗ mít, nền ngà giấy dó), không dùng `box-shadow` hay `transition`.

---

## 4. Hướng dẫn xem trực tiếp
Sau khi bật **GitHub Pages** tại `Settings → Pages` (nhánh `main`, thư mục `/ (root)`), truy cập đường dẫn:
> `https://Haitech-Cyberity07.github.io/Web_Safeguard_Traditional_Craft_Village/`
