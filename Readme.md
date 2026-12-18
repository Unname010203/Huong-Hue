# Hương Huế — Đặc sản cố đô

Website giới thiệu và bán đặc sản Huế: bánh kẹo truyền thống, món mặn, trà – cà phê và set quà biếu.

## Logo

<img src="./assets/images/logo.svg" alt="Logo" width="120" />

## Màu chủ đạo

| Vai trò | Màu            | HEX       | Dùng cho                                   |
| :------ | :------------- | :-------- | :----------------------------------------- |
| Chính   | Tím Huế        | `#6B2D5C` | Logo, nút chính, banner, footer            |
| Phụ     | Vàng cung đình | `#D4A017` | Viền, nút nhấn, huy hiệu Top, sao đánh giá |
| Nhấn    | Đỏ gạch        | `#B5442E` | Nhãn “Đặc sản”, số lượng giỏ hàng, chữ phụ |
| Nền     | Kem ngà        | `#FBF6EC` | Nền trang                                  |
| Chữ     | Nâu đen        | `#2E2327` | Nội dung                                   |

## Danh mục trang

| STT | Trang                          | File                   |
| :-- | :----------------------------- | :--------------------- |
| 1   | Trang chủ                      | `pages/index.html`           |
| 2   | Sản phẩm                       | `pages/products.html`        |
| 3   | Set quà                        | `pages/gift-sets.html`       |
| 4   | Chi tiết sản phẩm              | `pages/product-details.html` |
| 5   | Câu chuyện Huế                 | `pages/stories.html`         |
| 6   | Liên hệ & Đặt quà theo yêu cầu | `pages/contact.html`         |
| 7   | Đăng nhập / Đăng ký            | `pages/auth.html`            |

> Cả 7 trang dùng chung CSS tùy chỉnh `assets/styles/main.css` và cấu hình Tailwind `assets/scripts/tailwind-config.js`.

## Chi tiết từng trang

### 1. Trang chủ (`pages/index.html`)

#### Header (cố định khi cuộn)

- Logo **Hương Huế**
- Menu: `Trang chủ` · `Sản phẩm` · `Set quà` · `Câu chuyện Huế` · `Liên hệ`
- Thanh tìm kiếm (`"Tìm mè xửng, trà sen..."`)
- Giỏ hàng, nút `Đăng nhập / Đăng ký`
- Mobile: thu gọn thành nút hamburger

#### Main

- **Banner:** Ảnh sông Hương và Ngọ Môn phủ lớp tím, tiêu đề `"Mang hương vị cố đô về nhà bạn"`, hai nút `"Khám phá đặc sản"` và `"Xem set quà biếu"`
- **Danh mục đặc sản:** `Bánh & Kẹo` · `Món mặn` · `Trà & Cà phê` · `Set quà`
- **Đặc sản nổi bật (4 sản phẩm):**
    - Mè Xửng Dẻo Thiên Hương: `45.000đ`
    - Tré Huế Lá Chuối Gia Truyền: `120.000đ`
    - Trà Sen Hồ Tịnh Tâm: `185.000đ`
    - Hộp Quà Ngũ Vị Cố Đô: `350.000đ`
- **Sản phẩm bán chạy (4 sản phẩm, kèm số lượng đã bán):**
    - `Top 1`, Mắm Ruốc Huế Cô Ri: `85.000đ`, đã bán `1.420`
    - `Top 2`, Bánh Ép Khô Thuận An: `55.000đ`, đã bán `1.180`
    - `Top 3`, Nem lụi Sả Tươi Huế: `135.000đ`, đã bán `940`
    - `Bán chạy`, Cà Phê Rang Mộc Kinh Kỳ: `110.000đ`, đã bán `815`
- **Banner set quà Tết:** `"Set Quà Biếu Hoàng Gia"` kèm nút đặt ngay
- **Câu chuyện Huế:** Làng nghề Bao Vinh, Thủy Biều, Kim Long
- **3 cam kết (Vì sao chọn Hương Huế):** `Nguồn gốc rõ ràng` · `Đóng gói chuẩn quà tặng` · `Giao hàng toàn quốc`
- **Cảm nhận từ thực khách:** 3 nhận xét
- **Nhận ưu đãi mùa lễ & đặc sản mới:** Ô nhập email, mã giảm `10%` đơn đầu

#### Footer (nền tím, chữ kem, viền vàng phía trên)

- **Cột 1:** Logo và câu giới thiệu ngắn
- **Cột 2 — Liên kết nhanh:** Trang chủ, Sản phẩm, Set quà biếu, Câu chuyện Huế
- **Cột 3 — Chính sách:** Đổi trả, Vận chuyển, Thanh toán, Bảo quản thực phẩm
- **Cột 4 — Liên hệ:** 28 Lê Lợi, Phường Phú Hội, TP. Huế · `0234 3826 999` · `chao@huonghue.vn` · Facebook, Instagram, Zalo
- **Dòng cuối:** `© 2026 Hương Huế.`

---

### 2. Các trang còn lại

> Các trang sản phẩm, set quà, câu chuyện, liên hệ và chi tiết sản phẩm dùng chung header/footer của trang chủ. Riêng `pages/auth.html` có bố cục hai cột riêng và footer rút gọn.

#### Sản phẩm (`pages/products.html`)

- **Thanh lọc bên trái:**
    - Nhóm: `Bánh & Kẹo`, `Món mặn`, `Trà & Cà phê`, `Set quà`
    - Khoảng giá: thanh trượt `0đ – 700.000đ` và các nút chọn nhanh (dưới 100k, 100–200k, 200–350k, trên 350k)
    - Đánh giá: từ `4 sao`
- **Khu vực chính:**
    - Thanh sắp xếp phía trên: mới nhất, giá tăng/giảm, bán chạy
    - Lưới `12 sản phẩm` (`3 cột`)
    - Phân trang có trong thiết kế nhưng tự ẩn khi chỉ có 12 sản phẩm (1 trang)

#### Set quà (`pages/gift-sets.html`)

- Banner quà Tết Bính Ngọ 2026
- Lọc theo dịp (`Tất cả`, `Quà Tết gia đình`, `Quà doanh nghiệp`, `Quà biếu tặng`, `Quà du lịch`) và theo giá (dưới 300k, 300–600k, trên 600k)
- `6 set quà`
- Mục `"Tùy chọn theo ý bạn"`
- Dải quà doanh nghiệp có nút `"Nhận báo giá"`
- `3 lợi ích` và đánh giá khách hàng

#### Chi tiết sản phẩm (`pages/product-details.html`)

- Thư viện ảnh, tên, đánh giá sao, giá, chọn khối lượng, số lượng, nút `"Thêm vào giỏ"` và `"Mua ngay"`
- Các tab: `Mô tả` / `Thành phần & bảo quản` / `Vận chuyển` / `Đánh giá`
- Khối đánh giá khách hàng và sản phẩm liên quan

#### Câu chuyện Huế (`pages/stories.html`)

- Banner, mục `Khởi nguồn`, `3 giá trị cốt lõi`, timeline `4 bước` từ làng nghề đến tay khách
- Các làng nghề đối tác, dải số liệu, nút kêu gọi mua sắm

#### Liên hệ & Đặt quà theo yêu cầu (`pages/contact.html`)

- Thông tin liên hệ, thẻ địa chỉ kèm nút `"Xem chỉ đường"` (mở Google Maps), giờ mở cửa
- Biểu mẫu hai tab:
    - `"Liên hệ"`
    - `"Đặt set quà theo yêu cầu"` (loại quà, ngân sách, số lượng, ngày nhận, lời chúc in trên thiệp)
- Mục hỏi đáp (`FAQ`) bên dưới

#### Đăng nhập / Đăng ký (`pages/auth.html`)

- Bố cục chia đôi: ảnh thương hiệu bên trái, thẻ biểu mẫu hai tab bên phải
- **Tab Đăng nhập:** Đăng nhập bằng email hoặc số điện thoại, có `"Quên mật khẩu?"`, đăng nhập bằng Google/Facebook
- **Tab Đăng ký:** Gồm họ tên, email, số điện thoại, mật khẩu, nhập lại mật khẩu, đồng ý điều khoản
