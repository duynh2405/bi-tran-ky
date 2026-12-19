# CLAUDE.md — Bí Trận Kỳ

Gọi chủ là **Sếp**, trả lời tiếng Việt dễ hiểu. Đọc phần "Hiện tại" của `TRANG-THAI.md` trước. Chạy `node selftest.js` sau mọi thay đổi luật; không báo "xong" khi chưa chạy.

## Cấu trúc
- 3D: `src/render3d.js` (three.js) → `npm run build3d` ra `render3d.js`. App Android: Capacitor (`android/`, `www/` do build.py tạo). Font OFL ở `fonts/`.
- `engine.js` luật Cờ Tướng + 4 địa hình (pure, Node + trình duyệt). `setup.js` bản đồ + mua quân + mẫu. `ai.js` AI Dễ/Vừa. `index.html` giao diện. `build.py` gộp ra `dist\bi-tran-ky.html`. `selftest.js` 174 kiểm tra. `themes.js` (chất liệu bàn/quân/nền/hiệu ứng, 2D và 3D cùng đọc) + `wallet.js` (ví Ngân Lượng, chỉ đồ trang trí). `balance.js`/`analyze.js` mô phỏng cân bằng (dữ liệu trong `sim\`).
- Tách rạch ròi: UI không chứa luật; muốn nối WebSocket thì thay `AI` bằng máy chủ gọi `engine.js`.

## Luật đã chốt (đừng đổi khi chưa hỏi Sếp)
- Bàn 9x10, Đỏ dưới đi trước. Vùng xếp: Đỏ hàng 6-9, Đen hàng 0-3. Giá (đã cân bằng bằng AI 19/12, xem `BALANCE.md`): Xe 30 (≤2), Pháo 16 (≤4), Mã 13 (≤3), Tượng 4 (≤2), Sĩ 4 (≤2), Tốt 3 (≤5, chỉ hàng 3/6), Tướng 0. Ngân sách Đỏ 100, Đen 108 (bù đi sau). Bắt buộc ≥1 Sĩ hoặc Tượng.
- Địa hình (bộ mới 19/12, Sếp duyệt; bộ cũ Cao Sơn/Cầu/Cổ Mộ đo thấy gần như không dùng tới, engine vẫn giữ code nhưng bản đồ không sinh nữa): mỗi map 2 cặp ô đối xứng, chọn 2 trong 3 loại sau. Linh Tuyền: giữ yên 3 lượt → +1 nước (không ăn Tướng), dùng xong thì suối CẠN. Thành Lũy (hàng 3–6): quân đứng trên không bị Xe, Pháo ăn. Truyền Tống (hàng 2–3 và 6–7): Xe/Pháo/Mã/Tốt đứng trên cổng nhảy sang cổng kia (ô trống hoặc địch ≠ Tướng; Tốt chỉ nhảy để tiến).
- Phục Địa (mọi ván): mỗi bên giấu 1 bẫy ở hàng sát sông phía địch (Đỏ hàng 4, Đen hàng 5, không trên ô địa hình). Quân địch ≠ Tướng giẫm vào bị giữ chân 2 lượt của nó, bẫy lộ rồi mất. AI không được biết bẫy của đối thủ.
- Nước đầu tiên của ván không được ăn Tướng (bày binh mù có thể để Pháo ngắm Tướng từ đầu).
- Khối Đá: chặn Xe/Tốt/Mã/Tượng, không bị ăn, làm ngòi Pháo, chắn đường hai Tướng.

- Tướng (19/12, đo 576 ván): Mưu Sĩ +8 ngân sách / Hoán Vị · Mãnh Tướng Xe 28 / Xung Phong · Địa Sư Linh Tuyền 2 lượt / Dời Núi · Thần Xạ Pháo 13 / Xuyên Sơn · Kỵ Tướng Mã 11 / Phi Mã · Thiết Bích Sĩ, Tượng 2 / Kim Thiền. Chiêu 1 lần/ván, không ăn Tướng, không dùng trong nước thưởng. Số liệu ở `setup.js` (GENERALS), luật chiêu ở `engine.js`.

## Tiêu chuẩn ĐẸP (Sếp yêu cầu 19/12)
Mực tàu + ngọc: giấy cổ, quân tròn nổi khối có chữ Hán, sáng ô địa hình, animation trượt/ăn quân (hạt bụi, rung nhẹ), sương mù thật khi bày binh, banner chuyển pha. Không dùng hình khối thô. Mọi thay đổi UI phải chụp ảnh PC và 360px để soát.

## Kiểm thử
`node selftest.js` (thêm `--deep`). Giao diện: `python -m http.server 8731` rồi mở trình duyệt.
