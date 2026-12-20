# Q-FAIR 2027 – Hosted Buyer Programme landing page

Trang tĩnh (HTML/CSS/JS thuần), mở `index.html` là chạy.

## Chỉnh nhanh (cuối file `index.html`, mục CONFIG)
- `REGISTER_URL`: link form đăng ký. Mọi nút Register / Đăng ký sẽ dẫn tới link này.
- `EVENT_START`: thời điểm đếm ngược (mặc định 05/03/2027 08:00 giờ VN).

## Số liệu thống kê
Trong mục ABOUT, sửa `data-target="200"` (Exhibitors), `1500` (Booths), `30` (Countries) khi có số chính thức.

## Ảnh
- `assets/icons/`: 22 icon lấy trực tiếp từ file Figma (PNG nền trong suốt).
- `assets/img/hero.jpg`: ảnh hero (Hoàng Sa, Trường Sa vẽ bằng SVG đè lên, sửa vị trí trong thẻ `<svg class="hero-map">`)
- `assets/img/2024/`, `assets/img/2025/`: ảnh highlights. Thêm/bớt ảnh thì sửa danh sách `<img>` trong mục HIGHLIGHTS.
- `assets/img/logo.png`: logo tạm cắt từ bản thiết kế, nên thay bằng file logo gốc.

## Đăng lên GitHub Pages
Repo → Settings → Pages → Source: Deploy from a branch → `main` / root.
