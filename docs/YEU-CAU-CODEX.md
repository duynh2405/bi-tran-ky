# Yêu cầu gửi Codex — Bí Trận Kỳ

Claude lo mã và triển khai; Codex sinh ảnh. Ảnh giao vào `nguon/codex-<tên>-<ngày>/` kèm `GIAO.md` (danh sách tệp, cỡ, có alpha hay không). Claude gắn vào game, chụp PC + 360px để soát. Theo `docs/QUY-CHUAN-HINH-ANH.md`. Chủ đề mặc định hiện là **"Hắc Thạch Kim Tuyến"**: đen, trắng ngọc, chỉ vàng, điểm son. **Game chỉ cầm dọc**: mọi ảnh nền đều khổ dọc.

**Điều khoản:** game sẽ đăng CH Play miễn phí. Theo Điều khoản sử dụng của OpenAI (đã tra 19/12/2026), người dùng sở hữu đầu ra và OpenAI chuyển mọi quyền của họ trên đầu ra cho người dùng; đầu ra có thể không độc nhất. Vì vậy: không yêu cầu bắt chước tác phẩm, nhân vật hay phong cách của họa sĩ/thương hiệu có thật; không có chữ ký, logo, watermark. Trước khi đăng Store, Sếp đọc lại bản điều khoản hiện hành tại openai.com/policies.

## ĐỢT 2 — VIỆC CẦN VẼ (gửi Codex, 19/12/2026)
Đã dùng từ đợt 1: 6 chân dung Tướng (đã gắn vào game). Chưa dùng: icon, ảnh bìa, splash (vẽ theo phong cách cũ, giữ lại làm nguồn cho bộ "Giấy Dó cổ").
Giao vào `nguon/codex-dot2-<ngày>/` kèm `GIAO.md`. Tham chiếu phong cách: mở https://duynh2405.github.io/bi-tran-ky/ (màn chính, Cửa hàng, bàn cờ).

| # | Ưu tiên | Tệp | Cỡ | Nội dung |
|---|---|---|---|---|
| 1 | Cao | `icon-512.png` + `icon-fg-432.png` | 512 RGB · 432 alpha | Theo YC-01b bên dưới: quân ngọc trắng viền vàng, chữ 陣 son, nền cẩm thạch đen. |
| 2 | Cao | `feature-1024x500.png` | 1024×500 | Theo YC-01b: bàn cẩm thạch đen lưới vàng, bóng gương, 40% trái tối để đặt chữ. |
| 3 | Cao | `splash-1080x2400.png` | 1080×2400 | Theo YC-01b: thủy mặc đen trắng trên nền than chì, 1 mặt trời son. |
| 4 | Vừa | `bg-thuymac.webp`, `bg-binhminh.webp`, `bg-trangthu.webp`, `bg-tuyet.webp`, `bg-cungdien.webp` | 1080×2400 | Nền màn chính cho 5 món "Nền" trong Cửa hàng. Hiện game vẽ núi bằng mã; ảnh thật sẽ thay vào. Bảng màu từng nền xem `themes.js` (mục `bg`). Mặt trời/trăng ở góc trên phải, khoảng 30% trên cùng thoáng để đặt ví và phiên bản, 45% dưới tối dần để đặt nút. Cung điện đêm: mái cung đình xa trong sương, đèn lồng son rất nhỏ. |
| 5 | Vừa | `coin-ngan-luong-128.png` | 128 alpha | Đồng bạc tròn có lỗ vuông kiểu cổ, chữ 銀, viền vàng mảnh. Thay cho đồng xu vẽ bằng CSS ở ví. |
| 6 | Vừa | `terr-linhtuyen.png`, `terr-thanhluy.png`, `terr-truyentong.png`, `terr-phucdia.png`, `khoi-da.png` | 256 alpha, nhìn từ trên xuống hơi chéo | Biểu tượng địa hình đặt lên ô bàn cờ (thay biểu tượng vẽ bằng mã): suối ngọc có lá sen; tường thành đá nhỏ; cổng đá xoáy tím; bẫy chông che lá; tảng đá xám. Cùng ánh sáng xiên trái, nét tinh, không viền đen dày; phải đọc rõ ở 40 px. |
| 7 | Thấp | `ruong-256.png` | 256 alpha | Rương sơn mài đen viền vàng (dùng khi làm tính năng rương). |

YC-03 (ảnh chụp màn hình Store) Claude tự chụp từ game thật.

## YC-01 — Bộ ảnh Store + biểu tượng (ưu tiên cao)
| Tệp | Cỡ | Nội dung |
|---|---|---|
| `icon-512.png` | 512×512, nền đặc, không bo góc (Play tự bo) | Một quân cờ ngọc trắng viền vàng nhìn hơi chéo, chữ 陣 khắc son đỏ, đặt trên mặt cẩm thạch đen vân trắng, lưới vàng mờ. Phải đọc rõ khi thu còn 48 px. |
| `icon-fg-432.png` | 432×432, alpha | Chỉ quân cờ (lớp trước của biểu tượng thích ứng Android), vùng an toàn 264 px giữa. |
| `feature-1024x500.png` | 1024×500 | Ảnh bìa: bàn cẩm thạch đen lưới vàng nghiêng nhẹ, bóng như gương, quân ngọc trắng và hắc thạch, sương mù phủ nửa trên, vài quân đỏ/đen, một ô suối ngọc và một ô thành lũy; góc trái chừa trống 40% để Claude đặt chữ "Bí Trận Kỳ". Không vẽ chữ. |
| `splash-1080x2400.png` | 1080×2400 (dọc, phủ được máy 20:9) | Tranh thủy mặc ĐEN TRẮNG dọc: núi nhiều lớp, sương, một mặt trời son nhỏ góc trên phải; 40% dưới tối dần để đặt nút. Giữa trống để đặt logo. |

## YC-02 — Chân dung 6 Tướng (ưu tiên vừa)
512×512, alpha, nửa người, cùng ánh sáng xiên trái, phong cách tranh thủy mặc tô màu nhẹ, đồng bộ cả bộ:
Mưu Sĩ 謀 (quân sư quạt lông), Mãnh Tướng 猛 (giáp nặng, đại đao), Địa Sư 地 (thầy địa lý cầm la bàn đá), Thần Xạ 射 (cung thủ), Kỵ Tướng 騎 (tướng cưỡi ngựa), Thiết Bích 盾 (khiên đồng lớn). Tên tệp `gen-<id>.png` với id: muusi, manh, diasu, thanxa, ky, thietbich.

## YC-03 — Ảnh chụp màn hình Store
Không cần Codex: Claude chụp từ game thật (Play cấm ảnh minh họa giả mạo gameplay).

## YC-04 — Nền dọc cho shop trang trí (sau khi Sếp duyệt `docs/SHOP-TRANG-TRI.md`)
1080×2400, khổ dọc, 40% dưới tối để đặt nút: Sơn thủy bình minh, Trăng thu, Tuyết Hoàng Sơn, Cung điện đêm. Thêm `ngan-luong-256.png` (nén bạc có chữ 銀, alpha) và `ruong-256.png` (rương sơn mài viền vàng, alpha).

## YC-01b — Làm lại icon, ảnh bìa, splash theo Hắc Thạch (ưu tiên cao, 19/12)
Lần giao 19/12: **6 chân dung Tướng đạt và đã gắn vào game**. Icon, ảnh bìa và splash vẽ theo phiếu cũ (quân gỗ, nền ngọc xanh, giấy dó), nên lệch phong cách hiện tại. Giữ các tệp cũ lại để dùng cho bộ "Giấy Dó cổ" trong shop. Cần vẽ lại 4 tệp sau:
| Tệp | Cỡ | Nội dung |
|---|---|---|
| `icon-512.png` | 512×512 RGB, không bo góc | Quân cờ NGỌC TRẮNG bóng, viền vàng kim mảnh, chữ 陣 khắc son đỏ; nền CẨM THẠCH ĐEN đánh bóng có vân trắng mảnh. Không dùng gỗ, không dùng xanh ngọc. |
| `icon-fg-432.png` | 432×432 alpha | Đúng quân ngọc trắng ở trên, nằm trong vùng an toàn 264 px. |
| `feature-1024x500.png` | 1024×500 | Bàn cẩm thạch đen lưới vàng, phản chiếu như gương, quân ngọc trắng (chữ son) và quân hắc thạch (chữ vàng) có mặt chữ để trống. Khói mực xám phủ nửa trên. 40% bên trái tối, trống để đặt chữ. Nền than chì, không gỗ nâu. |
| `splash-1080x2400.png` | 1080×2400 | Thủy mặc ĐEN TRẮNG trên nền than chì (không dùng giấy kem), núi xám nhiều lớp, sương trắng, 1 mặt trời son nhỏ góc trên phải, 40% dưới tối dần. |
Tham chiếu: chụp màn chính và bàn cờ hiện tại ở https://duynh2405.github.io/bi-tran-ky/
