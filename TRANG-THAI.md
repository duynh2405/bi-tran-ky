# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 19/12/2026 buổi tối, bởi Claude)

- Mục tiêu đang theo: game web Cờ Tướng + mua quân xếp mù + 4 ô địa hình, một tệp HTML chạy offline; sau này nối WebSocket làm `.io` 1v1. Sếp muốn vừa hay vừa ĐẸP (mực tàu + ngọc).
- Vừa xong: M1–M4 đủ, giao diện đẹp, VÀ cân bằng bằng AI (xem `BALANCE.md`): đo khoảng 2.700 ván AI-vs-AI. Chốt giá mới Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3 (đội tấn công chênh còn 3,6 điểm); Đen đi sau được +8 điểm (Đỏ từ 57,5% xuống 52,1%). `node selftest.js` 115 đạt, 0 lỗi; perft(4) khớp chuẩn. Đã chạy lại trình duyệt: ngân sách Đen hiện 108, ván vs AI chạy đến chiếu bí, không lỗi console.
- Đang dở / chưa kiểm: chưa ai chơi bằng tay. Số đo cân bằng chỉ do AI sâu 2 nước, sai số ±5%, và hệ số `evaluate` do em đặt. Đội "Rùa" (nhiều Sĩ/Tượng/Tốt) vẫn yếu ~34%. Chưa kéo-thả quân; ô cảm ứng 360px ~38px; chưa nghe thử âm thanh; đã là repo git, đẩy lên GitHub công khai.
- Chờ Sếp: chơi thử `dist\bi-tran-ky.html`, nói đội hình nào thấy quá mạnh/yếu và có thích Đen +8 điểm không (đổi ở `setup.js`, `CFG.blackBonus`).
- Việc tiếp theo: 1. Sếp chơi thử rồi chỉnh giá (`PRICE`) và bù (`CFG.blackBonus`), chạy lại `balance.js` để đo. 2. Đẹp hơn: kéo-thả quân, hiệu ứng Pháo bắn 2 ngòi, nhạc nền. 3. Mỗi lần sửa: commit + `git push` là link điện thoại tự cập nhật sau ~1 phút. 4. Mốc `.io`: WebSocket, commit-reveal đội hình, máy chủ giữ luật.
- Lệnh chạy và kiểm (từ `C:\LUMALab\games\BI-TRAN-KY`): test `node selftest.js` (`--deep` cho perft 4). Chơi dev: `python -m http.server 8731` rồi mở `http://localhost:8731/`. Gộp một tệp: `python build.py` → `dist\bi-tran-ky.html` (71 KB). Mô phỏng cân bằng: xem cuối `BALANCE.md`.
- Đừng vấp: luật ở `engine.js` (pure), `setup.js` bản đồ + mua quân (giá, giới hạn, `CFG.blackBonus`), `ai.js` AI, `index.html` chỉ UI. AI không đọc đội hình đối thủ lúc bày binh. Cổ Mộ: quân ăn ĐỨNG lên ô, khi nó RỜI ô thì ô thành Khối Đá. Nước thưởng Linh Tuyền không ăn Tướng. Cột Tướng phải có ≥1 quân nhà chắn lúc xếp. Tốt chỉ hàng 6 (Đỏ)/hàng 3 (Đen). `balance.js` đọc giá thử từ biến môi trường `BTK_PRICE`, `BTK_BONUS` mà không sửa `setup.js`. Thư mục `sim\` là dữ liệu thô đo cân bằng (có thể xóa, tái tạo được).
- Link chơi (GitHub Pages, nhánh main, thư mục gốc): https://duynh2405.github.io/bi-tran-ky/ — repo https://github.com/duynh2405/bi-tran-ky (công khai). `sim/`, `dist/`, `.claude/` không đưa lên git.
- Đọc thêm khi cần: `CLAUDE.md` (luật chốt, tiêu chuẩn đẹp), `BALANCE.md` (số đo).

## Quyết định còn hiệu lực

- 19/12: giá mới Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3 và Đen +8 điểm (108) do đo bằng AI, xem `BALANCE.md`.
- 19/12: tự viết engine (không dùng engine tải sẵn: Pikafish GPL + NNUE cấm thương mại, không hiểu luật địa hình). Kiểm engine gốc bằng perft chuẩn.
- 19/12: hòa khi lặp thế 3 lần hoặc 120 nước (60 mỗi bên) không ăn quân; hết nước đi thì THUA; bỏ luật chiếu dai.
- 19/12: Pass & Play dùng màn che toàn màn hình khi đổi người xếp quân.

<!-- LICH-SU -->
## Lịch sử (không nạp tự động; chỉ tra khi cần)
- 19/12/2026 tối: cân bằng bằng AI (~2.700 ván), đổi giá, thêm bù cho Đen.
- 19/12/2026: tạo dự án, làm M1 (engine+selftest), M3 (bản đồ), M2 (mua quân), M4 (AI) và giao diện hoàn chỉnh trong một phiên.
