# Bí Trận Kỳ · Đợt 2 · 19/12/2026

16 ảnh tạo bằng ImageGen tích hợp theo [phiếu đợt 2](../../docs/YEU-CAU-CODEX.md) và phong cách Hắc Thạch Kim Tuyến. Tham chiếu màn chính và bàn cờ bản local v0.10.0 vì môi trường chặn truy cập GitHub Pages.

| Tệp | Pixel | Alpha | Nội dung |
|---|---:|---|---|
| [icon-512.png](./icon-512.png) | 512 × 512 | Không (RGB) | Icon CH Play, ngọc trắng khắc 陣 trên cẩm thạch đen |
| [icon-fg-432.png](./icon-fg-432.png) | 432 × 432 | Có (RGBA) | Lớp trước Android thích ứng, dùng cùng quân ngọc |
| [feature-1024x500.png](./feature-1024x500.png) | 1024 × 500 | Không (RGB) | Bìa Store, giữ vùng trái tối để thêm tên |
| [splash-1080x2400.png](./splash-1080x2400.png) | 1080 × 2400 | Không (RGB) | Nền splash thủy mặc 20:9, chừa giữa để đặt logo |
| [bg-thuymac.webp](./bg-thuymac.webp) | 1080 × 2400 | Không (RGB) | Thủy mặc đen trắng, mặt trời son |
| [bg-binhminh.webp](./bg-binhminh.webp) | 1080 × 2400 | Không (RGB) | Núi tím than và bình minh màu hổ phách |
| [bg-trangthu.webp](./bg-trangthu.webp) | 1080 × 2400 | Không (RGB) | Trăng vàng nhạt, núi xanh than |
| [bg-tuyet.webp](./bg-tuyet.webp) | 1080 × 2400 | Không (RGB) | Đỉnh Hoàng Sơn phủ tuyết và sương bạc |
| [bg-cungdien.webp](./bg-cungdien.webp) | 1080 × 2400 | Không (RGB) | Mái cung đình trong sương, đèn lồng son nhỏ |
| [coin-ngan-luong-128.png](./coin-ngan-luong-128.png) | 128 × 128 | Có (RGBA) | Đồng bạc chữ 銀, lỗ vuông xuyên alpha |
| [terr-linhtuyen.png](./terr-linhtuyen.png) | 256 × 256 | Có (RGBA) | Suối ngọc và lá sen |
| [terr-thanhluy.png](./terr-thanhluy.png) | 256 × 256 | Có (RGBA) | Tường thành răng cưa |
| [terr-truyentong.png](./terr-truyentong.png) | 256 × 256 | Có (RGBA) | Cổng đá và xoáy tím |
| [terr-phucdia.png](./terr-phucdia.png) | 256 × 256 | Có (RGBA) | Bẫy Phục Địa giấu trong lá |
| [khoi-da.png](./khoi-da.png) | 256 × 256 | Có (RGBA) | Khối đá xám, các mặt phẳng rõ |
| [ruong-256.png](./ruong-256.png) | 256 × 256 | Có (RGBA) | Rương sơn mài đen viền vàng |

## Kiểm tra

- 16/16 ảnh đọc được, đúng định dạng, cỡ và alpha. Đã xem chữ 陣 ở 48 px, xác nhận lớp trước Android nằm trong vùng tròn 264 px, lỗ vuông đồng bạc trong suốt và soát biểu tượng địa hình ở 40 px.
- Đã đặt thử năm nền trên màn chính thật ở 360 px, cùng nền Thủy mặc ở PC 1280 px bằng CSS tạm. Lớp tối nhẹ sau vùng chữ giúp đọc trên Bình minh, Tuyết và phần sương sáng vốn dễ bị cắt vào giữa khung PC.
- Khi tích hợp, đặt tên vào phần trái ảnh bìa và logo vào giữa splash. Ảnh Store YC-03 chụp từ game sau tích hợp. Nền Cung điện đêm đã có ảnh, còn mục nền tương ứng trong `themes.js` cần bổ sung. Rương chờ tính năng tương ứng.

Lệnh kiểm đã chạy từ thư mục dự án bằng PowerShell. Trình duyệt dùng bản game local ở cổng 8731.

```powershell
& 'C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' 'D:\DUY.LUMA\LUMALab\KHO-TRI-THUC\cong-cu\gon.py' --duoi 17 -- C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe C:\Users\Admin\.codex\visualizations\2026\12\19\01a28da5-c4a3-7242-b4de-0c4f31874fc6\btk2-export.py
& 'C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' 'D:\DUY.LUMA\LUMALab\KHO-TRI-THUC\cong-cu\gon.py' -- node C:\Users\Admin\.codex\visualizations\2026\12\19\01a28da5-c4a3-7242-b4de-0c4f31874fc6\btk2-preview.cjs
```

<details>
<summary>Prompt ImageGen</summary>

### icon-512.png

Create the opaque Google Play app icon for Bí Trận Kỳ by placing the exact reference white-jade xiangqi token onto a new full-bleed polished black marble backdrop. Preserve the reference's circular cut, narrow warm gold rim, pale luminous white jade, slightly oblique above view, and exact single carved red character 陣, crisp at 48 pixels. The disc should fill 80 percent of the square width and be centered. The black marble has restrained fine white-gray veining toward the edges, with a whisper-thin gold inlay line at right, subtle grounded realistic shadows and very faint reflection. Restrained upper-left key light. Solid square sharp corners and opaque to edges. No extra lettering, border, tile-corner rounding, logos, watermark, wood, green or beige.

### icon-fg-432.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One circular beveled disc of polished luminous WHITE JADE with subtle translucent cloudy stone, a fine warm metal GOLD rim, a face angled only slightly off top-down so its form reads nearly round. The face bears the single large, crisply engraved vermilion traditional Chinese character 陣 (the left 阝, the right 車), perfectly legible at 48 pixels. Soft controlled light from upper left, clean centered silhouette. No wood, cream paper, green jade, or additional pieces. Single object on actual transparent background, full object fits completely in centered 58% of square canvas, no exterior shadow.

### feature-1024x500.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Wide Google Play feature illustration, center-crop 1024:500. EXACT layout: left 40 percent is very dark graphite blank negative space for title, no objects or bright details. At right, sharply finished dark BLACK MARBLE XIANGQI board with fine white veining and thin inlaid METALLIC GOLD grid, photographed a little obliquely from above. Mirror-polished black stone with restrained reflections. A few round white-jade and black-stone pieces each with fine GOLD bevels and completely BLANK faces. Two distinct grid intersections feature a tiny glowing jade spring with one lily leaf, and a small earthen gold crenellated fortress rampart. Muted gray flowing ink-smoke in upper half, charcoal setting. No warm brown wood, beige or green background, lettering, title. Keep key objects in center vertical band.

### splash-1080x2400.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Graphite black backdrop #1c1c1f, dramatic deep black-and-white ink-wash mountains with layered sharp-to-soft ridges and drifting white mountain mist. Exactly one small muted red sun in upper right. Keep center unobstructed and bottom 45% grading down to #09090a. Restrained, premium dark tone, not a light paper field.

### bg-thuymac.webp

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Thủy mặc theme. Skies #1c1c1f to #09090a, strata of #6d7074, #3d3f43, #17181a and near-black cliffs, white ink mist. Tiny #d9493a vermilion sun upper right as the only color. Dramatic monochrome steep peaks rising on both sides of a deep misty valley, quiet dark foreground. Refined understated companion to the splash, an original different vista.

### bg-binhminh.webp

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Sơn thủy bình minh theme: warm golden-apricot rising sun near upper right #ffe0a0, peach light #b9653f through mist #ffd9b8, dark plum #2a1a26 shading into ridges #6e4a55, #40252e and #160a0e. Dreamy distant layered mountains; bottom 45% near-black plum #060304.

### bg-trangthu.webp

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Trăng thu theme. Deep blue-black autumn night #0b1424 to #1d2c46, cool #3c4c66 mountain profiles, pale blue tapered mist #cfe0ff, a single warm ivory full moon #fffbe6 at upper right. Subtle dark pine silhouette and quiet high landscape. Lower 45% fall into #04060a.

### bg-tuyet.webp

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Tuyết Hoàng Sơn theme, windswept Huangshan granite peaks and pines with fresh snow, steel gray skies #4c5562, slopes of off-white #e4e9ee through #6c7682; silvery white mist, very small frost-white sun near upper right. Reserve subtle snowy details for upper-middle sides, dim to #0b0d10 across lower 45%.

### bg-cungdien.webp

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Full-bleed tall 9:20 portrait, compose for a precise 1080x2400 center crop. Premium layered East Asian ink-wash painting for a game's background. Upper 30% mostly quiet and low contrast to hold version and wallet, only one small celestial disc near upper right safely inset from the edges. Keep main detail in middle band mostly toward the sides, middle clear for the game's title. Lower 45% progressively grades to very dark, low-detail foreground for menu buttons. No beige paper texture, no typography. Cung điện đêm, East Asian imperial palatial roof silhouettes at a distance on the sides, receding in layers into ink fog, graphite-black roofs, muted charcoal-violet #242331 and #423b50 clouds, one dim ivory disc at upper right. Only a few very tiny distant vermilion lantern glints, no close architecture, glows or human figures. Dark near-black lower 45%.

### coin-ngan-luong-128.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. A single nearly front-facing circular ancient East Asian silver cash coin, centered tightly from above, on real fully transparent alpha. Crisp smooth warm silver face, one small fully transparent square hole exactly in center, narrow gold rim. Stamp the single exact Chinese character 銀 (left 金 component, right 艮) on the silver face immediately to the right of the hole, large, deep dark legible strokes, with no other symbols. Silver without heavy distress, polished cast sculptural precision. Readable as a tiny UI purse icon. No outside shadow or backdrop.

### terr-linhtuyen.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One compact isolated stylized game board terrain tile, true transparent alpha around all edges. Top-down three-quarter view (camera near 60 degrees elevation). Entire silhouette in frame, broad readable shapes designed for 40px, centered and occupying 80% of the square; diffuse light from upper left, detailed painted stone and material, clean soft edges and no thick dark outline. Float on no pedestal, no floor or exterior cast shadow, no backing color or scenery. Linh Tuyền: luminous turquoise jade natural spring, compact organically round body of water ringed with a few pale pebbles and a single clear green lotus leaf. A couple of clean ripples, bright cyan water #38d6c8, no fountain, pillar, waterfall, plants other than the leaf.

### terr-thanhluy.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One compact isolated stylized game board terrain tile, true transparent alpha around all edges. Top-down three-quarter view (camera near 60 degrees elevation). Entire silhouette in frame, broad readable shapes designed for 40px, centered and occupying 80% of the square; diffuse light from upper left, detailed painted stone and material, clean soft edges and no thick dark outline. Float on no pedestal, no floor or exterior cast shadow, no backing color or scenery. Thành Lũy: one compact short section of crenellated fortress wall, pale warm ochre gray stone with neat seams, clear three-tooth profile, sturdy low square mass, small raised squared ends, no doorway or figures, gold stone #d9a05a.

### terr-truyentong.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One compact isolated stylized game board terrain tile, true transparent alpha around all edges. Top-down three-quarter view (camera near 60 degrees elevation). Entire silhouette in frame, broad readable shapes designed for 40px, centered and occupying 80% of the square; diffuse light from upper left, detailed painted stone and material, clean soft edges and no thick dark outline. Float on no pedestal, no floor or exterior cast shadow, no backing color or scenery. Truyền Tống: compact curved standing weathered stone gateway with a bright violet #b48ef0 magical swirl in its hollow center. Strong dark graphite stone frame with a few pale corners, no clouds outside of the silhouette. Readable from above and slightly askew, concise single iconic object.

### terr-phucdia.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One compact isolated stylized game board terrain tile, true transparent alpha around all edges. Top-down three-quarter view (camera near 60 degrees elevation). Entire silhouette in frame, broad readable shapes designed for 40px, centered and occupying 80% of the square; diffuse light from upper left, detailed painted stone and material, clean soft edges and no thick dark outline. Float on no pedestal, no floor or exterior cast shadow, no backing color or scenery. Phục Địa: fictional movement trap terrain token, a single stylized compact patch of curled brown and olive leaves with a few triangular bronze glints peeking through as visual shorthand, muted red ochre #e0644f accents. Simple stylized fantasy game symbol, no diagrams, mechanics or realistic construction, no surrounding foliage.

### khoi-da.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. One compact isolated stylized game board terrain tile, true transparent alpha around all edges. Top-down three-quarter view (camera near 60 degrees elevation). Entire silhouette in frame, broad readable shapes designed for 40px, centered and occupying 80% of the square; diffuse light from upper left, detailed painted stone and material, clean soft edges and no thick dark outline. Float on no pedestal, no floor or exterior cast shadow, no backing color or scenery. Khối Đá: one heavy angular gray boulder, distinct flat faces, blue-gray chalky veining, subtle dark gray fracture and a bright pale slate top facet, a bold substantial silhouette. No grass, soil, surrounding pebbles, glow or additional objects.

### ruong-256.png

Original art production asset for the vertical Vietnamese xiangqi game Bí Trận Kỳ, new Hắc Thạch Kim Tuyến visual direction. No watermark, signature, branding, extra text, UI or frame. Compact closed black lacquer ancient East Asian reward chest game sprite, lightly angled from above. Rectangular deep graphite black lacquer, fine warm gold outlines, delicate restrained corner fittings and one small central rounded golden latch. Small-scale high silhouette clarity; quiet dignified detail, shallow carved flourishes. One closed chest on genuine transparent background with correct soft upper-left material reflections and no floor, coins, or exterior shadow.

</details>
