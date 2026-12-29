# badminton_vn

Trang theo dõi cầu lông BWF bằng tiếng Việt của kênh TikTok **badminton_vn**: lịch giải, nhà vô địch và hồ sơ tay vợt. Dữ liệu tự cập nhật, không cần nhập tay.

Stack: Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui · [motion](https://motion.dev) (animation).

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Dữ liệu tự động

`.github/workflows/update-data.yml` chạy mỗi ngày: đọc Wikipedia tiếng Anh, kiểm tra, rồi commit `src/data/generated/` lên `master`. Vercel tự deploy sau mỗi commit. Không cần API key.

```bash
npm run data:update   # cập nhật ngay trên máy
npm run data:test     # test phần đọc dữ liệu
```

- Dữ liệu bất thường (mất nhiều giải, mất kết quả, sai định dạng) thì giữ bản cũ và workflow báo lỗi qua email GitHub.
- Quá 14 ngày không kiểm tra được nguồn, trang tự hiện cảnh báo dữ liệu có thể cũ.
- Không sửa tay file trong `src/data/generated/`, lần chạy sau sẽ ghi đè.
- Tay vợt được tìm tự động: người Việt có bài trên Wikipedia và người vào chung kết giải từ Super 500. Danh sách luôn có mặt là `PINNED` trong `scripts/update-data.mjs`.

Thông tin kênh (tên, link TikTok, tên miền) nằm ở `src/data/site.ts`.

## Cấu trúc

- `src/app/` – trang chủ, `/lich-dau`, `/giai/[slug]`, `/tay-vot`, `/tay-vot/[slug]`, sitemap
- `src/components/badminton/` – thẻ giải, thẻ tay vợt, bộ lọc lịch và tay vợt, ghi nguồn
- `src/components/landing/` – hero, giới thiệu, FAQ, header, footer
- `src/components/motion/` – animation dùng chung, tự tắt khi người dùng bật *reduce motion*
- `src/lib/` – kiểu dữ liệu, định dạng tiếng Việt, truy vấn dữ liệu
- `src/lib/colors.ts` – màu của từng cấp giải và nội dung thi đấu
- `scripts/` – lấy và kiểm tra dữ liệu Wikipedia
