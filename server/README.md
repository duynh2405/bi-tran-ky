# Máy chủ phòng chơi online (Cloudflare, gói miễn phí)

Chỉ chuyển tin giữa 2 máy, không chứa luật cờ. Mỗi máy tự kiểm nước bằng `engine.js`.
Phòng = mã 4 số; người tạo cầm Đỏ. Phòng tự xóa sau 3 giờ không ai đi.

## Đưa lên mạng (làm 1 lần)
```
cd server
npm install
npx wrangler login      # mở trình duyệt, Sếp đăng nhập Cloudflare và bấm Allow
npx wrangler deploy     # in ra địa chỉ https://bi-tran-ky.<tên>.workers.dev
```
Đã triển khai 19/12/2026: `wss://bi-tran-ky.haiduy2405.workers.dev` (đã gắn vào `NET_URL` trong `index.html`). Sửa máy chủ thì chạy lại `npx wrangler deploy`.

## Thử trên máy
`npx wrangler dev --port 8787 --ip 127.0.0.1`, rồi mở game với `?ws=ws://127.0.0.1:8787`.
