# Deploy bằng Docker Compose

```bash
cd deploy
cp .env.example .env        # chỉnh các biến cần thiết
docker compose up -d --build
# Mở http://localhost:8080
```

## Kiến trúc

Image build theo 2 bước (xem `../Dockerfile`):

1. `node:24-alpine` chạy `npm ci` rồi `npm run build`.
2. `nginx:1.28-alpine` phục vụ thư mục `dist/`.

Nginx (`nginx/default.conf.template`) làm các việc sau:

- Trả `index.html` cho mọi đường dẫn không phải file, để React Router hoạt động khi tải lại trang.
- Proxy `/api/*` sang `API_UPSTREAM`, giữ nguyên tiền tố `/api`.
- Cache lâu dài cho `/assets/*` (tên file có hash), không cache `index.html`.
- Healthcheck tại `/healthz`.

## Biến môi trường

| Biến | Lúc nào | Ý nghĩa |
|---|---|---|
| `VITE_USE_MOCK` | build | `true` = chạy bằng dữ liệu giả lập, không gọi backend |
| `VITE_API_BASE_URL` | build | Base URL mà frontend gọi (mặc định `/api`) |
| `API_UPSTREAM` | runtime | Backend nhận request `/api/*` từ nginx |
| `WEBAPP_PORT` | runtime | Cổng trên máy host (mặc định 8080) |
| `WEBAPP_IMAGE`, `WEBAPP_TAG` | build | Tên và tag của image |

Các biến `VITE_*` được nhúng vào bundle lúc build, nên đổi giá trị thì phải chạy lại `docker compose up -d --build`. Đổi `API_UPSTREAM` thì chỉ cần restart container.

Nếu backend chạy ngoài Docker, ví dụ trên chính máy host, hãy đặt `API_UPSTREAM` thành `http://host.docker.internal:8080` và đặt `NGINX_RESOLVER` thành một DNS mà container truy cập được.

## Build image không dùng Compose

```bash
docker build -t sybadminton-webapp:1.0.0 --build-arg VITE_USE_MOCK=false ..
docker run -d -p 8080:80 -e API_UPSTREAM=http://api.example.com sybadminton-webapp:1.0.0
```
