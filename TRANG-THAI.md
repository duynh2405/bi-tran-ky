# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 19/12/2026, bởi Codex)

- Mục tiêu: hoàn thiện Bí Trận Kỳ để đăng CH Play miễn phí. Đang ở giai đoạn 3 sản xuất, theo hướng 2.5D three.js và có chế độ 2D nhẹ.
- Vừa giao đủ YC-01 và YC-02: icon Store, lớp trước icon Android, ảnh bìa, splash và 6 chân dung trong `nguon/codex-anh-store-tuong-20261219/`. Xem [GIAO.md](nguon/codex-anh-store-tuong-20261219/GIAO.md) để mở từng ảnh, xem cỡ và alpha.
- Đã kiểm trong phiên Codex: Python/Pillow báo 10/10 PNG đạt (xem lệnh kiểm trong GIAO.md). Đã xem cả bộ, chữ 陣 ở 48 px và vùng an toàn 264 px của icon Android.
- Chưa gắn ảnh vào game hay Android, chưa chụp giao diện PC/360 px hoặc ảnh Store YC-03, chưa build APK/AAB. Chưa nghe nhạc hoặc đo 3D trên điện thoại thật.
- Mốc UI đã ghi nhận ở `e314d0c`: thẻ thông tin khi chạm giữ/chuột phải, chọn Tướng dạng 6 huy chương, bàn chơi ở giữa và chuyển cảnh 圖/佈/戰. Bản trước đã có lưu ván dở, cài đặt, nhạc nền và giao diện sơn mài.
- Chờ Sếp: chốt appId `com.lumalab.bitranky` và chơi thử trên điện thoại để kiểm FPS, nhiệt và nhạc.
- Tiếp theo: Claude gắn icon/splash Android và chân dung theo ID, đặt chữ/logo trên ảnh bìa/splash, soát PC và 360 px, chụp YC-03 từ game thật. Sau đó đến giai đoạn 4 đóng gói Store.
- Lệnh: `node selftest.js`, `npm run build`, `npm run android:sync`. JDK tại `C:\Android\jdk21`, SDK tại `C:\Android\Sdk`.
- Đừng vấp: sửa 3D ở `src/render3d.js` rồi chạy `npm run build3d`. Lưu ván dùng `btkSave`, cài đặt `btkPrefs`. Ảnh nguồn theo [quy chuẩn hình ảnh](docs/QUY-CHUAN-HINH-ANH.md).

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

## Hiện tại (cập nhật 19/12/2026 khuya, bởi Claude)

- Mục tiêu: hoàn thiện để đăng CH Play miễn phí. Kế hoạch 5 giai đoạn: 0 nền ✓ → 1 làm thử 3D ✓ → 2 quy chuẩn + cảnh mẫu ✓ → 3 sản xuất (đang) → 4 đóng gói Store → 5 thử kín. Hướng B (2.5D three.js + 2D nhẹ).
- Vừa xong (Sếp giao "nâng UI/UX, tự lên plan rồi làm"): màn chính mới (núi sơn thủy vẽ bằng mã, menu Chơi với máy / 2 người / Viễn Chinh sắp ra mắt, độ khó dạng nút gạt, thành tích thắng-thua với máy); **Tiếp tục ván dở** (lưu ván vào máy sau mỗi nước, khóa `btkSave`); bố cục đánh mới: thanh 2 người chơi trên/dưới bàn (Tướng, chiêu còn/đã dùng, quân đã ăn, chấm "đang nghĩ"), nút Chiêu/Đi lại/Đầu hàng sát tay dưới cùng (đầu hàng bấm 2 lần mới tính); hiệu ứng Chiếu (chữ 將 bút son), chiêu Tướng (dải ấn vàng), màn kết quả ấn son 勝/敗/和 + số nước/quân ăn; mẹo hướng dẫn ván đầu (5 mẹo, tắt được); màn Cài đặt (âm thanh, nhạc nền, rung, 3D, giảm chuyển động, mẹo); nhạc nền đàn tranh ngũ cung tạo bằng mã; trang `privacy.html` (không thu thập dữ liệu); `docs/QUY-CHUAN-HINH-ANH.md`; cảnh 3D: phản chiếu môi trường, vân gỗ, chữ khắc lõm, sương thành mây, lá sen trên suối.
- Sau đó Sếp chê "vẫn xấu": đã thay lớp áo sang "hộp cờ sơn mài cung đình" (nền sơn mài đen ấm + hoa văn mây chìm, nút vàng lá có ánh lướt, nút phụ sơn son, icon trong huy chương viền vàng, khung chỉ vàng đôi + góc hoa văn, cặp quân 帥/將 ngà lớn ở màn chính, núi tông mực ấm vẽ theo tỉ lệ màn hình). Chờ Sếp duyệt; ảnh vẽ thật (nền, icon, chân dung) vẫn chờ Codex theo `docs/YEU-CAU-CODEX.md`.
- Tiếp theo Sếp muốn "gọn, ít chữ, kiểu AAA": bỏ bảng luật địa hình và câu hướng dẫn dài; luật chuyển vào **thẻ nổi** (chạm giữ 0,42 s hoặc chuột phải vào quân/ô/bàn, chạm thanh Tướng, chạm giữ nút chiêu, chạm chip địa hình; `showInfo`/`cellInfo`/`holdable` trong index.html); pha 1 chỉ còn chip biểu tượng; chọn Tướng thành 6 huy chương một hàng + nút Chi tiết; khi đánh bỏ khung bên phải (PC) để bàn đứng giữa; khung HUD góc vàng quanh bàn; màn chuyển cảnh 圖/佈/戰 giữa các pha.
- Đã cài JDK 21 (`C:\Android\jdk21`) + Android SDK (`C:\Android\Sdk`: platform 37.0, build-tools 37.0.0, platform-tools), `android/local.properties` trỏ vào đó. CHƯA build APK (Sếp dặn chưa cần). Khi build: `JAVA_HOME=C:\Android\jdk21`; sdkmanager bản mới dùng tên gói dạng `platforms/android-37.0` (gạch chéo).
- Đã kiểm: 163 test đạt; trình duyệt PC 1280 và 360px: màn chính, bày binh, đánh, chiếu, chiêu, kết quả, cài đặt, tiếp tục ván dở; bản gộp `dist` không tải tệp ngoài, 3D 59–60 FPS khi động, không lỗi console. CHƯA nghe thử nhạc thật (máy kiểm không có loa) — Sếp nghe giúp. CHƯA đo trên điện thoại thật.
- Chờ Sếp: 1) chơi thử trên điện thoại (bật 3D, báo FPS + máy + nóng không; nghe nhạc nền có dễ chịu không); 2) chuyển `docs/YEU-CAU-CODEX.md` cho Codex (icon, ảnh bìa 1024×500, splash, 6 chân dung Tướng); 3) chốt appId `com.lumalab.bitranky`.
- Việc tiếp theo: gắn ảnh Codex (icon/splash vào `android/`, chân dung Tướng vào ô chọn Tướng) → Giai đoạn 4: build AAB ký số, ảnh chụp Store, mô tả Store. Song song: Viễn Chinh.
- Lệnh: test `node selftest.js`; build `npm run build`; chơi dev `python -m http.server 8731`; app `npm run android:sync`. Push `main` → https://duynh2405.github.io/bi-tran-ky/.
- Đừng vấp: sửa 3D ở `src/render3d.js` rồi `npm run build3d`. 3D chỉ vẽ (`snap3d()` → `V3.update`). Cài đặt lưu khóa `btkPrefs`, mẹo đã xem `btkTut`, thành tích `btkRec`. Đo FPS phải hiện khung trình duyệt. Trình duyệt kiểm đặt "giảm chuyển động" nên công tắc đó tự bật theo hệ thống. `node_modules/`, `www/`, `sim/` không vào git.

- 19/12/2026 tối: cân bằng bằng AI (~2.700 ván), đổi giá, thêm bù cho Đen.
- 19/12/2026: tạo dự án, làm M1 (engine+selftest), M3 (bản đồ), M2 (mua quân), M4 (AI) và giao diện hoàn chỉnh trong một phiên.
