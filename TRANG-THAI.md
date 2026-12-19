# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 19/12/2026 khuya, bởi Claude)

- Mục tiêu đang theo: làm luật hay hơn, content cuốn hơn. Thứ tự Sếp chốt: Chọn Tướng (XONG) → nghiên cứu lại địa hình (ĐANG LÀM) → Viễn Chinh (roguelike).
- Vừa xong: Chọn Tướng, 6 vị có nội tại + chiêu 1 lần (xem `CLAUDE.md`, `BALANCE.md`). Đo 576 ván: cả 6 Tướng thắng 46,7–54,2%. AI biết dùng chiêu. `node selftest.js` 139 đạt. Đã chụp PC + 360px, không lỗi console. Đã push, link chơi tự cập nhật.
- Đang dở: đo địa hình (288 ván, `tools/terrstat.js`): Cao Sơn kích hoạt 4% số ván, Cầu 13%, Cổ Mộ 16% (gần như ô chết); Linh Tuyền 93%, mỗi ván 5,5 lần, bên dùng nhiều hơn thắng 92% (quá mạnh). Đã gửi Sếp đề xuất địa hình mới, CHƯA sửa luật (luật địa hình đã chốt, phải hỏi).
- Chờ Sếp: 1) duyệt bộ địa hình mới; 2) cách sửa lỗi có sẵn: ~7% ván ngẫu nhiên kết thúc ở nước 1–2 vì Pháo một bên ngắm thẳng Tướng bên kia qua đúng 1 ngòi lúc khai màn.
- Việc tiếp theo: làm địa hình Sếp duyệt + đo lại bằng `tools/terrstat.js`; sửa lỗi Pháo khai màn; rồi Viễn Chinh.
- Lệnh: test `node selftest.js`; chơi dev `python -m http.server 8731`; gộp `python build.py`; đo Tướng `node balance.js gen 36 1 2 160 > sim/gen_0.jsonl` rồi `node tools/gensum.js gen_`; đo địa hình xem cuối `BALANCE.md`. Push lên `main` là link https://duynh2405.github.io/bi-tran-ky/ tự cập nhật sau ~1 phút.
- Đừng vấp: chiêu Tướng là nước có `mv.skill`; `legalMoves(st, true)` bỏ chiêu (AI dùng ở nút sâu). `movesFrom` chỉ trả nước thường. `sim/` không vào git; công cụ đo ở `tools/`.

## Quyết định còn hiệu lực

- 19/12: thêm Chọn Tướng (6 vị), số liệu chốt sau 576 ván: Mưu Sĩ +8, Mãnh Tướng Xe 28, Thần Xạ Pháo 13, Kỵ Tướng Mã 11, Thiết Bích Sĩ/Tượng 2, Địa Sư Linh Tuyền 2 lượt.

- 19/12: giá mới Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3 và Đen +8 điểm (108) do đo bằng AI, xem `BALANCE.md`.
- 19/12: tự viết engine (không dùng engine tải sẵn: Pikafish GPL + NNUE cấm thương mại, không hiểu luật địa hình). Kiểm engine gốc bằng perft chuẩn.
- 19/12: hòa khi lặp thế 3 lần hoặc 120 nước (60 mỗi bên) không ăn quân; hết nước đi thì THUA; bỏ luật chiếu dai.
- 19/12: Pass & Play dùng màn che toàn màn hình khi đổi người xếp quân.

<!-- LICH-SU -->
## Lịch sử (không nạp tự động; chỉ tra khi cần)
- 19/12/2026 tối: cân bằng bằng AI (~2.700 ván), đổi giá, thêm bù cho Đen.
- 19/12/2026: tạo dự án, làm M1 (engine+selftest), M3 (bản đồ), M2 (mua quân), M4 (AI) và giao diện hoàn chỉnh trong một phiên.
