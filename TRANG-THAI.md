# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 19/12/2026 tối, bởi Claude)

- Mục tiêu đang theo: hoàn thiện để đăng CH Play miễn phí. Kế hoạch đồ họa 5 giai đoạn (gửi Sếp trong chat 19/12): 0 nền → 1 làm thử 3D → 2 quy chuẩn + cảnh mẫu → 3 sản xuất → 4 đóng gói Store → 5 thử kín. Sếp chốt hướng B (2.5D three.js, có chế độ 2D nhẹ).
- Vừa xong Giai đoạn 0: nhúng font OFL cắt gọn (`fonts/`: LXGW WenKai TC 41 KB cho chữ Hán + tiêu đề, Be Vietnam Pro cho chữ thường); AI chạy ngầm (`ai-worker.js`, bản gộp dựng worker từ Blob), luồng giao diện đứng tối đa 18 ms khi máy nghĩ; viền bàn 34→28 nên ô 2D ở khổ 360px = 40×40px (9 cột nên không thể ≥44); rung phản hồi (`buzz`, Capacitor Haptics); khung app Android Capacitor 9 (`android/`, appId tạm `com.lumalab.bitranky`).
- Vừa xong Giai đoạn 1 (làm thử): `src/render3d.js` (three.js, gói bằng esbuild ra `render3d.js`), nút 2D/3D trên thanh đầu trang (nhớ lựa chọn), hiện FPS. Có bàn gỗ, quân đĩa dày chữ khắc, bóng đổ, 3 địa hình dạng khối, sương bày binh, quân trượt theo cung, ăn quân văng ra + hạt + rung camera, nhảy cổng bay cao. Đo PC: 60 FPS khi có hoạt cảnh, nghỉ hãm 30 FPS (chỉ khi có suối/cổng, không thì ngừng vẽ). 360px: chạm trúng 90/90 ô, lệch 40% vẫn trúng; ô 3D hàng xa 36×33, gần 39×39px.
- Chưa kiểm / còn dở: CHƯA đo FPS trên điện thoại Android thật (điều kiện 1 của làm thử). CHƯA build APK: máy thiếu JDK 21 + Android SDK 37 (khoảng 1,5 GB, cần Sếp đồng ý cài). Bản gộp 817 KB (three.js 560 KB). 3D chưa có: bảng hint chiêu/bẫy đẹp, hiệu ứng chiếu/bẫy sập riêng, sương mềm (đang là khối mờ).
- Chờ Sếp: 1) mở link trên điện thoại, bấm nút 3D, chơi vài ván, báo số FPS góc trái + máy gì + có nóng không; 2) đồng ý cài JDK 21 + Android SDK để build APK; 3) chốt appId (đổi được trước lần tải lên Store đầu tiên, sau đó KHÔNG đổi được).
- Việc tiếp theo: Sếp duyệt làm thử → Giai đoạn 2 (trang quy chuẩn hình ảnh + một cảnh mẫu hoàn chỉnh). Song song: Viễn Chinh.
- Lệnh: test `node selftest.js`; build `npm run build` (= esbuild render3d + `python build.py` → `dist/` và `www/`); chơi dev `python -m http.server 8731`; đồng bộ app `npm run android:sync`. Push `main` → https://duynh2405.github.io/bi-tran-ky/.
- Đừng vấp: sửa 3D thì sửa `src/render3d.js` rồi `npm run build3d` (đừng sửa tay `render3d.js` đã gói). 3D chỉ vẽ: đọc `snap3d()` trong index.html, chạm → `onCell`. Đo FPS phải hiện khung trình duyệt (ẩn thì bị hãm 1–2 FPS). Bẫy (`st.traps`) bí mật: AI tự xóa bẫy đối thủ trước khi nghĩ. `node_modules/`, `www/`, `sim/` không vào git.

## Quyết định còn hiệu lực

- 19/12: đăng CH Play miễn phí. Đồ họa đi hướng B: 2.5D three.js + chế độ 2D nhẹ. Đóng gói bằng Capacitor (không dùng TWA). Font chỉ dùng loại OFL, có giấy phép trong `fonts/`.

- 19/12: Sếp duyệt bộ địa hình mới thay Cao Sơn/Cầu/Cổ Mộ: Thành Lũy, Truyền Tống, Phục Địa (mọi ván), Linh Tuyền cạn sau 1 lần. Lỗi Pháo khai màn: em chọn cách cấm ăn Tướng ở nước đầu (Sếp chưa chọn, đổi được).

- 19/12: thêm Chọn Tướng (6 vị), số liệu chốt sau 576 ván: Mưu Sĩ +8, Mãnh Tướng Xe 28, Thần Xạ Pháo 13, Kỵ Tướng Mã 11, Thiết Bích Sĩ/Tượng 2, Địa Sư Linh Tuyền 2 lượt.

- 19/12: giá mới Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3 và Đen +8 điểm (108) do đo bằng AI, xem `BALANCE.md`.
- 19/12: tự viết engine (không dùng engine tải sẵn: Pikafish GPL + NNUE cấm thương mại, không hiểu luật địa hình). Kiểm engine gốc bằng perft chuẩn.
- 19/12: hòa khi lặp thế 3 lần hoặc 120 nước (60 mỗi bên) không ăn quân; hết nước đi thì THUA; bỏ luật chiếu dai.
- 19/12: Pass & Play dùng màn che toàn màn hình khi đổi người xếp quân.

<!-- LICH-SU -->
## Lịch sử (không nạp tự động; chỉ tra khi cần)
- 19/12/2026 tối: cân bằng bằng AI (~2.700 ván), đổi giá, thêm bù cho Đen.
- 19/12/2026: tạo dự án, làm M1 (engine+selftest), M3 (bản đồ), M2 (mua quân), M4 (AI) và giao diện hoàn chỉnh trong một phiên.
