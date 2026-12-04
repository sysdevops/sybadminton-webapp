# sybadminton-webapp — Frontend Quản trị & Điều phối SY Badminton

Frontend chuyển từ bản mẫu `../init.html`.

## Công nghệ

| Mục | Lựa chọn |
|---|---|
| Framework | React 19 + TypeScript, Vite 8 |
| Styling | Tailwind CSS v4 (design tokens trong `src/index.css`, có dark mode) |
| Routing | React Router (code-splitting theo trang) |
| Server state / API | TanStack Query + Axios |

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + build production
npm run lint
```

## Docker

```bash
cd deploy && cp .env.example .env && docker compose up -d --build
# Mở http://localhost:8080
```

Chi tiết xem [deploy/README.md](deploy/README.md).

## Tích hợp API

Mọi request đi qua một axios instance duy nhất (`src/api/client.ts`). Instance này tự gắn Bearer token, chuẩn hoá lỗi về `ApiError`, và tự đăng xuất khi gặp lỗi 401.

Biến môi trường (xem `.env.example`, bản cho dev nằm ở `.env.development`):

| Biến | Ý nghĩa |
|---|---|
| `VITE_USE_MOCK` | `true`: dùng dữ liệu giả lập trong trình duyệt. `false`: gọi API thật |
| `VITE_API_BASE_URL` | Base URL của API (mặc định `/api`) |
| `VITE_API_PROXY_TARGET` | Backend mà dev server sẽ proxy `/api` tới (tránh lỗi CORS) |

**Chuyển sang backend thật:** đặt `VITE_USE_MOCK=false` và `VITE_API_PROXY_TARGET=http://<backend>`. Không cần sửa code UI.

Chế độ mock được cài dưới dạng *axios adapter* (`src/api/mock/`), nên lớp service vẫn gọi HTTP như thật. Các route mock trong `src/api/mock/routes.ts` cũng chính là **contract API** mà backend cần triển khai:

| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/auth/login` | Đăng nhập → `{ accessToken, user }` |
| GET | `/auth/me` | Thông tin người dùng hiện tại |
| GET | `/dashboard/summary?date=` | Các chỉ số KPI |
| GET | `/courts`, `/coaches`, `/assistants` | Danh mục sân, HLV, trợ giảng |
| GET | `/sessions?date=&courtId=` | Lịch dạy theo sân |
| POST | `/sessions` | Điều phối ca mới |
| GET | `/attendances?date=&q=&status=` | Danh sách điểm danh |
| POST | `/attendances/:id/check-in` | Check-in học viên |
| GET | `/settings` | Cấu hình hệ thống |
| PUT | `/settings/courts`, `/settings/policy` | Cập nhật cấu hình |
| GET | `/roles` | Danh sách vai trò |

Kiểu dữ liệu của từng endpoint nằm trong `src/types/index.ts`.

## Cấu trúc thư mục

```
src/
├── api/            # http client, lỗi, services theo domain, queryKeys, mock/
├── hooks/          # React Query hooks (useSessions, useCheckIn, ...)
├── features/       # Các khối UI theo nghiệp vụ: dashboard, schedule, students, settings
├── components/     # layout/ (Header, Footer) và ui/ (Button, Pill, Modal, ...)
├── providers/      # Theme, Toast, Auth, QueryClient
├── pages/          # Các trang, được lazy-load
├── routes/         # router, paths, RequireAuth
├── lib/            # env, format, labels, storage
└── types/          # Domain types / contract API
```

**Thêm một tính năng mới:** khai báo type trong `types/`, viết service trong `api/services/`, thêm query key, tạo hook trong `hooks/`, dựng component trong `features/`, rồi thêm route trong `routes/router.tsx`.

## Còn để ngỏ

- Các trang Thống kê, Lịch, Học phí, Liên hệ hiện mới là trang placeholder.
- Nút đổi ngôn ngữ chưa gắn i18n.
- Trang `/admin` chưa yêu cầu đăng nhập. Khi backend có auth, bọc route bằng `<RequireAuth>`.
- Nút "Xếp lịch bù" và "Chi tiết" chưa có luồng xử lý.
