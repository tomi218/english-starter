# English Starter — Web Học Tiếng Anh Cho Người Mới (A1–A2)

Ứng dụng web học tiếng Anh miễn phí dành cho người mới bắt đầu, xây dựng bằng **Next.js + TypeScript + Tailwind CSS**.

## Tính năng chính
- **Từ vựng Flashcard & Phát âm (`/vocab`)**: 4 chủ đề cơ bản (32 từ), phiên âm IPA, lật thẻ (hỗ trợ phím `Space`, `←`, `→`), phát âm chuẩn Anh–Mỹ / Anh–Anh (Web Speech API) có chế độ đọc chậm 0.7x, lưu từ đã thuộc vào `localStorage`.
- **Tổng hợp Ngữ pháp gốc (`/grammar`)**: 5 chuyên đề cốt lõi (To Be, Hiện tại đơn, Hiện tại tiếp diễn, Quá khứ đơn, Giới từ In/On/At), công thức trực quan, ví dụ song ngữ nghe được phát âm và mục lỗi hay gặp.
- **Bài tập Trắc nghiệm (`/quiz`)**: 3 bộ đề từ vựng & ngữ pháp, chấm điểm tức thì kèm giải thích chi tiết bằng tiếng Việt và lưu điểm cao nhất.

## Chạy local
```bash
npm install
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

## Triển khai public miễn phí (Vercel)
1. Truy cập https://vercel.com và đăng nhập bằng tài khoản GitHub (`tomi218`).
2. Bấm **Add New → Project** → chọn repo `english-starter`.
3. Giữ nguyên cấu hình mặc định của Next.js → bấm **Deploy**.
4. Từ đó về sau, mỗi lần `git push` lên nhánh `main`, web sẽ tự động cập nhật sau ~30 giây.
