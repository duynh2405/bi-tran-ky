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

Nguồn mô hình và điều khoản công bố bởi Stability AI. [Model Stable Audio 3 Small SFX](https://huggingface.co/stabilityai/stable-audio-3-small-sfx) · [Stability AI Community License](https://stability.ai/license)
