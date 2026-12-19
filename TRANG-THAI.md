# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 19/12/2026 khuya, bởi Claude)

- Mục tiêu đang theo: luật hay hơn, content cuốn hơn. Thứ tự: Chọn Tướng (XONG) → địa hình mới (XONG, chờ Sếp chơi thử) → Viễn Chinh (roguelike, CHƯA LÀM).
- Vừa xong: bộ địa hình mới Sếp duyệt (Linh Tuyền cạn sau 1 lần, Thành Lũy, Truyền Tống, Phục Địa bẫy ẩn mọi ván) + nước đầu ván không ăn Tướng + AI tránh lặp thế khi đang hơn. Đo 300 ván (xem `BALANCE.md`): mỗi ô có tác dụng 48–92% số ván. `node selftest.js` 163 đạt. Đã chụp PC + 360px. Đã push.
- Đang dở / chưa kiểm: chưa ai chơi bằng tay. Hòa 33,7% (lặp thế), cao hơn bộ cũ (~27%). Linh Tuyền vẫn đi cùng chiến thắng 92% (có thể chỉ là tương quan). Chưa đo lại cân bằng 6 Tướng với địa hình mới (Địa Sư có thể yếu đi vì 1/3 số map không có Linh Tuyền). Chế độ 2 người: bẫy ẩn hết khi đánh, chưa thử bằng tay.
- Chờ Sếp: chơi thử bộ địa hình mới, nói ô nào chán / quá mạnh.
- Việc tiếp theo: 1. đo lại cân bằng Tướng (`node balance.js gen ...`); 2. Viễn Chinh; 3. nếu hòa vẫn nhiều: cho AI kế hoạch tấn công hoặc rút luật 60 nước.
- Lệnh: test `node selftest.js`; chơi dev `python -m http.server 8731`; gộp `python build.py`; đo địa hình `node tools/terrstat.js 25 5001 > sim/terrX_0.jsonl` (chạy song song nhiều seed) rồi `node tools/terrsum.js terrX_`; đo Tướng `node balance.js gen 36 1 2 160 > sim/gen_0.jsonl` rồi `node tools/gensum.js gen_`. Push `main` → link https://duynh2405.github.io/bi-tran-ky/ tự cập nhật.
- Đừng vấp: bẫy nằm trong `st.traps` (bí mật); AI `chooseMove` tự xóa bẫy của đối thủ trước khi tìm nước, đừng bỏ đoạn đó. Quân bị giữ: `st.stuck[i]` = số lượt còn lại. Nước nhảy cổng không thẳng hàng: hàm nào đi theo đường thẳng giữa from→to phải kiểm thẳng hàng trước. `st.n` đếm nước; `st.n===0` cấm ăn Tướng. Code Cao Sơn/Cầu/Cổ Mộ vẫn còn trong engine (chiêu Thần Xạ dùng chế độ 'mountain').

## Quyết định còn hiệu lực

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
