# Ảnh Bí Trận Kỳ · 19/12/2026

Bộ YC-01 và YC-02 trong [phiếu yêu cầu](../../docs/YEU-CAU-CODEX.md). Ảnh tạo bằng ImageGen tích hợp, xuất PNG theo kích thước giao.

| Tệp | Pixel | Alpha | Nội dung |
|---|---:|---|---|
| [icon-512.png](./icon-512.png) | 512 × 512 | Không, RGB | Biểu tượng CH Play, quân gỗ chữ 陣 khắc son |
| [icon-fg-432.png](./icon-fg-432.png) | 432 × 432 | Có, RGBA | Lớp trước icon thích ứng Android |
| [feature-1024x500.png](./feature-1024x500.png) | 1024 × 500 | Không, RGB | Ảnh bìa, chừa 40% bên trái để đặt tên game |
| [splash-1080x1920.png](./splash-1080x1920.png) | 1080 × 1920 | Không, RGB | Nền dọc, chừa giữa để đặt logo |
| [gen-muusi.png](./gen-muusi.png) | 512 × 512 | Có, RGBA | Mưu Sĩ 謀, quạt lông |
| [gen-manh.png](./gen-manh.png) | 512 × 512 | Có, RGBA | Mãnh Tướng 猛, giáp nặng và đại đao |
| [gen-diasu.png](./gen-diasu.png) | 512 × 512 | Có, RGBA | Địa Sư 地, la bàn đá |
| [gen-thanxa.png](./gen-thanxa.png) | 512 × 512 | Có, RGBA | Thần Xạ 射, cung và ống tên |
| [gen-ky.png](./gen-ky.png) | 512 × 512 | Có, RGBA | Kỵ Tướng 騎, chân dung cùng ngựa |
| [gen-thietbich.png](./gen-thietbich.png) | 512 × 512 | Có, RGBA | Thiết Bích 盾, khiên đồng |

## Kiểm tra trước khi giao

- 10/10 PNG đọc được và đúng kích thước, đúng kênh màu. Bảy tệp RGBA có nền trong suốt.
- Đã xem chữ 陣 trên icon Store ở 48 px. Lớp trước Android nằm trong vùng an toàn tròn đường kính 264 px.
- Đã soát vùng đặt chữ và logo trên hai ảnh nền, cùng đạo cụ và viền trong suốt của sáu chân dung. Các chân dung có lề trong suốt để dễ đặt vào ô chọn Tướng.
- Claude gắn ảnh vào game và Android, đặt chữ lên ảnh bìa, đặt logo lên splash rồi soát PC và 360 px. Ảnh YC-03 sẽ chụp từ game thật.

Lệnh kiểm đã chạy từ thư mục dự án bằng PowerShell:

```powershell
& 'C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' 'D:\DUY.LUMA\LUMALab\KHO-TRI-THUC\cong-cu\gon.py' --duoi 12 -- C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe C:\Users\Admin\.codex\visualizations\2026\12\19\01a28da5-c4a3-7242-b4de-0c4f31874fc6\btk-export.py
```

<details>
<summary>Prompt ImageGen</summary>

### icon-512.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. Square full-bleed hard-corner app icon. One circular turned wooden Chinese chess piece, seen slightly obliquely from above with a visible golden cypress side and narrow red lacquer ring; large lightly worn ivory face fills most of frame. Engrave and fill in vermilion the single exact traditional Chinese character 陣, crisply readable at 48 pixels. Its left component is 阝, its right component is 車; copy the character faithfully, nothing else. Soft warm upper-left light. Opaque dark jade #16231f to the corners, subtle ink ripples, strong clean silhouette, piece spans around 75% of width. No borders, bevelled app tile, framing or rounded corners.

### icon-fg-432.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. Transparent cutout of one round Chinese chess piece seen slightly obliquely from above: circular lightly worn ivory face, golden cypress side wall, narrow red lacquer ring, soft warm upper-left light. Engrave and fill in vermilion the exact single traditional Chinese character 陣, left component 阝 and right component 車. Large and readable at 48px. Square centered canvas, disk fits totally in center 58% of canvas, actual alpha throughout the empty surround. No shadow outside the piece, no secondary objects.

### feature-1024x500.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. Wide landscape Google Play feature art composed for an exact 1024:500 center crop. The leftmost 40 percent is completely reserved for later typography, a quiet dark-jade layer of smooth ink and mist with no elements or bright details. On the right only: a slightly tilted traditional Chinese chess board with a warm fibrous ivory dó paper surface, fine dark brown xiangqi grid, on a dark reddish ebony study desk. A few round red-lacquer and black-ink wooden counters with blank faces. One distinct board intersection has a small glowing turquoise jade spring and a lily leaf, a different intersection has a miniature warm ochre brick rampart with crenellations. Ink-wash fog across the upper half. Warm soft top-left illumination, exquisite restrained ink-wash realism. Board and key elements within the central vertical band for crop. No lettering anywhere, even on the river or pieces.

### splash-1080x1920.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. Vertical 9:16 full-bleed splash background. East Asian ink-wash landscape on subtly fibrous paper, warm charcoal and deep dark jade ink, foggy layered mountain ridges offset toward left and right margins, small muted vermilion sun near upper right, soft pale sepia jade mist. Lower rock forms anchor the corners. Keep the middle entirely quiet, evenly toned and free of objects for a logo to be added later. A few beautifully resolved ink gradients and dry-brush details at the edges. No lettering or emblem, no borders.

### gen-muusi.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Mưu Sĩ, middle-aged sharp-eyed strategist with sparse goatee, dark ink scholar's hat, ash-jade robes, a broad ivory feather fan across one side of the chest. Calm observant expression; graceful narrow silhouette.

### gen-manh.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Mãnh Tướng, broad heavy-armored commander with strong weathered face, dark bronze lamellar and muted red shoulder fabric, holding the broad curved blade of a ceremonial glaive visible to one side. Stocky forward-facing silhouette.

### gen-diasu.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Địa Sư, older geomancer with silver eyebrows, warm ash layered robe and rough jade clasp, holding a small circular carved slate geomantic compass in both hands at chest level, incised rings with no letters. Serene steady expression.

### gen-thanxa.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Thần Xạ, focused adult woman archer, dark tied-back hair and layered green-brown cloth over light leather armor, holding a gently curved wooden bow vertically at her side, quiver tips visible behind a shoulder. Poised narrow silhouette, emphatically a waist-up portrait.

### gen-ky.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Kỵ Tướng, swift cavalry officer with a short tied crimson scarf and light bronze lamellar armor, visibly mounted, upper torso and chestnut horse's head and mane together in a compact waist-up composition. Human face dominant, horse head clearly visible lower right; both within canvas. Upright athletic presence.

### gen-thietbich.png

Original production game asset for Bí Trận Kỳ, an ink-wash xiangqi game. No brands, watermarks, signatures, stamps, captions or decorative lettering. A single isolated waist-up portrait of an original ancient East Asian fantasy xiangqi commander, character selection sprite. Square frame, centered head and shoulders, full head and all identity props within the frame with some breathing room, painterly lower edge, fully transparent background and clear alpha around the silhouette. Refined hand-painted ink wash on dó paper, with selectively colored washes, visible brushwork, restrained warm light from upper left, deep ink jade shadows, ivory and restrained aged bronze; readable face and silhouette at 80px. Dignified, grounded costumes, believable anatomy; hands lower in frame. No text, scenery, frame, background color, or backdrop shadow. Thiết Bích, composed veteran guard with close-cropped beard and layered ink-black cuirass, bearing a large round patinated bronze shield with a central boss and geometric hammered rim. Shield overlaps lower center but face entirely visible. Solid broad silhouette.

</details>
