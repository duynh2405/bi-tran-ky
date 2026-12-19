# Hiệu ứng âm thanh Bí Trận Kỳ

Mười tệp `sfx-*.mp3` được sinh trên máy bằng Stable Audio 3 Small SFX qua ComfyUI. Tệp phát trong game là mono 44,1 kHz, đã cắt khoảng lặng, lọc dải trầm thừa, giảm đuôi và cân đỉnh theo từng tình huống. Bản web gộp và Android nhúng các tệp này. WebAudio tạo âm dự phòng khi mẫu chưa sẵn sàng.

| Tệp | Âm dùng trong game |
|---|---|
| `sfx-place.mp3` | Tiếng đặt quân nhẹ trong bày binh |
| `sfx-move.mp3` | Tiếng ngọc chạm bàn khi đi |
| `sfx-capture.mp3` | Hai mặt quân chạm nhau khi ăn quân |
| `sfx-check.mp3` | Chuông đồng trầm báo chiếu |
| `sfx-terrain.mp3` | Giọt nước và tiếng ngân cho địa hình, chiêu |
| `sfx-stone.mp3` | Tiếng đá gọn khi đặt đá hoặc bẫy bật |
| `sfx-start.mp3` | Nốt gảy mở ván |
| `sfx-win.mp3` | Nốt gảy đi lên khi thắng |
| `sfx-lose.mp3` | Nốt gảy đi xuống khi thua |
| `sfx-chest.mp3` | Tiếng chốt mở và ngân bạc khi nhận thưởng |
| `sfx-ui-tap.mp3` | Chạm nút |
| `sfx-ui-open.mp3` | Mở bảng, hộp thoại |
| `sfx-select.mp3` | Nhấc quân |
| `sfx-deny.mp3` | Nước không hợp lệ |
| `sfx-coin.mp3` | Nhận Ngân Lượng |
| `sfx-star.mp3` | Sao Viễn Chinh |
| `sfx-trap.mp3` | Bẫy Phục Địa sập |
| `sfx-gate.mp3` | Đi qua Truyền Tống |
| `sfx-marsh.mp3` | Sa vào Bãi Lầy |
| `sfx-fort.mp3` | Đứng lên Thành Lũy |
| `sfx-skill.mp3` | Dùng chiêu Tướng |
| `sfx-drum.mp3` | Trống chuyển pha |
| `sfx-fog.mp3` | Sương tan |
| `sfx-cap2.mp3` | Tiếng ăn quân thứ hai (xen kẽ) |

Lô 1.0.1 tạo ngày 19/12/2026 bằng `tools/am-thanh/sinh.py` theo `tools/am-thanh/dot-1.0.1.json`; bản gốc và nhật ký ở `nguon/am-thanh-1.0.1/`.

Nguồn mô hình và điều khoản công bố bởi Stability AI. [Model Stable Audio 3 Small SFX](https://huggingface.co/stabilityai/stable-audio-3-small-sfx) · [Stability AI Community License](https://stability.ai/license)


## Nhạc nền theo trận

| Tệp | Lúc phát |
|---|---|
| `ky-dao.mp3` | Màn chính (Suno, tác giả tạo) |
| `bgm-bay-binh.mp3` | Lộ bản đồ, bày binh |
| `bgm-tran-1.mp3`, `bgm-tran-2.mp3` | Giao chiến (luân phiên) |
| `bgm-quyet-chien.mp3` | Ải trùm, hoặc khi bàn còn ≤10 quân |

Bốn bản nhạc trận tạo bằng [ACE-Step 1.5](https://github.com/ace-step/ACE-Step) (giấy phép MIT), chạy cục bộ qua ComfyUI.
