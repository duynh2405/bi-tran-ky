# Trạng thái — Bí Trận Kỳ (Hidden Terrain Xiangqi)

<!-- Phiên nào bàn giao thì VIẾT ĐÈ phần Hiện tại, không chồng thêm mục mới. -->

## Hiện tại (cập nhật 20/12/2026, bởi Claude Opus)

- **Mục tiêu**: đăng CH Play miễn phí và dùng web làm cửa ngõ cho người mới. Bản **1.0.2** (versionCode 8, phát hành 20/12 trên GitHub Release `v1.0.2`, `dist/bi-tran-ky-1.0.2.apk` + `.aab`, VirusTotal 0/66), gói `com.lumalab.bitranky`. Web: https://duynh2405.github.io/bi-tran-ky/ (push `main` là lên). Repo GitHub công khai.
- **Vừa xong, đã push và kiểm trên web thật** (commit 33b9684 → 8587867):
  - **Nhập Môn** (`adventure.js` INTRO, khối "Nhập Môn" trong `index.html`): chỉ dạy phần khác Cờ Tướng, gồm 3 bài: m1 Địa hình (thế dàn sẵn, giải thích ô ngay lúc chạm), m2 Bày binh mù + bẫy, m3 Chọn Tướng. Người mới tự vào m1 (khóa `btkNM`). Có tay chỉ `#hand`, nút **💡 Gợi ý** (3 lần/ván, dùng AI Vừa), và mức AI `intro` trong `ai.js`.
  - **Nút Tải bản Android** + bảng minh bạch `#apkSheet`: quyền, quyền riêng tư, mã nguồn, chữ ký, SHA-256, **VirusTotal 0/65**. Hằng `APK` trong `index.html` phải sửa mỗi lần phát hành. Tệp nằm ở GitHub Release `v1.0.1`, tên `bi-tran-ky.apk`.
  - **Nút Góp ý** ở thanh dưới sảnh. Máy chủ `server/src/inbox.js` (Cloudflare, đã deploy) chặn 5 lần/giờ và không lưu IP. Sếp đọc góp ý ở link trong `server/BI-MAT.local.txt` (chỉ có trên máy này, đã gitignore).
  - **Lưu tiến trình bằng Google**: máy chủ `server/src/vault.js` đã deploy, phần gộp nằm ở `sync.js`, giao diện ở Cài đặt → Tài khoản và thẻ "Lưu bằng Google" trên sảnh. **Đã bật 20/12 và đã thử đăng nhập thật trên web** (haiduy2405@gmail.com, bản lưu lên máy chủ không chứa email). Google Cloud dự án `bi-tran-ky`: app In production, Client Web `18494386259-q6imq…` và Client Android (SHA-1 khóa Sếp). Đã cập nhật `privacy.html` và mục Data safety trong `docs/CH-PLAY.md`.
  - Sảnh vừa màn laptop 1366×768 và điện thoại 360×640 (trước đó thanh dưới bị cắt).
  - App Android: đã cài plugin `@capgo/capacitor-social-login` 9.0.3, chỉ bật Google (`capacitor.config.json`). Các quyền quảng cáo và vân tay do thư viện kéo vào đã gỡ trong `AndroidManifest.xml`.
- **Đã kiểm**: `node selftest.js` 217 đạt, 0 lỗi; `cd server; npm test` 14 ok; `npm run build`; gradle `assembleRelease` chạy được (APK mới có quyền INTERNET, VIBRATE, USE_CREDENTIALS). Thử đồng bộ bằng máy chủ giả: gộp đúng, chỉ PUT khi khác, xóa được. Góp ý thật đã đi trọn đường lên máy chủ (còn 1 tin thử của Claude trong hộp). Đã đo vị trí thanh dưới ở 6 cỡ màn. Nhập Môn được phiên Sonnet soát trên bàn 3D thật.
- **Chưa kiểm**: đăng nhập Google trong app Android (bản APK có plugin chưa chạy trên điện thoại thật và **chưa phát hành**).
- **Chờ Sếp**: mở tài khoản Play Console và chọn **dùng khóa ký của chính mình** (xem `docs/CH-PLAY.md`).
- **Tiếp theo**: 1) Sếp cài APK 1.0.2 trên điện thoại, thử đăng nhập Google trong app. Bản sau: tăng `VERSION`, `package.json`, `versionCode`/`versionName`; build; sửa hằng `APK` (ver/mb/sha); GitHub Release asset `bi-tran-ky.apk`; quét VirusTotal bằng link tải (Chrome chỉ upload <10 MB) rồi sửa số 0/N. 2) Ảnh nổi bật 1024×500 vẫn là ảnh cũ, chưa có 3D.
- **Lệnh**: `node selftest.js`; `npm run build` (bắt buộc sau khi sửa JS, vì nó đóng mã `?v=` chống cache); `cd server; npm test`; `npx wrangler deploy`; khóa bí mật: `printf '%s' "$KEY" | npx wrangler secret put TÊN`. Android: `npx cap sync android`, `export JAVA_HOME=C:/Android/jdk21`, rồi gradle qua `gon.py` với đường dẫn tuyệt đối (như lệnh cũ ở Lịch sử). Xem quyền: `aapt2 dump permissions <apk>`.
- **Đừng vấp**: khung xem trước trong app Claude không chạy rAF, nên Nhập Môn và tay chỉ phải thử ở 2D (`__btk.set3D(false)`). Đăng nhập Google mở cửa sổ popup mà Claude in Chrome không điều khiển được: nhờ Sếp chọn tài khoản. Thử không cần Google thì dùng `__btk.acctLogin(token giả)` + fetch giả. Thêm plugin Android thì luôn soát quyền vì thư viện hay kéo AD_ID vào. Không commit `server/BI-MAT.local.txt`, `keystore.properties`, `*.jks`. Từ chuyên môn: "quân lương" (bày binh) khác "Ngân Lượng" (tiền cửa hàng).
- **Đọc thêm**: `docs/CH-PLAY.md`, `docs/GOOGLE-DANG-NHAP.md`, `BALANCE.md`.

## Quyết định còn hiệu lực

- 20/12: Nhập Môn chỉ dạy phần khác Cờ Tướng (Sếp: người chơi đã biết Cờ Tướng). Đăng nhập Google không bắt buộc, máy chủ chỉ lưu mã tài khoản + tiến trình, có nút xóa. Góp ý gửi không cần tài khoản. APK phát qua GitHub Releases; lên CH Play chọn dùng khóa ký của Sếp.

- 19/12 (1.0.1): bàn 3D mặc định, trận đầu hướng dẫn đổi 3D/2D. Ba mức máy Dễ/Vừa/Khó. Ngân sách bày binh gọi là "quân lương". Nút "Đặt bẫy Phục Địa". Ghi công dùng dòng fb.com/duy.luma, không ghi ngày.

- 19/12: Viễn Chinh = 15 ải dàn sẵn (trộn trận đánh và thế chiếu hết), 3 chương. Online 2 máy dùng máy chủ Cloudflare miễn phí, mã phòng 4 số, máy chủ không chứa luật.

- Sếp duyệt Bãi Lầy cho ván thường, giữ 4 ô công khai đối xứng. Viễn Chinh dùng bản đồ cố định của từng ải.

- 19/12: đăng CH Play miễn phí. Đồ họa đi hướng B: 2.5D three.js + chế độ 2D nhẹ. Đóng gói bằng Capacitor (không dùng TWA). Font chỉ dùng loại OFL, có giấy phép trong `fonts/`.

- 19/12: Sếp duyệt bộ địa hình mới thay Cao Sơn/Cầu/Cổ Mộ: Thành Lũy, Truyền Tống, Phục Địa (mọi ván), Linh Tuyền cạn sau 1 lần. Lỗi Pháo khai màn: em chọn cách cấm ăn Tướng ở nước đầu (Sếp chưa chọn, đổi được).

- 19/12: thêm Chọn Tướng (6 vị), số liệu chốt sau 576 ván: Mưu Sĩ +8, Mãnh Tướng Xe 28, Thần Xạ Pháo 13, Kỵ Tướng Mã 11, Thiết Bích Sĩ/Tượng 2, Địa Sư Linh Tuyền 2 lượt.

- 19/12: giá mới Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3 và Đen +8 điểm (108) do đo bằng AI, xem `BALANCE.md`.
- 19/12: tự viết engine (không dùng engine tải sẵn: Pikafish GPL + NNUE cấm thương mại, không hiểu luật địa hình). Kiểm engine gốc bằng perft chuẩn.
- 19/12: hòa khi lặp thế 3 lần hoặc 120 nước (60 mỗi bên) không ăn quân; hết nước đi thì THUA; bỏ luật chiếu dai.
- 19/12: Pass & Play dùng màn che toàn màn hình khi đổi người xếp quân.

<!-- LICH-SU -->

## Cũ: 1.0.1 (19–20/12/2026, bởi Claude)

- **Mục tiêu**: đăng CH Play miễn phí. Bản **1.0.1**, versionCode **7**, gói `com.lumalab.bitranky`. Web: https://duynh2405.github.io/bi-tran-ky/ (GitHub Pages phục vụ thẳng gốc repo, push `main` là lên).
- **Vừa xong (đã push, commit 142df20)**:
  - Cảm giác app: không bôi đen chữ khi giữ nút, `:hover` bọc `@media (hover:hover)` (sửa lỗi màu nút độ khó), chặn menu giữ/kéo ảnh.
  - Âm thanh: nhạc đổi theo pha (`MOODS` trong `index.html`: menu `ky-dao`, bày binh `bgm-bay-binh`, giao chiến `bgm-tran-1/2`, quyết chiến `bgm-quyet-chien` khi trùm hoặc ≤10 quân) + 14 SFX mới (`audio/sfx-*.mp3`, danh sách ở `audio/SFX.md`), thanh âm lượng trong Cài đặt. Nhạc tạo bằng ACE-Step 1.5 qua ComfyUI (`tools/am-thanh/`), bản gốc flac ở `nguon/am-thanh-1.0.1/goc/` (gitignore, chỉ có trên máy).
  - Mức **Khó** (`ai.js`: độ sâu 5, quiescence, killer moves, xếp gốc theo điểm). Đo `tools/levelsim.js` 16 ván: Khó thắng Vừa 11-2 (hòa 3). Thưởng thắng Khó 100 Ngân Lượng.
  - Đoạn mở đầu ~2 giây (`#intro`), chạm để bỏ qua. Bàn 3D mặc định (migration `P.pv=2`). Hướng dẫn đèn rọi (`TIPS`, `#coach`, khóa `btkTut2`), có bước chuyển 3D→2D→3D trận đầu.
  - Bàn Tập chơi vẽ đúng bàn Cờ Tướng. Sương 2D mép mềm; sương 3D không che địa hình và bẫy (`overFog` trong `src/render3d.js`). Huy hiệu địa hình + dấu góc 3D giống hệt 2D.
  - Đổi "điểm" → **quân lương** (biểu tượng bao lương, chạm hiện bóng chú thích `#lqPop`). Nút "Đặt bẫy Phục Địa". Ghi công: dòng fb.com/duy.luma, bỏ ngày, thêm ACE-Step.
  - Xuất `dist/bi-tran-ky-1.0.1.apk` + `.aab` đã ký khóa của Sếp (đã gửi APK cho Sếp).
- **Đã kiểm**: `node selftest.js` 206 đạt 0 lỗi; `npm run build`; gradle `bundleRelease assembleRelease` BUILD SUCCESSFUL; `apksigner verify` đúng chứng chỉ CN=Nguyen Hai Duy; APK có đủ 5 tệp nhạc. Chụp 360px và PC các màn chính (sảnh, cửa hàng, cài đặt, ghi công, tập chơi, Viễn Chinh, online, lộ bản đồ, bày binh, giao chiến, kết thúc) và bàn 3D.
- **Chưa kiểm**: chưa chạy 1.0.1 trên điện thoại thật (nút Back, rung, độ mượt 3D, âm thanh trước lần chạm đầu trong WebView).
- **Chờ Sếp**: cài thử `dist/bi-tran-ky-1.0.1.apk` (cài đè 1.0.0 được) và báo lỗi; mở tài khoản Play Console (25 USD), tải `dist/bi-tran-ky-1.0.1.aab` lên Thử nghiệm kín (≥12 người × 14 ngày), hồ sơ ở [docs/CH-PLAY.md](docs/CH-PLAY.md).
- **Tiếp theo**: 1) sửa lỗi Sếp gặp trên máy thật; 2) chụp lại ảnh Store có bàn 3D (nay chụp được, xem "Đừng vấp"); 3) bản mới thì tăng `VERSION` trong `index.html`, `package.json`, `versionCode`/`versionName` trong `android/app/build.gradle`.
- **Lệnh**: `node selftest.js`; `npm run build3d` (sau khi sửa `src/render3d.js`); `npm run build`; `npx cap sync android`; `export JAVA_HOME=C:/Android/jdk21` rồi `python C:/LUMALab/KHO-TRI-THUC/cong-cu/gon.py --log sim/gradle.log -- C:/LUMALab/games/BI-TRAN-KY/android/gradlew.bat -p C:/LUMALab/games/BI-TRAN-KY/android bundleRelease assembleRelease --no-daemon` → `android/app/build/outputs/`. Đo AI: `node tools/levelsim.js 8 hard medium <seed>`. Máy chủ online: `cd server; npx wrangler deploy`.
- **Đừng vấp**: gradle qua `gon.py` phải dùng đường dẫn tuyệt đối. Chrome headless chụp được WebGL nếu thêm `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; khung xem trước trong app Claude không chạy rAF (ảnh hoạt ảnh sai). `build.py` nhúng SFX vào HTML, nhạc nền (`ky-dao` + `bgm-*`) chép rời vào `www/audio` và `dist/audio`. Không commit `keystore.properties`/`*.jks`/`*.flac`. Từ chuyên môn: ngân sách bày binh là "quân lương", tiền cửa hàng là "Ngân Lượng".

## Cũ: 1.0.0 (cập nhật 19/12/2026, bởi Claude)

- **Mục tiêu**: đăng CH Play miễn phí. Bản **1.0.0**, versionCode **6**, gói `com.lumalab.bitranky`. Web: https://duynh2405.github.io/bi-tran-ky/
- **Vừa xong (đã push, commit 560fccb)**:
  - Viễn Chinh 15 ải dàn sẵn / 3 chương (`adventure.js`; giải thế bằng `tools/stagelab.js`, cân bằng bằng `tools/stagesim.js`).
  - Menu chính mới (thanh trên Nhiệm vụ/ví, Chơi với máy, thẻ Viễn Chinh + Đấu với bạn, thanh dưới Cửa hàng/Tập chơi/Cài đặt).
  - Chơi online 2 điện thoại: máy chủ `server/` (Cloudflare Worker + Durable Object, chỉ chuyển tin) đã deploy tại `wss://bi-tran-ky.haiduy2405.workers.dev` (hằng `NET_URL` trong `index.html`). Mã phòng 4 số, người tạo cầm Đỏ, người cầm Đen thấy bàn lật (2D: CSS `#boardWrap.flip`; 3D: `V3.setFlip`). Tự nối lại khi rớt mạng.
  - Chuẩn bị Store: nút Back Android (`@capacitor/app`), privacy.html có phần online, cấu hình ký trong `android/app/build.gradle` đọc `android/keystore.properties`, ảnh Store 1080×1920 ở `nguon/store-1.0.0-20261219/`, hồ sơ đăng [docs/CH-PLAY.md](docs/CH-PLAY.md).
- **Đã kiểm**: `node selftest.js` 204 đạt 0 lỗi; `npm run build`; `npx cap sync android`; gradle `bundleRelease` + `assembleDebug` BUILD SUCCESSFUL (JDK `C:\Android\jdk21`); AAB chứa bản 1.0.0. Online thử bằng 2 tab trình duyệt qua máy chủ thật: vào phòng, bày binh, đi quân, rớt mạng nối lại, đầu hàng, đấu lại đều đúng.
- **Chưa kiểm**: chưa chạy trên điện thoại thật (không có máy ảo/điện thoại cắm vào); nút Back và rung chỉ kiểm được trên máy thật. Ảnh 3D không chụp được bằng Chrome chạy ngầm nên ảnh Store chỉ có 2D.
- **Chờ Sếp**:
  1. Cài thử APK `dist/bi-tran-ky-1.0.0-thu.apk` (bản debug) lên điện thoại, chơi thử cả online.
  2. Tạo khóa ký: chạy `tools\tao-khoa-ky.ps1` (tự đặt mật khẩu), sao lưu `android\upload-key.jks` + `android\keystore.properties`.
  3. Tài khoản Google Play Console (25 USD). Tài khoản cá nhân mới phải thử kín ≥12 người × 14 ngày trước khi lên chính thức. Các bước và câu trả lời khai báo: [docs/CH-PLAY.md](docs/CH-PLAY.md).
- **Tiếp theo**: sau khi có khóa → `npm run android:sync` rồi `android\gradlew.bat -p android bundleRelease` (đặt `JAVA_HOME=C:\Android\jdk21`) → tải AAB lên Thử nghiệm kín. Sửa lỗi Sếp gặp trên máy thật.
- **Lệnh**: `node selftest.js`; `npm run build`; `python -m http.server 8731`; máy chủ: `cd server; npx wrangler deploy` (đã đăng nhập Cloudflare), thử cục bộ `npx wrangler dev --port 8787` + mở game với `?ws=ws://127.0.0.1:8787`.
- **Đừng vấp**: gradle qua `gon.py` phải dùng đường dẫn tuyệt đối tới `gradlew.bat`. Ảnh Store phải tỉ lệ ≤2:1 (ảnh cũ 1080×2400 sai). Hai tab cùng máy dùng chung khóa ghế `btkNetId` → khi thử đặt `__btk.NET.tok` khác nhau. Không commit `keystore.properties`/`*.jks` (đã gitignore).

## Lịch sử (không nạp tự động; chỉ tra khi cần)

### Mốc cũ 0.12.1 (19/12/2026, Codex)

- Bản **0.12.1**, Android versionCode 4. Mục tiêu phát hành miễn phí trên CH Play. Game chỉ cầm dọc, tác giả Nguyễn Hải Duy (duy.luma).
- Sếp đã duyệt Bãi Lầy cho ván thường. `setup.js` chọn 2 trong 4 loại, mỗi loại một cặp đối xứng, tổng 4 ô công khai. Bãi Lầy nằm ở hai bờ sông, chặn đường đi thẳng của Xe/Pháo. Viễn Chinh vẫn sinh bản đồ cố định của 5 ải qua `generateClassicMap`.
- Bãi Lầy có ảnh [terr-bailay.webp](img/terr-bailay.webp) dùng chung 2D/3D, thẻ luật và dấu nhỏ trên quân đứng ở ô. Ảnh tạo bằng ImageGen theo góc nhìn địa hình Linh Tuyền, với nền bùn ô-liu, vũng nâu và cụm lau nhỏ.
- Cân bằng đã chạy qua `gon.py --log sim/bailay-macdinh-288-9001.log -- node tools/marshstat.js 288 9001 8 default`. AI Vừa độ sâu 2. Bộ mới hòa **95/280 (33,9%)**, bộ cũ **101/286 (35,3%)**. Bộ mới Đỏ thắng 94, Đen thắng 91, điểm Đỏ **50,5%** (bộ cũ 54,4%). Bộ mới chạm trần 8 ván, bộ cũ 2 ván. Có **65/154 (42,2%)** bản đồ Bãi Lầy mà Xe/Pháo thực sự vào ô. Xem [BALANCE.md](BALANCE.md).
- Đã kiểm qua `gon.py`: `node selftest.js` **201 đạt, 0 lỗi**, `npm run build` và `npm run android:sync` (tắt telemetry) đều đạt. Playwright ở 360 và 1280 px kiểm hiện hình, thẻ luật, Xe dừng đúng ô, tiếp tục ván lưu và bản đồ Viễn Chinh. Đã xem ảnh 2D/3D. Công cụ `terrstat.js` và `terrsum.js` cũng nhận đủ dữ liệu Bãi Lầy.
- Các mốc đã làm gồm 5 ải Viễn Chinh, 5 bài Tập chơi, nhiệm vụ ngày, rương, ảnh đợt 2 và 10 SFX Stable Audio 3. Ảnh CH Play cũ tại [GIAO.md](nguon/store-0.11.0-20261219/GIAO.md).
- Chưa build APK/AAB, chưa chơi trên điện thoại thật, chưa phát hành. Nhật ký sao lưu SSD về ổ D chưa đọc được.
- Việc tiếp theo là kiểm trải nghiệm trên thiết bị thật. Có thể theo dõi thêm cặp Thành Lũy + Bãi Lầy sau khi chơi thử. Các lệnh thường dùng gồm `node selftest.js`, `npm run build`, `npm run android:sync`.


### Mốc cũ (cập nhật 19/12/2026, bởi Codex)

- Mục tiêu: đăng CH Play miễn phí. Bản **0.12.0**, Android versionCode 3. Game cầm dọc, phong cách Hắc Thạch Kim Tuyến. Tác giả Nguyễn Hải Duy (duy.luma).
- Viễn Chinh có 5 ải, hai ải đầu AI Dễ và ba ải sau AI Vừa. Người chơi bày binh, thắng mới mở ải sau. Lưu tiến độ `btkCampaign`, ván dở từng ải `btkCampaignSave:<id>`, tách khỏi `btkSave`. Dữ liệu ải và đối thủ ở `adventure.js`. Lượt thử Viễn Chinh không tính vào ví và thành tích ván thường.
- Nút Tập chơi mở 5 bài tương tác: bày binh, đi/ăn quân, ngòi Pháo, Truyền Tống và chiêu Dời Núi. Tập luyện chạy luật thật và không đụng ván dở. Luật đầy đủ vẫn mở được từ Tập chơi hoặc dấu hỏi khi đánh.
- Bãi Lầy chỉ có trong engine và công cụ thử, chưa sinh trong bản mặc định hay Viễn Chinh. Xe/Pháo dừng tại ô, Pháo không bắn xuyên qua. So 144 cặp ván AI với đúng 4 ô công khai mỗi ván. Hòa **45/142 (31,7%)** đối chứng và **50/142 (35,2%)** Bãi Lầy. Mỗi nhóm có 2 ván hết giới hạn 360 nửa nước. Xe/Pháo vào Bãi Lầy trong **87/144 ván (60,4%)**, tổng 210 lượt. Xem [BALANCE.md](BALANCE.md).
- Lệnh mô phỏng đã chạy: `gon.py --log sim/bailay-144-7201.log -- node tools/marshstat.js 144 7201 8`. Chờ Sếp duyệt trước khi đưa Bãi Lầy vào danh sách địa hình thường.
- Kiểm qua `gon.py`: `node selftest.js` đạt **199/199**. `npm run build` tạo bản gộp, `npm run android:sync` đã thử với `CAP_TELEMETRY_DISABLED=1`. Playwright ở 360 px và PC 1280 px kiểm đủ 5 bài, thua giữ khóa, thắng mở ải, tiếp tục ván sau tải lại và ván thường còn nguyên. Chưa chơi đủ 5 ải trên máy thật.
- Bản 0.11.0 có 3 nhiệm vụ ngày, rương, ảnh đợt 2, 10 SFX Stable Audio 3, tiếng Việt cho phần trang trí và nút chiêu Tướng rõ hơn. Bộ ảnh Store đã có ở [GIAO.md](nguon/store-0.11.0-20261219/GIAO.md), chụp từ 0.11.0.
- Chưa build APK/AAB, chưa kiểm hoặc nghe trên điện thoại thật. Chưa phát hành. Nhật ký sao lưu SSD về ổ D chưa đọc được.
- Mốc tiếp theo: chơi thử Viễn Chinh và Tập chơi trên điện thoại, chờ quyết định riêng về Bãi Lầy. Lệnh phát triển: `node selftest.js`, `npm run build`, `npm run android:sync`. Thêm `?debug` để hiện FPS 3D.


### Mốc cũ (cập nhật 19/12/2026, bởi Codex)

- Mục tiêu: đăng CH Play miễn phí. Bản **0.11.0** đồng bộ ở `index.html`, npm và Android (versionCode 2). Phong cách Hắc Thạch Kim Tuyến, chỉ cầm dọc. Tác giả Nguyễn Hải Duy (duy.luma).
- Vừa xong: gắn ảnh đợt 2 vào màn chính, shop, bàn cờ 2D/3D và Android. 5 nền WebP (thêm Cung điện đêm), 5 ảnh địa hình/đá, ảnh đồng bạc đã bỏ chữ và ảnh rương ở `img/`. Android dùng icon thích ứng và màn chờ thủy mặc có tên game. Sáu chân dung Tướng đợt trước vẫn nằm ở `img/`.
- Đã giao bìa 1024×500 có tên và 3 ảnh YC-03 chụp từ game thật ở 360×800 DPR 3. Xem [GIAO.md](nguon/store-0.11.0-20261219/GIAO.md). Nguồn ảnh gốc ở `nguon/codex-dot2-20261219/`.
- Tiếng hiệu ứng: 10 mẫu Stable Audio 3 Small SFX sinh bằng ComfyUI trên máy, đã cắt và cân đỉnh, nhúng vào bản gộp. Nhạc nền Suno “Kỳ Đạo” ở `audio/ky-dao.mp3`. Xem [audio/SFX.md](audio/SFX.md).
- Giao diện đã bỏ chữ Hán trang trí. Giữ chữ định danh trên quân cờ, quân mẫu, quân đã ăn và dấu 陣 của icon Android/CH Play. Nút vàng **Dùng chiêu Tướng** nằm dưới bàn, ghi tên, trạng thái và tự chọn quân nếu chỉ có một quân hợp lệ.
- Nhiệm vụ ngày: 3 mục ở nút Nhiệm vụ, đổi 0 giờ địa phương, tiến độ tính khi kết thúc ván máy và nhận 40 lượng/mục. Rương giá 500 lượng hoặc lượt miễn phí từ ngày đăng nhập thứ 7, bảo hiểm lượt thứ 10 khi còn đồ Hiếm trở lên. Ví `btkWallet` đọc dữ liệu cũ, lịch ván dở lưu sự kiện để đi lại không tính trùng.
- Kiểm đã chạy (qua `gon.py`): `node selftest.js` **185 đạt, 0 lỗi**. `npm run build` ra HTML gộp và `www/`. `CAP_TELEMETRY_DISABLED=1 npm run android:sync` thành công. Playwright bấm chiêu, nhận nhiệm vụ, mở rương, tải lại ví, xem nền shop và giải mã 10 MP3. Đã xem ảnh 2D 360 px, PC 2D/3D.
- Chưa kiểm trên điện thoại thật, chưa nghe qua loa điện thoại, chưa build APK/AAB. Chưa phát hành hoặc push trong mốc này.
- Tiếp theo: Sếp chơi thử và nghe âm trên điện thoại, rồi chuẩn bị bản Store. Cửa hàng xoay vòng và thành tích còn sau mốc này. Đề xuất thử thêm một loại địa hình trong danh sách sinh bản đồ, vẫn 4 ô công khai mỗi ván. Chưa đổi luật cờ hay AI.
- Lệnh phát triển: `node selftest.js`, `npm run build`, `npm run android:sync`. Thêm `?debug` vào URL để hiện FPS 3D. Tệp dựng `dist/`, `www/` được git bỏ qua.


### Mốc cũ (cập nhật 19/12/2026, bởi Codex)

- Mục tiêu: đăng CH Play miễn phí. Phiên bản **0.10.0** (hằng `VERSION`/`BUILD` trong `index.html`, cùng số với `package.json` và `versionName` Android). Mỗi bản phát hành nâng số này.
- Phong cách mặc định mới **Hắc Thạch Kim Tuyến**: bàn cẩm thạch đen vân trắng, lưới vàng; quân Đỏ ngọc trắng chữ son, quân Đen hắc thạch chữ vàng; giao diện than chì viền vàng; màn chính thủy mặc đen trắng. 2D và 3D cùng bộ vật liệu. Sương mù khói mực.
- Đã khóa cầm dọc: `screenOrientation="portrait"` trong AndroidManifest. Web gọi `screen.orientation.lock`, nếu cầm ngang trên điện thoại thì hiện màn "Xoay dọc".
- 6 chân dung Tướng của Codex đã gắn (WebP 256 ở `img/`, `build.py` nhúng vào bản gộp) ở 4 chỗ: ô chọn Tướng, thanh người chơi, thẻ thông tin, băng tung chiêu.
- Tác giả: **Nguyễn Hải Duy (duy.luma)** (hằng `AUTHOR`). Màn chính ký gọn "from duy.luma", trang Ghi công (tác giả, lập trình cùng Claude, minh họa bằng công cụ ảnh OpenAI, font OFL, three.js/Capacitor MIT) và dòng ©. Số phiên bản hiện ở góc trên màn chính và trong Cài đặt.
- Codex đã giao **16 ảnh đợt 2** theo Hắc Thạch Kim Tuyến trong `nguon/codex-dot2-20261219/`: bộ Store/Android mới (YC-01b), 5 nền dọc, đồng Ngân Lượng, 5 biểu tượng địa hình/đá và rương. Xem [GIAO.md](nguon/codex-dot2-20261219/GIAO.md).
- Kiểm trong phiên Codex: `gon.py` chạy Python/Pillow, 16/16 ảnh đạt cỡ, định dạng và alpha. Soát icon 48 px, vùng an toàn 264 px, biểu tượng địa hình 40 px, nền thử trên màn chính local ở 360 px và 1280 px. Xem lệnh kiểm trong GIAO.md.
- Chưa tích hợp bộ đợt 2, chưa chụp ảnh YC-03 cho Store. Mốc `09bfde5` đã có huy hiệu địa hình sơn mài dùng chung 2D/3D. Bộ Store đợt 1 giữ làm nguồn cho chủ đề Giấy Dó cổ.
- **Shop trang trí đã chạy** (Sếp duyệt 19/12): ví Ngân Lượng, 4 ô phối đồ (mặt bàn, bộ quân, nền, hiệu ứng ăn quân), 21 món, quà đăng nhập, thưởng cuối ván (mỗi ván 1 lần, kể cả khi bấm Đi lại). Dữ liệu ở `themes.js`, logic ví ở `wallet.js` (có test), giao diện trong `index.html` (`applyTheme`, `renderShop`). Ví lưu `btkWallet` có kiểm tổng. Chưa làm: nhiệm vụ ngày, rương, shop xoay vòng (xem `docs/SHOP-TRANG-TRI.md`).
- Đã kiểm: selftest 174/174 (thêm 11 test ví); chụp 360px (màn chính, ghi công, bày binh, đánh, tung chiêu, thẻ Tướng) và PC 3D. Chưa kiểm trên điện thoại thật, chưa build APK.
- Nhạc nền đã thay bằng bài Suno "Kỳ Đạo" (bản 3:05, `audio/ky-dao.mp3`, xem `nguon/suno-nhac-20261219/GIAO.md`). Nhạc đàn tranh tạo bằng mã giữ làm dự phòng khi tệp lỗi. Thư mục tải về của Chrome trên máy Sếp là `D:\DOWNLOADS`.
- Tiếp theo: Làm lại tiếng hiệu ứng tinh tế bằng công cụ AI âm thanh có trong máy (xem thư mục Wishbrawl). Rồi nhiệm vụ ngày + rương. Gắn ảnh bộ Store/Android và nền, đồng xu, địa hình đợt 2. Gắn ảnh rương khi có tính năng. Chụp YC-03 từ bản game đã tích hợp. Soát tiếp màn kết quả, Cách chơi, mẹo theo phong cách mới.
- Lệnh: `node selftest.js`, `npm run build`, `npm run android:sync`. Thêm `?debug` vào URL để hiện FPS 3D.


### Mốc cũ (cập nhật 19/12/2026, bởi Claude)

- Mục tiêu: đăng CH Play miễn phí. Phiên bản **0.10.0** (hằng `VERSION`/`BUILD` trong `index.html`, cùng số với `package.json` và `versionName` Android). Mỗi bản phát hành nâng số này.
- Phong cách mặc định mới **Hắc Thạch Kim Tuyến**: bàn cẩm thạch đen vân trắng, lưới vàng; quân Đỏ ngọc trắng chữ son, quân Đen hắc thạch chữ vàng; giao diện than chì viền vàng; màn chính thủy mặc đen trắng. 2D và 3D cùng bộ vật liệu. Sương mù khói mực.
- Đã khóa cầm dọc: `screenOrientation="portrait"` trong AndroidManifest. Web gọi `screen.orientation.lock`, nếu cầm ngang trên điện thoại thì hiện màn "Xoay dọc".
- 6 chân dung Tướng của Codex đã gắn (WebP 256 ở `img/`, `build.py` nhúng vào bản gộp) ở 4 chỗ: ô chọn Tướng, thanh người chơi, thẻ thông tin, băng tung chiêu.
- Tác giả: **Nguyễn Hải Duy (duy.luma)** (hằng `AUTHOR`). Màn chính ký gọn "from duy.luma", trang Ghi công (tác giả, lập trình cùng Claude, minh họa bằng công cụ ảnh OpenAI, font OFL, three.js/Capacitor MIT) và dòng ©. Số phiên bản hiện ở góc trên màn chính và trong Cài đặt.
- Ảnh Store của Codex (icon, bìa, splash) vẽ theo phong cách cũ, chưa dùng. Đã gửi phiếu YC-01b để vẽ lại.
- **Shop trang trí đã chạy** (Sếp duyệt 19/12): ví Ngân Lượng, 4 ô phối đồ (mặt bàn, bộ quân, nền, hiệu ứng ăn quân), 21 món, quà đăng nhập, thưởng cuối ván (mỗi ván 1 lần, kể cả khi bấm Đi lại). Dữ liệu ở `themes.js`, logic ví ở `wallet.js` (có test), giao diện trong `index.html` (`applyTheme`, `renderShop`). Ví lưu `btkWallet` có kiểm tổng. Chưa làm: nhiệm vụ ngày, rương, shop xoay vòng (xem `docs/SHOP-TRANG-TRI.md`).
- Đã kiểm: selftest 174/174 (thêm 11 test ví); chụp 360px (màn chính, ghi công, bày binh, đánh, tung chiêu, thẻ Tướng) và PC 3D. Chưa kiểm trên điện thoại thật, chưa build APK.
- Nhạc nền đã thay bằng bài Suno "Kỳ Đạo" (bản 3:05, `audio/ky-dao.mp3`, xem `nguon/suno-nhac-20261219/GIAO.md`). Nhạc đàn tranh tạo bằng mã giữ làm dự phòng khi tệp lỗi. Thư mục tải về của Chrome trên máy Sếp là `D:\DOWNLOADS`.
- Tiếp theo: Làm lại tiếng hiệu ứng tinh tế bằng công cụ AI âm thanh có trong máy (xem thư mục Wishbrawl). Rồi nhiệm vụ ngày + rương. Gắn ảnh YC-01b khi Codex giao. Soát tiếp màn kết quả, Cách chơi, mẹo theo phong cách mới.
- Lệnh: `node selftest.js`, `npm run build`, `npm run android:sync`. Thêm `?debug` vào URL để hiện FPS 3D.


### Mốc cũ (cập nhật 19/12/2026 khuya, bởi Claude)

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
