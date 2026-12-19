# Yêu cầu gửi Codex — Bí Trận Kỳ

Claude lo mã và triển khai; Codex sinh ảnh. Ảnh giao vào `nguon/codex-<tên>-<ngày>/` kèm `GIAO.md` (danh sách tệp, cỡ, có alpha hay không). Claude gắn vào game, chụp PC + 360px để soát. Theo `docs/QUY-CHUAN-HINH-ANH.md`. Chủ đề mặc định hiện là **"Hắc Thạch Kim Tuyến"**: đen, trắng ngọc, chỉ vàng, điểm son. **Game chỉ cầm dọc**: mọi ảnh nền đều khổ dọc.

**Điều khoản:** game sẽ đăng CH Play miễn phí. Theo Điều khoản sử dụng của OpenAI (đã tra 19/12/2026), người dùng sở hữu đầu ra và OpenAI chuyển mọi quyền của họ trên đầu ra cho người dùng; đầu ra có thể không độc nhất. Vì vậy: không yêu cầu bắt chước tác phẩm, nhân vật hay phong cách của họa sĩ/thương hiệu có thật; không có chữ ký, logo, watermark. Trước khi đăng Store, Sếp đọc lại bản điều khoản hiện hành tại openai.com/policies.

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
