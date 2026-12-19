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

## Chạy lại
```
node balance.js arch 36 1000 2 160     # giải đội hình mẫu (36 ván/lần chạy)
node balance.js rand 50 9000 2 160     # ngẫu nhiên
BTK_PRICE='{"R":30,"C":16,"H":13,"E":4,"A":4,"P":3}' BTK_BONUS=8 node balance.js rand 50 9000
node analyze.js <tiền tố tệp trong sim>
```
