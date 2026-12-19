# Cân bằng bằng AI — kết quả đo 19/12/2026

Cách đo: `balance.js` cho AI "Vừa" (độ sâu 2) đánh AI trên bản đồ ngẫu nhiên; `analyze.js` tổng hợp; dữ liệu thô trong `sim\*.jsonl`. Hòa tính 0,5 điểm. 400 ván cho sai số khoảng ±4,9%; 288 ván khoảng ±5,8%.
Hạn chế: AI chỉ nghĩ 2 nước và hệ số `evaluate` do em đặt, nên kết quả là chỉ dẫn, không phải chân lý. Cần Sếp chơi thật để chỉnh tiếp.

## Bảng giá cũ (Xe 28, Pháo 16, Mã 14, Tượng 6, Sĩ 6, Tốt 3), 288 ván giải đội hình mẫu
2Xe+2Pháo 60,4% · Mãnh thú 54,7% · Liên hoàn Pháo 53,1% · Cân bằng 49,5% · 3Mã+Pháo 45,8% · Rùa (nhiều Sĩ/Tượng/Tốt) 36,5%. Đỏ đi trước 58,5%.
Kết luận: Xe rẻ so với sức mạnh; Sĩ/Tượng/Mã đắt.

## Bảng giá thử (mỗi bảng 288 ván)
- v1 Xe 32, Tượng 5, Sĩ 5: các đội tấn công 50,0–58,3%, Rùa 35,9%.
- v2 (Xe 32, Pháo 18, Mã 12, Tượng/Sĩ 4, Tốt 2): ra y hệt v1 (cùng bộ quân vừa ngân sách).
- **v3 Xe 30, Pháo 16, Mã 13, Tượng 4, Sĩ 4, Tốt 3: các đội tấn công 51,6–55,2% (chênh chỉ 3,6 điểm), Rùa 33,9%. ĐƯỢC CHỌN.**

## Lợi thế đi trước (400 ván ngẫu nhiên/mức, bảng v3)
Đen +0 điểm → Đỏ 57,5% · +4 → 56,1% · **+8 → 52,1% (CHỌN, `CFG.blackBonus = 8`)**. Muốn sát 50% có thể thử +10.

## Còn lệch (biết trước, chưa sửa)
- Đội "Rùa" (mua rất nhiều Sĩ/Tượng/Tốt) luôn yếu ~34%: phòng thủ ít ăn thua; coi là bẫy cho người mới, không phải lỗi giá. Nếu muốn nâng, hạ giá nữa hoặc cho Sĩ/Tượng thêm lợi ích.
- Hòa khá nhiều (~27%) do lặp thế khi AI không có kế hoạch.
- Đo bằng AI nên có thể thiên về cách AI chơi; cần kiểm lại sau khi Sếp chơi.

## Tướng (19/12, chế độ `gen`: 36 cặp Tướng xoay vòng, đội hình ngẫu nhiên theo giá của Tướng)
- Lần 1 (288 ván), Mãnh Tướng Xe 26 · Thần Xạ Pháo 14 · Mưu Sĩ +6: Mãnh Tướng 62,0% (quá mạnh), Thần Xạ 41,0% (yếu), còn lại 45,9–51,7%.
- **Lần 2 (576 ván), Mãnh Tướng Xe 28 · Thần Xạ Pháo 13 · Mưu Sĩ +8: Thần Xạ 54,2 · Địa Sư 51,7 · Kỵ Tướng 50,0 · Thiết Bích 48,9 · Mãnh Tướng 48,6 · Mưu Sĩ 46,7%. Đỏ 50,0%. ĐƯỢC CHỌN.** (~180 ván/Tướng, sai số ±7%.)
- AI dùng chiêu ~25–35% số ván (Mãnh Tướng 99% vì Xung Phong lúc nào cũng dùng được).
- Phát hiện lỗi có sẵn từ trước: khoảng 7% ván ngẫu nhiên kết thúc ở nước 1–2 vì Pháo một bên đã ngắm thẳng Tướng bên kia qua đúng 1 ngòi lúc khai màn (bày binh mù không thấy nhau). Các ván này bị loại khỏi số đo. Chờ Sếp quyết cách sửa.

## Địa hình được dùng bao nhiêu (19/12, `tools/terrstat.js`, 288 ván AI, không Tướng)
| Ô | Ván có kích hoạt | Lần/ván | Bên dùng nhiều hơn thắng |
|---|---|---|---|
| Cao Sơn (Pháo qua 2 ngòi) | 4% | 0,04 | (5 ván, không đủ đo) |
| Cầu (Mã qua chân cản) | 13% | 0,14 | 92% (12 ván) |
| Cổ Mộ (hóa Khối Đá) | 16% | 0,17 | 71% (14 ván) |
| Linh Tuyền (nước thưởng) | 93% | 5,47 | 92% (131 ván) |
Kết luận: Cao Sơn, Cầu, Cổ Mộ gần như "ô chết" (chỉ có tác dụng với 1 loại quân hoặc cần trùng hợp hiếm). Linh Tuyền ngược lại quá mạnh: ai đậu nhiều thì thắng, ván thành cuộc thi đậu quân. Lưu ý: AI cộng điểm cho ô Linh Tuyền nên có thể phóng đại phần này.
Chạy lại: `node tools/terrstat.js 25 5001 > sim/terr_0.jsonl` (chạy nhiều tệp song song), rồi `node tools/terrsum.js terr_`.

## Bộ địa hình mới (19/12, Sếp duyệt) — 300 ván AI, AI đã biết tránh lặp thế khi đang hơn
| Ô | Ván có tác dụng | Lần/ván | Bên dùng nhiều hơn thắng |
|---|---|---|---|
| Linh Tuyền (cạn sau 1 lần) | 92% | 1,63 (cũ 5,47) | 92% |
| Thành Lũy (lượt cứu quân khỏi Xe/Pháo) | 64% | 6,98 | 39% (bên yếu hay trốn vào) |
| Truyền Tống (nhảy cổng) | 51% | 0,89 | 67% |
| Phục Địa (bẫy sập) | 48% | 0,63 | 46% |
Đỏ thắng 52,8%. Hòa 33,7% (cũ ~27%), gần hết là lặp thế; map Thành Lũy + Truyền Tống hòa nhiều nhất. Trước khi AI biết tránh lặp thế thì hòa 41,3%.
Nhận xét: cả 3 ô mới đều có tác dụng trong khoảng một nửa số ván trở lên mà không tự quyết thắng thua. Linh Tuyền vẫn đi cùng chiến thắng 92%, nhưng có thể chỉ là tương quan (bên đang mạnh mới giữ được quân đứng yên), chưa chắc do nước thưởng.
Lưu ý: map không có Linh Tuyền thì nội tại của Địa Sư vô dụng.
Lỗi tìm được khi đo: hàm vẽ tia Pháo `between` lặp vô tận khi Pháo nhảy cổng (hai ô không thẳng hàng). Đã sửa trong `index.html` và `tools/terrstat.js`.

## Thử Bãi Lầy (19/12) — 144 cặp ván AI

Luật thử buộc Xe và Pháo dừng ở Bãi Lầy khi đi theo hàng hoặc cột. Quân vẫn rời ô bình thường. Pháo được ăn quân trên Bãi Lầy khi có đúng ngòi, nhưng không bắn xuyên qua ô. Ở giai đoạn thử này, Bãi Lầy chỉ xuất hiện trong mô phỏng.

Mỗi seed chạy một ván đối chứng và một ván thử. Ván thử thay đúng một cặp đối xứng bằng Bãi Lầy, giữ nguyên bốn tọa độ công khai, đội hình, Tướng, bẫy và seed điều khiển AI. AI Vừa chạy độ sâu 2, đủ 36 cặp Tướng qua 4 vòng. Giới hạn 360 nửa nước. Ván còn dở khi chạm giới hạn được thống kê riêng.

| Chỉ số | Đối chứng | Bãi Lầy |
|---|---:|---:|
| Tổng số ván | 144 | 144 |
| Kết thúc theo luật | 142 | 142 |
| Hòa trong số ván kết thúc | 45/142 (31,7%) | 50/142 (35,2%) |
| Hòa do lặp thế | 35 | 38 |
| Hòa do không ăn quân | 10 | 12 |
| Ván có Xe hoặc Pháo đi vào Bãi Lầy | — | 87/144 (60,4%) |
| Ván có từ hai lần vào trở lên | — | 55/144 |
| Tổng số lần Xe hoặc Pháo đi vào | — | 210 |

Chỉ tính “dùng ô” khi Xe hoặc Pháo thực sự đi vào trong ván, kể cả nước ăn quân hợp lệ. Có 140 cặp kết thúc cả hai ván. Trong đó 29 cặp chỉ ván Bãi Lầy hòa, 23 cặp chỉ ván đối chứng hòa. Mức tăng quan sát là 3,5 điểm phần trăm khi tính từng nhánh trên số ván đã kết thúc. Chênh lệch này chưa đủ để kết luận Bãi Lầy làm tăng tỷ lệ hòa.

Chạy qua `gon.py --log sim/bailay-144-7201.log -- node tools/marshstat.js 144 7201 8`. Log từng cặp nằm trong `sim/` trên máy.

## Bãi Lầy trong bản đồ thường 0.12.1 — 288 cặp AI

Bản mới chọn hai loại từ Linh Tuyền, Thành Lũy, Truyền Tống và Bãi Lầy. Mỗi loại có một cặp đối xứng, tổng cộng bốn ô công khai. Bãi Lầy đặt ở hai bờ sông. Các ải Viễn Chinh giữ bản đồ thiết kế riêng.

288 seed (9001–9288), đủ 36 cặp Tướng qua 8 vòng. Mỗi seed đấu một ván với bộ ba cũ và một ván với bộ sinh mới, cùng đội hình, cùng Tướng, cùng seed AI và cùng ô bẫy hợp lệ trên cả hai bản đồ. AI Vừa chạy độ sâu 2. Ván dở khi chạm 360 nửa nước được thống kê riêng.

| Chỉ số | Bộ ba cũ | Bộ bốn mới |
|---|---:|---:|
| Kết thúc theo luật | 286/288 | 280/288 |
| Đỏ thắng | 105 (36,7%) | 94 (33,6%) |
| Đen thắng | 80 (28,0%) | 91 (32,5%) |
| Hòa | 101 (35,3%) | 95 (33,9%) |
| Điểm Đỏ (thắng 1, hòa 0,5) | 54,4% | 50,5% |
| Chạm giới hạn mô phỏng | 2 | 8 |

Bãi Lầy có trên 154/288 bản đồ (53,5%). Xe hoặc Pháo đi vào trong 65/154 ván có Bãi Lầy (42,2%), tổng 129 lượt. Trong 148 ván có Bãi Lầy kết thúc theo luật, Đỏ và Đen cùng thắng 46 ván, 56 ván hòa.

| Tổ hợp có Bãi Lầy | Ván | Hòa trên số đã kết thúc | Ván có Xe/Pháo vào |
|---|---:|---:|---:|
| Thành Lũy + Bãi Lầy | 54 | 24/52 (46,2%) | 23/54 |
| Truyền Tống + Bãi Lầy | 54 | 18/53 (34,0%) | 22/54 |
| Linh Tuyền + Bãi Lầy | 46 | 14/43 (32,6%) | 20/46 |

Trong 278 cặp kết thúc cả hai ván, 60 cặp chỉ bộ cũ hòa và 56 cặp chỉ bộ mới hòa. Chênh lệch tỷ lệ hòa trên cặp là −1,4 điểm phần trăm (khoảng 95% xấp xỉ −9,0 đến +6,2). Điểm Đỏ giảm 3,6 điểm trong các cặp này (khoảng 95% xấp xỉ −9,3 đến +2,1). Số liệu hiện chỉ mô tả AI độ sâu 2.

Lệnh chạy `gon.py --log sim/bailay-macdinh-288-9001.log -- node tools/marshstat.js 288 9001 8 default`.

## Chạy lại
```
node balance.js arch 36 1000 2 160     # giải đội hình mẫu (36 ván/lần chạy)
node balance.js rand 50 9000 2 160     # ngẫu nhiên
BTK_PRICE='{"R":30,"C":16,"H":13,"E":4,"A":4,"P":3}' BTK_BONUS=8 node balance.js rand 50 9000
node analyze.js <tiền tố tệp trong sim>
node balance.js gen 36 1 2 160 > sim/gen_0.jsonl   # Tướng; tổng hợp: node tools/gensum.js gen_
```
